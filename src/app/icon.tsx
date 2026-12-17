import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#080B12",
          borderRadius: "50%",
          border: "2px solid #00E5FF",
          color: "#00E5FF",
          fontSize: 13,
          fontWeight: 700,
          letterSpacing: "0.06em",
          fontFamily: "monospace",
        }}
      >
        TS
      </div>
    ),
    { ...size }
  );
}
