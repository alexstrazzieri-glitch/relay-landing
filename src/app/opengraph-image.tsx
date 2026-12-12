import { ImageResponse } from "next/og";

export const alt = "Relay — Delegation Logistics for Sport Events";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#0A0F1E",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "center",
          padding: "80px",
          fontFamily: "system-ui, sans-serif",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Background glow circle */}
        <div
          style={{
            position: "absolute",
            top: -120,
            right: -80,
            width: 500,
            height: 500,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(0,180,216,0.18) 0%, transparent 70%)",
            display: "flex",
          }}
        />

        {/* Logo row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            marginBottom: 48,
          }}
        >
          <div
            style={{
              width: 52,
              height: 52,
              borderRadius: 12,
              background: "#00B4D8",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 28,
              fontWeight: 800,
              color: "#0A0F1E",
            }}
          >
            R
          </div>
          <span
            style={{
              fontSize: 32,
              fontWeight: 700,
              color: "#FFFFFF",
              display: "flex",
            }}
          >
            Relay
          </span>
        </div>

        {/* Headline line 1 */}
        <div
          style={{
            fontSize: 68,
            fontWeight: 800,
            color: "#FFFFFF",
            lineHeight: 1.08,
            letterSpacing: "-1px",
            display: "flex",
            marginBottom: 4,
          }}
        >
          One hub. Zero WhatsApp chaos.
        </div>

        {/* Headline line 2 (accent) */}
        <div
          style={{
            fontSize: 42,
            fontWeight: 700,
            color: "#00B4D8",
            lineHeight: 1.2,
            display: "flex",
            marginBottom: 28,
          }}
        >
          Delegation logistics for sport events.
        </div>

        {/* Sub */}
        <div
          style={{
            fontSize: 24,
            color: "#94A3B8",
            maxWidth: 680,
            lineHeight: 1.5,
            display: "flex",
            marginBottom: 48,
          }}
        >
          Transport · Driver assignment · Physio booking · Expense tracking
        </div>

        {/* Badge row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            background: "rgba(0,180,216,0.12)",
            border: "1px solid rgba(0,180,216,0.3)",
            borderRadius: 999,
            padding: "10px 22px",
          }}
        >
          <div
            style={{
              width: 10,
              height: 10,
              borderRadius: "50%",
              background: "#00B4D8",
              display: "flex",
            }}
          />
          <span
            style={{
              color: "#00B4D8",
              fontSize: 20,
              fontWeight: 600,
              display: "flex",
            }}
          >
            Pilot-tested · Bolzano 2026 · 5 national delegations
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
