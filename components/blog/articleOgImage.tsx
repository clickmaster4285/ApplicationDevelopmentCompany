import { ImageResponse } from "next/og";

// Social sharing image for a blog article (1200×630 PNG, rendered at build
// time). Same artwork as the earlier articles: title lines, a subtitle and a
// row of labelled boxes naming the article's main parts. Text only, no fake
// screenshots or product interfaces.
export const ogSize = { width: 1200, height: 630 };

export function articleOgImage({ lines, subtitle, boxes }: { lines: string[]; subtitle: string; boxes: string[] }) {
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
        <div style={{ display: "flex", fontSize: 22, letterSpacing: 6, color: "#67e8f9", textTransform: "uppercase" }}>ClickMasters · Blog</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          {lines.map((line) => (
            <div key={line} style={{ display: "flex", fontSize: 68, lineHeight: 1.1, fontWeight: 600 }}>
              {line}
            </div>
          ))}
          <div style={{ display: "flex", marginTop: 18, fontSize: 32, color: "rgba(255,255,255,0.7)" }}>{subtitle}</div>
        </div>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 14, width: "100%" }}>
          {boxes.map((name, i) => (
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
                fontSize: 24,
                textAlign: "center",
                padding: "0 10px",
              }}
            >
              {name}
            </div>
          ))}
        </div>
      </div>
    ),
    ogSize,
  );
}
