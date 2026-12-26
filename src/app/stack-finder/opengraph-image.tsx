import { ImageResponse } from "next/og";

export const alt =
  "AI Research & Dev Stack Finder — 3-Step Personalized STEM, LaTeX & MCP Tool Stack · LabBench Index";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const SANS =
  'Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", Helvetica, Arial, sans-serif';

export default function StackFinderOpengraphImage() {
  const steps = [
    { n: "1", title: "Primary Workflow", detail: "LaTeX, literature, coding, local" },
    { n: "2", title: "Budget & Privacy", detail: "Free, freemium, pro, zero-upload" },
    { n: "3", title: "Technical Requirements", detail: "LaTeX, citations, MCP, OCR" },
  ];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          backgroundColor: "#0B1120",
          padding: "40px",
          fontFamily: SANS,
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            flex: 1,
            backgroundColor: "#0F172A",
            border: "1px solid #334155",
            borderRadius: 20,
            padding: "52px 60px 48px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", alignItems: "center" }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  position: "relative",
                  width: 56,
                  height: 56,
                  borderRadius: 13,
                  backgroundColor: "#FFFFFF",
                  color: "#0B1120",
                  fontSize: 22,
                  fontWeight: 700,
                }}
              >
                LB
                <div
                  style={{
                    position: "absolute",
                    right: -4,
                    bottom: -4,
                    width: 16,
                    height: 16,
                    borderRadius: 8,
                    backgroundColor: "#10B981",
                    border: "3px solid #0F172A",
                  }}
                />
              </div>
              <div
                style={{
                  display: "flex",
                  marginLeft: 18,
                  fontSize: 30,
                  fontWeight: 700,
                  letterSpacing: -0.5,
                  color: "#F8FAFC",
                }}
              >
                LabBench Index
              </div>
            </div>
            <div
              style={{
                display: "flex",
                padding: "10px 18px",
                borderRadius: 999,
                border: "1px solid #047857",
                backgroundColor: "#064E3B",
                fontSize: 17,
                fontWeight: 600,
                letterSpacing: 2,
                color: "#6EE7B7",
              }}
            >
              INTERACTIVE · 3 STEPS
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", marginTop: 50 }}>
            <div
              style={{
                display: "flex",
                fontSize: 18,
                fontWeight: 600,
                letterSpacing: 2.4,
                color: "#34D399",
              }}
            >
              SHAREABLE STACK BUILDER
            </div>
            <div
              style={{
                display: "flex",
                marginTop: 16,
                fontSize: 64,
                lineHeight: 1.05,
                fontWeight: 700,
                letterSpacing: -2,
                color: "#FFFFFF",
              }}
            >
              AI Research &amp; Dev Stack Finder
            </div>
            <div
              style={{
                display: "flex",
                marginTop: 18,
                fontSize: 26,
                lineHeight: 1.35,
                color: "#CBD5E1",
              }}
            >
              3-Step Personalized STEM, LaTeX &amp; MCP Tool Stack · LabBench Index
            </div>
          </div>

          <div
            style={{
              display: "flex",
              marginTop: "auto",
              paddingTop: 32,
              borderTop: "1px solid #334155",
              gap: 16,
            }}
          >
            {steps.map((step) => (
              <div
                key={step.n}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  flex: 1,
                  padding: "16px 20px",
                  borderRadius: 14,
                  border: "1px solid #334155",
                  backgroundColor: "#0B1120",
                }}
              >
                <div style={{ display: "flex", alignItems: "center" }}>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      width: 28,
                      height: 28,
                      borderRadius: 7,
                      backgroundColor: "#10B981",
                      color: "#022C22",
                      fontSize: 16,
                      fontWeight: 700,
                      marginRight: 12,
                    }}
                  >
                    {step.n}
                  </div>
                  <div
                    style={{
                      display: "flex",
                      fontSize: 21,
                      fontWeight: 600,
                      color: "#F8FAFC",
                    }}
                  >
                    {step.title}
                  </div>
                </div>
                <div
                  style={{
                    display: "flex",
                    marginTop: 10,
                    fontSize: 16,
                    color: "#94A3B8",
                  }}
                >
                  {step.detail}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
