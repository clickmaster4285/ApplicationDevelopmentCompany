/** Page, referrer and campaign details sent with an inquiry. Call in the browser, on submit. */
export function leadSource() {
  const query = new URLSearchParams(window.location.search);
  const utm = (name: string) => query.get(name) ?? "";
  return {
    service: window.location.pathname.startsWith("/web-development") ? "Web Development" : "Software Development",
    landingPage: window.location.href,
    referrer: document.referrer,
    utm_source: utm("utm_source"),
    utm_medium: utm("utm_medium"),
    utm_campaign: utm("utm_campaign"),
    utm_term: utm("utm_term"),
    utm_content: utm("utm_content"),
  };
}
