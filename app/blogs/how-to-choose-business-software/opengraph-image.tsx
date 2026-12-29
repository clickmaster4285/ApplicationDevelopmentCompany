import { ImageResponse } from "next/og";

// Social sharing image for the business software selection article, rendered at build time
// (1200×630 PNG). Original artwork: the title and the four choices the guide compares.
export const alt = "How to choose the right software for your business: buy, extend, build or combine";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const STAGES = ["Buy", "Extend", "Build", "Combine"];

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
          <div style={{ display: "flex", fontSize: 72, lineHeight: 1.1, fontWeight: 600 }}>How to Choose the Right</div>
          <div style={{ display: "flex", fontSize: 72, lineHeight: 1.1, fontWeight: 600 }}>Software for Your Business</div>
          <div style={{ display: "flex", marginTop: 18, fontSize: 32, color: "rgba(255,255,255,0.7)" }}>
            SaaS, off-the-shelf, custom or hybrid
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 14, width: "100%" }}>
          {STAGES.map((name, i) => (
            <div
              key={name}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flex: 1,
                height: 110,
                borderRadius: 14,
                border: `1px solid rgba(103,232,249,${0.3 + i * 0.12})`,
                background: `rgba(103,232,249,${0.03 + i * 0.03})`,
                fontSize: 26,
              }}
            >
              {name}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
