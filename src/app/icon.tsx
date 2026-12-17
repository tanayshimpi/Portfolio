import { ImageResponse } from "next/og";
import { resume } from "@/content/resume";
import { COLORS } from "@/lib/constants";

export const size = {
  width: 64,
  height: 64,
};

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
          background: COLORS.background,
          borderRadius: 14,
          border: "2px solid rgba(201, 160, 240, 0.45)",
          color: COLORS.foreground,
          fontSize: 28,
          fontFamily: "Georgia, serif",
          letterSpacing: "0.06em",
        }}
      >
        {resume.profile.monogram}
      </div>
    ),
    { ...size }
  );
}
