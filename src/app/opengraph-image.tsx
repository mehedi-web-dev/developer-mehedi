import { ImageResponse } from "next/og";

export const alt = "Mehedi Hasan — WordPress & Frontend Developer";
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
          padding: "64px 72px",
          backgroundColor: "#080b14",
          backgroundImage:
            "radial-gradient(circle at 12% 18%, rgba(139, 92, 246, 0.25), transparent 45%), radial-gradient(circle at 88% 82%, rgba(0, 240, 255, 0.22), transparent 45%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top Row: Monogram & Domain */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <div
              style={{
                width: "56px",
                height: "56px",
                borderRadius: "16px",
                background: "linear-gradient(135deg, #8b5cf6 0%, #00f0ff 100%)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "28px",
                fontWeight: 900,
                color: "#080b14",
              }}
            >
              M
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span
                style={{
                  fontSize: "24px",
                  fontWeight: 800,
                  letterSpacing: "-0.02em",
                }}
              >
                Mehedi Hasan
              </span>
              <span
                style={{
                  fontSize: "14px",
                  color: "#00f0ff",
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                }}
              >
                Portfolio &amp; Case Studies
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "10px 22px",
              borderRadius: "9999px",
              border: "1px solid rgba(0, 240, 255, 0.35)",
              backgroundColor: "rgba(0, 240, 255, 0.08)",
              fontSize: "18px",
              fontWeight: 600,
              color: "#00f0ff",
            }}
          >
            mehedihasanbd.com
          </div>
        </div>

        {/* Center Hero Headline */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
            maxWidth: "960px",
          }}
        >
          <div
            style={{
              fontSize: "64px",
              fontWeight: 900,
              lineHeight: 1.1,
              letterSpacing: "-0.03em",
            }}
          >
            WordPress &amp; Frontend Developer
          </div>
          <div
            style={{
              fontSize: "26px",
              lineHeight: 1.45,
              color: "#94a3b8",
            }}
          >
            Building high-performance WordPress websites, Elementor Pro themes,
            WooCommerce stores, and modern React &amp; Next.js applications.
          </div>
        </div>

        {/* Bottom Stack Pills */}
        <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          {["WordPress", "Elementor Pro", "WooCommerce", "React & Next.js", "TypeScript"].map(
            (skill) => (
              <div
                key={skill}
                style={{
                  display: "flex",
                  padding: "10px 20px",
                  borderRadius: "9999px",
                  backgroundColor: "rgba(255, 255, 255, 0.06)",
                  border: "1px solid rgba(255, 255, 255, 0.14)",
                  fontSize: "18px",
                  fontWeight: 600,
                  color: "#e2e8f0",
                }}
              >
                {skill}
              </div>
            )
          )}
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
