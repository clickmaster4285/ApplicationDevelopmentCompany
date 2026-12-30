# Production deployment (nginx + PM2)

## Why `/_next/static/*` returned 500 and pages returned 502

The site is served by `next start` behind nginx (no CDN): both HTML and
`/_next/static/*` assets come from the Next.js process.

When a deploy runs `next build` **inside the directory the live server is
using**, `.next/` is deleted and rewritten while it serves traffic:

- During the build, asset requests fail (**500**), because the running process
  still holds the old build's state while its files are replaced.
- Even after the build finishes, the old process keeps that state until it
  restarts. Reproduced locally: after rebuilding under a running server, chunk
  files that existed on disk were still not served.
- `pm2 restart` in fork mode (a single process) leaves nginx with no upstream
  for a few seconds (**502**). Any crawler request in that window, such as
  `/industries/biotech` during the audit, gets a 502.

These failures come back after each deploy and go away once the process
restarts. That matches the audit history (seen Nov 5, gone Nov 6, back after
the latest deploy).

## The fix: release directories + rolling reload

`scripts/deploy.sh` (run on the server):

1. Clones the branch into `releases/<timestamp>`. The live release is never touched.
2. `npm ci` + `next build` with `NEXT_DEPLOYMENT_ID=<git sha>`, which turns on
   Next.js version-skew protection.
3. Copies the previous build's static assets into the new build, so cached
   HTML and crawlers holding old chunk URLs still get 200.
4. Starts the new release on a spare port, then runs
   `scripts/verify-deploy.mjs`. If it fails, the deploy aborts and the live site
   is unchanged.
5. Switches the `current` symlink atomically, then runs `pm2 startOrReload`
   (cluster mode restarts workers one at a time, so there is no 502 window).
6. Checks the live port again (and `PUBLIC_URL` if set). If that fails, it
   rolls back automatically.

### One-time server setup

```bash
# 1. Layout
sudo mkdir -p /var/www/clickmasters-app/shared && sudo chown -R $USER /var/www/clickmasters-app
cp /path/to/current/checkout/.env.local /var/www/clickmasters-app/shared/.env.local

# 2. First deploy (builds a release; does not touch the old process yet)
REPO_URL=<git remote url> BRANCH=master PORT=3000 \
  bash /path/to/checkout/scripts/deploy.sh
```

The first deploy starts the new PM2 app `clickmasters-app` on `PORT`. If the
**old** PM2 process is still bound to that port, the new app cannot start.
In a quiet period, stop the old process first. Expect a few seconds of
downtime this one time only:

```bash
pm2 ls                      # find the old app name
pm2 delete <old-app-name>   # frees the port
REPO_URL=<git remote url> bash scripts/deploy.sh
pm2 save && pm2 startup     # survive reboots
```

Later deploys need only `bash /var/www/clickmasters-app/current/scripts/deploy.sh`.

**Never** run `git pull && npm run build` inside `current/` again. That is
the in-place build that causes the 500s.

### nginx

Keep proxying everything to Next.js. Make sure nginx is **not** caching
error responses for `/_next/static/`, and does not point an `alias` at an old
checkout:

```nginx
location / {
    proxy_pass http://127.0.0.1:3000;
    proxy_http_version 1.1;
    proxy_set_header Host $host;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection "upgrade";
    proxy_buffering off;              # App Router streaming
}
```

If an `alias .../.next/static/` block exists, it must point to
`/var/www/clickmasters-app/current/.next/static/`. Then `sudo nginx -t &&
sudo systemctl reload nginx`.

### Optional: old service URLs with a trailing slash in one hop

Next.js removes a trailing slash (308) before it applies the 301 rules in
`next.config.ts`, so `/services/ios-app-development/` takes two hops. Add this
inside the apex https server block, above `location /`, and copy the
`proxy_set_header` lines from `location /` into it. nginx then removes the slash
itself, and Next.js answers with one 301. Not tested on the server yet: run
`nginx -t` first. Add the slug here whenever a page moves.

```nginx
location ~ ^/services/(custom-software-development|enterprise-software-development|saas-development|mvp-development|desktop-application-development|software-architecture-consulting|software-maintenance-support|web-application-development|frontend-development|backend-development|full-stack-development|enterprise-application-development|api-development|web-development|ecommerce-development|mobile-app-development|ios-app-development|android-app-development|cross-platform-app-development|embedded-software-development|ar-vr-development)/$ {
    rewrite ^(.+)/$ $1 break;
    proxy_pass http://127.0.0.1:3000;
}
```

### Verifying (and before every SEO audit)

```bash
node scripts/verify-deploy.mjs https://clickmastersapplicationdevelopment.com                    # smoke
node scripts/verify-deploy.mjs https://clickmastersapplicationdevelopment.com --all --markdown   # every sitemap URL
```

This checks every page and every referenced JS/CSS asset for HTTP 200 and the
right content type. With `--markdown` it also checks for raw Markdown in the
rendered text.

## TLS: apex and www (one-time server fix)

**Problem (verified 7 Dec 2026).** `www.clickmastersapplicationdevelopment.com` is a
CNAME to the apex (same server, 209.145.61.86). nginx serves the Let's Encrypt
certificate `CN=clickmastersapplicationdevelopment.com`, whose only SAN is the
apex, for both names. Browsers reject `https://www…` before any redirect can run.
`http://www…` also redirects to `https://www…`, straight into the broken
certificate.

DNS is already correct. No DNS change is needed.

### Fix (on the server, as root)

```bash
# 1. See which certificate nginx uses and what it covers.
sudo certbot certificates
sudo grep -rn "server_name\|ssl_certificate" /etc/nginx/sites-enabled/

# 2. Re-issue the existing certificate so it covers both names.
#    --cert-name keeps the same file paths, so nginx needs no path change.
sudo certbot certonly --nginx \
  --cert-name clickmastersapplicationdevelopment.com \
  -d clickmastersapplicationdevelopment.com \
  -d www.clickmastersapplicationdevelopment.com
```

Then make sure nginx answers on both names and sends **every** www request, over
http or https, to the https apex in a single hop:

```nginx
# http: both names -> https apex (one hop)
server {
    listen 80;
    listen [::]:80;
    server_name clickmastersapplicationdevelopment.com www.clickmastersapplicationdevelopment.com;
    location /.well-known/acme-challenge/ { root /var/www/html; }
    location / { return 301 https://clickmastersapplicationdevelopment.com$request_uri; }
}

# https www -> https apex
server {
    # nginx 1.24 (current server): http2 goes on the listen line.
    listen 443 ssl http2;
    listen [::]:443 ssl http2;
    server_name www.clickmastersapplicationdevelopment.com;
    ssl_certificate     /etc/letsencrypt/live/clickmastersapplicationdevelopment.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/clickmastersapplicationdevelopment.com/privkey.pem;
    include /etc/letsencrypt/options-ssl-nginx.conf;
    ssl_dhparam /etc/letsencrypt/ssl-dhparams.pem;
    return 301 https://clickmastersapplicationdevelopment.com$request_uri;
}

# The existing apex https server block (proxy to Next.js) stays as it is.
```

Keep the `acme-challenge` location, or whatever the current port-80 block uses,
so renewals keep working. Then:

```bash
sudo nginx -t && sudo systemctl reload nginx
sudo certbot renew --dry-run          # renewal must cover both names
```

`next.config.ts` still has a host-based www → apex redirect as a fallback.
That redirect is harmless once nginx handles www.

### Verify (from any machine)

```bash
# Both names must list both SANs and verify against the hostname.
for h in clickmastersapplicationdevelopment.com www.clickmastersapplicationdevelopment.com; do
  echo | openssl s_client -connect $h:443 -servername $h -verify_hostname $h 2>/dev/null \
    | grep -E "Verify return code|subject="
  echo | openssl s_client -connect $h:443 -servername $h 2>/dev/null \
    | openssl x509 -noout -ext subjectAltName
done

# Each must be a single 301 to https://clickmastersapplicationdevelopment.com/about
curl -sI http://www.clickmastersapplicationdevelopment.com/about  | grep -iE "^HTTP|^location"
curl -sI https://www.clickmastersapplicationdevelopment.com/about | grep -iE "^HTTP|^location"
curl -sI http://clickmastersapplicationdevelopment.com/about      | grep -iE "^HTTP|^location"
curl -sI https://clickmastersapplicationdevelopment.com/about     | grep -iE "^HTTP|strict-transport"
```

HSTS is already sent with `includeSubDomains`. Once www has a valid certificate,
it satisfies that policy too.
