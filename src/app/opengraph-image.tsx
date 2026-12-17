import { ImageResponse } from "next/og";
import { resume } from "@/content/resume";

export const alt = `${resume.profile.brandName} — ${resume.profile.brandTagline} | ${resume.profile.fullName}`;
export const size = { width: 1200, height: 630 };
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
          padding: "64px 72px",
          background:
            "radial-gradient(circle at 82% 38%, rgba(0,229,255,0.22), rgba(139,92,246,0.12) 34%, #080B12 72%)",
          color: "#F5F7FA",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: "1px solid rgba(245,247,250,0.12)",
            paddingBottom: "24px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: "50%",
                border: "2px solid #00E5FF",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#00E5FF",
                fontSize: 18,
                fontFamily: "monospace",
              }}
            >
              {resume.profile.monogram}
            </div>
            <span
              style={{
                fontSize: 20,
                letterSpacing: "0.24em",
                fontFamily: "monospace",
                color: "#F5F7FA",
              }}
            >
              {resume.profile.brandName} // INTELLIGENCE IN MOTION
            </span>
          </div>
          <span
            style={{
              fontSize: 15,
              fontFamily: "monospace",
              color: "#FFB547",
              letterSpacing: "0.14em",
            }}
          >
            {resume.profile.placementCycle.toUpperCase()}
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <span
            style={{
              fontSize: 18,
              letterSpacing: "0.2em",
              fontFamily: "monospace",
              color: "#00E5FF",
            }}
          >
            {resume.profile.fullName.toUpperCase()}
          </span>
          <div
            style={{
              fontSize: 68,
              lineHeight: 1.05,
              fontWeight: 600,
              letterSpacing: "-0.02em",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <span>{resume.profile.heroHeadlineLine1}</span>
            <span style={{ color: "#00E5FF" }}>
              {resume.profile.heroHeadlineLine2}
            </span>
          </div>
          <span style={{ fontSize: 22, color: "#929BAA", maxWidth: 820 }}>
            {resume.profile.program} · {resume.profile.shortInstitution}
          </span>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(245,247,250,0.12)",
            paddingTop: "22px",
            fontSize: 16,
            fontFamily: "monospace",
            color: "#929BAA",
          }}
        >
          <span>{resume.profile.tracks.join("  |  ").toUpperCase()}</span>
          <span style={{ color: "#8B5CF6" }}>
            {resume.projects.length} CASE STUDIES · OPSPILOT · HAL · POWER BI · AI
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
