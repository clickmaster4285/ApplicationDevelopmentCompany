import { ImageResponse } from "next/og";

// Social sharing image for the custom vs off-the-shelf article, rendered at
// build time (1200×630 PNG). Original artwork: the article's title and the
// four-step buy-to-build spectrum it explains.
export const alt =
  "Custom software vs off-the-shelf software: a four-step spectrum from using a product as-is to building custom software";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const STEPS = ["Use as-is", "Configure", "Extend and integrate", "Build custom"];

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
          <div style={{ display: "flex", flexDirection: "column", fontSize: 64, lineHeight: 1.1, fontWeight: 600 }}>
            <span>Custom Software vs.</span>
            <span>Off-the-Shelf Software</span>
          </div>
          <div style={{ display: "flex", marginTop: 18, fontSize: 30, color: "rgba(255,255,255,0.7)" }}>
            How to choose the right solution for your business
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", gap: 16 }}>
            {STEPS.map((step, i) => (
              <div
                key={step}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  flex: 1,
                  padding: "16px 18px",
                  borderRadius: 16,
                  border: "1px solid rgba(103,232,249,0.35)",
                  background: "rgba(255,255,255,0.04)",
                  fontSize: 22,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                    width: 34,
                    height: 34,
                    borderRadius: 17,
                    border: "1px solid rgba(103,232,249,0.6)",
                    color: "#a5f3fc",
                    fontSize: 16,
                  }}
                >
                  {i + 1}
                </div>
                {step}
              </div>
            ))}
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 16,
              height: 6,
              borderRadius: 3,
              background: "linear-gradient(90deg, rgba(14,165,233,0.35), rgba(103,232,249,0.8), rgba(37,99,235,0.9))",
            }}
          />
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 10, fontSize: 18, color: "rgba(255,255,255,0.6)" }}>
            <span>Faster start, less to own</span>
            <span>More fit and control</span>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
