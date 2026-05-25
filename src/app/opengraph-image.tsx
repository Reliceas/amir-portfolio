import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Amir Mauaia — Biometric Atelier";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OG() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 64,
          background:
            "radial-gradient(60% 80% at 70% 50%, rgba(240,200,67,0.18), transparent 70%), #0E0E10",
          color: "#F2EFE8",
          fontFamily: "serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 18,
            letterSpacing: 4,
            textTransform: "uppercase",
            color: "#A9A59C",
          }}
        >
          <span>Astana · 51.16°N</span>
          <span>MMXXVI · vol. 01</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 220,
              lineHeight: 0.85,
              letterSpacing: -6,
            }}
          >
            Amir<span style={{ color: "#F0C843" }}>,</span>
          </div>
          <div
            style={{
              fontSize: 220,
              lineHeight: 0.85,
              letterSpacing: -4,
              fontStyle: "italic",
              textAlign: "right",
            }}
          >
            Mauaia<span style={{ color: "#F0C843", fontStyle: "normal" }}>.</span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            fontSize: 22,
            color: "#A9A59C",
          }}
        >
          <span style={{ maxWidth: 580, lineHeight: 1.4, fontStyle: "italic" }}>
            Designer–developer working at the intersection of consumer AI,
            editorial typography and clinical craft.
          </span>
          <span style={{ letterSpacing: 4, textTransform: "uppercase" }}>
            04 works
          </span>
        </div>
      </div>
    ),
    { ...size },
  );
}
