import { ImageResponse } from "next/og";

export const runtime = "edge";
export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#0E0E10",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#F0C843",
          fontFamily: "serif",
          fontSize: 22,
          fontStyle: "italic",
          letterSpacing: -1,
        }}
      >
        a.
      </div>
    ),
    { ...size },
  );
}
