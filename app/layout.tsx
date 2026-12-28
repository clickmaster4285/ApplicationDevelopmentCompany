import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import { Nav } from "@/components/landingPage/Nav";
import { Footer } from "@/components/landingPage/Footer";
import { ErpPageEdits } from "@/components/cms/ErpPageEdits";
import { getCmsSiteInfo, getEditedPageSlugs, getPageEdits } from "@/lib/cms/client";
import { toFooterColumns, toHeaderNav } from "@/lib/cms/navigation";
import { safeColor } from "@/lib/cms/sanitize";
import { erpAntiFlickerCss, erpAntiFlickerScript } from "@/lib/cms/anti-flicker";
import { getMainNav } from "@/lib/nav-items";
import StyledJsxRegistry from "./registry";
import { DEFAULT_OG_IMAGE } from "@/lib/seo";
import { organizationJsonLd, serializeJsonLd } from "@/lib/structured-data";
import { GTM_ID } from "@/lib/analytics";
import { ConversionTracking } from "@/components/shared/ConversionTracking";

// Geist / Geist Mono were loaded and preloaded here but never referenced
// (--font-sans is Inter; font-mono is the default stack), so they were
// removed: two high-priority font downloads on every page for nothing.

export const metadata: Metadata = {
  metadataBase: new URL("https://clickmastersapplicationdevelopment.com"),
  title: "Application development company USA - Clickmasters",
  description:
    "ClickMasters is a US application development company building digital products, improving business systems, and supporting growth.",
  icons: {
    icon: "/images/logo-app-180.webp",
    shortcut: "/images/logo-app-180.webp",
    apple: "/images/logo-app-180.webp",
  },
  openGraph: {
    images: [DEFAULT_OG_IMAGE],
    siteName: "ClickMasters",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    images: [DEFAULT_OG_IMAGE.url],
  },
  verification: {
    google: "gNfCYQJTRuy2Ot2iF5ME4PmBagxr1Z1rHWzO1_ptOvc",
  },
};

// Re-generate pages at most every 60s so ERP nav, colors, edited-page SEO and
// the anti-flicker list pick up changes — even if the build ran without the
// CMS env vars (then no ERP fetch happens at build to set a revalidate).
export const revalidate = 60;

// Edits are fetched through the 60s data cache; cap the list defensively.
const MAX_ANTI_FLICKER_SLUGS = 100;
async function domEditedSlugs(slugs: string[]): Promise<string[]> {
  const checked = await Promise.all(
    slugs.slice(0, MAX_ANTI_FLICKER_SLUGS).map(async (slug) => {
      const edits = await getPageEdits(slug);
      return edits && edits.instructions.length > 0 ? slug : null;
    }),
  );
  return checked.filter((slug): slug is string => slug !== null);
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // ERP CMS (optional): resolves to null / [] when unconfigured or unreachable,
  // in which case everything below renders exactly as before.
  const [cmsSite, listedSlugs] = await Promise.all([
    getCmsSiteInfo(),
    getEditedPageSlugs(),
  ]);
  // Anti-flicker hides <main> until edits apply, so only use it for pages
  // whose edits change the DOM. A page listed with SEO-only edits (the
  // homepage today) has nothing to wait for. Live edits are still fetched on
  // every page by ErpPageEdits; this list only controls the hiding.
  const editedSlugs = await domEditedSlugs(listedSlugs);
  const cmsHeaderNav = toHeaderNav(cmsSite?.navigation?.header);
  const cmsFooterColumns = toFooterColumns(cmsSite?.navigation?.footer);
  const erpPrimary = safeColor(
    cmsSite?.design?.colors?.primary ?? cmsSite?.website?.primaryColor,
  );
  const erpSecondary = safeColor(
    cmsSite?.design?.colors?.secondary ?? cmsSite?.website?.secondaryColor,
  );
  const erpThemeVars = {
    ...(erpPrimary ? { "--erp-primary": erpPrimary } : {}),
    ...(erpSecondary ? { "--erp-secondary": erpSecondary } : {}),
  } as React.CSSProperties;
  const antiFlicker = process.env.CMS_ANTI_FLICKER !== "off";

  return (
    <html
      lang="en"
      className="h-full antialiased"
      style={erpThemeVars}
      // The anti-flicker <head> script may set data-erp-pending before hydration.
      suppressHydrationWarning
    >
      <head>
        {editedSlugs.length > 0 && antiFlicker && (
          <>
            <style dangerouslySetInnerHTML={{ __html: erpAntiFlickerCss }} />
            <script
              dangerouslySetInnerHTML={{
                __html: erpAntiFlickerScript(editedSlugs),
              }}
            />
          </>
        )}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(organizationJsonLd()) }}
        />
        <link rel="icon" href="/images/logo-app-180.webp" sizes="any" />
        <link rel="apple-touch-icon" href="/images/logo-app-180.webp" />
        <meta name="theme-color" content="#000000" />
        
        {/* Google Site Verification */}
        <meta name="google-site-verification" content="gNfCYQJTRuy2Ot2iF5ME4PmBagxr1Z1rHWzO1_ptOvc" />

        {/* Google Tag Manager */}
        {/* GTM (and the GA4/Clarity tags it loads) starts on the visitor's first
            interaction (scroll, tap, key, mouse move) or, failing that, when the
            browser is idle 8 s after load. Its ~1 s of script then no longer
            competes with hydration and page startup. Visits that leave within
            8 s without any interaction are not recorded. */}
        <Script id="gtm-script" strategy="afterInteractive">
          {`
            (function(w,d){
              var done=false,ev=['scroll','pointerdown','keydown','touchstart','mousemove'],o={passive:true};
              function load(){
                if(done)return;done=true;
                ev.forEach(function(e){w.removeEventListener(e,load,o)});
                (function(w,d,s,l,i){w[l]=w[l]||[];
                w[l].push({'gtm.start': new Date().getTime(),event:'gtm.js'});
                var f=d.getElementsByTagName(s)[0],
                j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';
                j.async=true;
                j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;
                f.parentNode.insertBefore(j,f);
                })(w,d,'script','dataLayer',${JSON.stringify(GTM_ID)});
              }
              ev.forEach(function(e){w.addEventListener(e,load,o)});
              function fallback(){setTimeout(function(){w.requestIdleCallback?w.requestIdleCallback(load,{timeout:2000}):load()},8000)}
              if(d.readyState==='complete')fallback();else w.addEventListener('load',fallback);
            })(window,document);
          `}
        </Script>
      </head>

      <body className="min-h-full flex flex-col">
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${encodeURIComponent(GTM_ID)}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>

        <StyledJsxRegistry>
          <div>
            {/* Must stay before {children}: see ErpPageEdits for why. */}
            <ErpPageEdits editedSlugs={editedSlugs} antiFlicker={antiFlicker} />
            <Nav cmsItems={cmsHeaderNav} items={getMainNav()} />
            {children}
            <Footer cmsColumns={cmsFooterColumns} />
            <ConversionTracking />
          </div>
        </StyledJsxRegistry>
      </body>
    </html>
  );
}
