import { ImageResponse } from "next/og";

// Social sharing image for the generative AI development service page, rendered at
// build time (1200×630 PNG). Original artwork: the title and the path of one answer.
export const alt = "Generative AI development by ClickMasters: question, search, model, check and sourced answer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const STAGES = ["Question", "Search", "Model", "Check", "Sourced answer"];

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
        <div style={{ display: "flex", fontSize: 26, color: "#67e8f9" }}>ClickMasters</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 72, lineHeight: 1.1, fontWeight: 600 }}>Generative AI Development</div>
          <div style={{ display: "flex", marginTop: 18, fontSize: 32, color: "rgba(255,255,255,0.7)" }}>
            Custom LLM applications that work with your documents, systems and users
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 14, width: "100%" }}>
          {STAGES.map((name) => (
            <div
              key={name}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flex: 1,
                height: 110,
                borderRadius: 14,
                // The check before the answer is the step the page is about.
                border: `1px solid rgba(103,232,249,${name === "Check" ? 0.9 : 0.35})`,
                background: `rgba(103,232,249,${name === "Check" ? 0.18 : 0.05})`,
                fontSize: 25,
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
