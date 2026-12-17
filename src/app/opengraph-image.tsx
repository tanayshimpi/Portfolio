import { ImageResponse } from "next/og";
import { resume } from "@/content/resume";
import { COLORS } from "@/lib/constants";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: COLORS.background,
          color: COLORS.foreground,
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 20,
            letterSpacing: "0.18em",
            color: COLORS.accent,
            fontFamily: "monospace",
          }}
        >
          <span>{resume.profile.monogram}</span>
          <span>{resume.profile.conceptName}</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 78, lineHeight: 1.05, display: "flex" }}>
            <span>{resume.profile.heroHeadlinePrefix}</span>
            <span style={{ color: COLORS.accent, fontStyle: "italic" }}>
              {resume.profile.heroHeadlineEmphasis}
            </span>
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 28,
              color: COLORS.muted,
              fontFamily: "sans-serif",
            }}
          >
            {`${resume.profile.fullName} · ${resume.profile.heroSubheading}`}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(242, 238, 232, 0.14)",
            paddingTop: 24,
            fontSize: 20,
            color: COLORS.subtle,
            fontFamily: "monospace",
          }}
        >
          <span>{resume.profile.tagline}</span>
          <span>{resume.profile.positioningStatement}</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
