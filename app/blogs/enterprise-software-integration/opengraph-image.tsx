import { ImageResponse } from "next/og";

// Social sharing image for the enterprise software integration article,
// rendered at build time (1200×630 PNG). Original artwork: the article's title
// and the hub-and-spoke idea it explains (systems connected through one layer).
export const alt =
  "Enterprise software integration: ERP, CRM, HR, finance, warehouse and reporting systems connected through one integration layer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const SYSTEMS = ["ERP", "CRM", "HR", "Finance", "Warehouse", "Reporting"];

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "radial-gradient(circle at 15% 10%, #0c2a3a 0%, #050505 55%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 22, letterSpacing: 6, color: "#67e8f9", textTransform: "uppercase" }}>
          ClickMasters · Blog
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 66, lineHeight: 1.1, fontWeight: 600 }}>
            <span>Enterprise Software</span>
            <span>Integration</span>
          </div>
          <div style={{ display: "flex", marginTop: 18, fontSize: 30, color: "rgba(255,255,255,0.7)" }}>
            How to connect ERP, CRM, HR and other business systems
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <div style={{ display: "flex", gap: 14, width: "100%" }}>
            {SYSTEMS.map((name) => (
              <div
                key={name}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flex: 1,
                  padding: "14px 10px",
                  borderRadius: 14,
                  border: "1px solid rgba(255,255,255,0.25)",
                  background: "rgba(255,255,255,0.04)",
                  fontSize: 22,
                }}
              >
                {name}
              </div>
            ))}
          </div>
          <div style={{ display: "flex", gap: 14, width: "100%" }}>
            {SYSTEMS.map((name) => (
              <div key={name} style={{ display: "flex", flex: 1, justifyContent: "center" }}>
                <div style={{ display: "flex", width: 2, height: 22, background: "rgba(103,232,249,0.6)" }} />
              </div>
            ))}
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              width: "100%",
              padding: "14px 18px",
              borderRadius: 14,
              border: "1px solid rgba(103,232,249,0.6)",
              background: "rgba(103,232,249,0.08)",
              color: "#a5f3fc",
              fontSize: 22,
            }}
          >
            Integration layer: APIs · events · data ownership · security · monitoring
          </div>
        </div>
      </div>
    ),
    size,
  );
}
