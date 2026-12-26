import { ImageResponse } from "next/og";
import { ANSWERS, BEST_GUIDES, COMPARISONS, TOOLS } from "@/data";

export const alt =
  "LabBench Index — Tested Directory of STEM Research Writing & Developer AI / MCP Tools";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const SANS =
  'Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", Helvetica, Arial, sans-serif';

export default function OpengraphImage() {
  const stats = [
    { value: TOOLS.length, label: "Verified Tools" },
    { value: BEST_GUIDES.length, label: "Best Guides" },
    { value: COMPARISONS.length, label: "Comparisons" },
    { value: ANSWERS.length, label: "AEO Answers" },
  ];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          backgroundColor: "#FAFAFA",
          padding: "40px",
          fontFamily: SANS,
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            flex: 1,
            backgroundColor: "#FFFFFF",
            border: "1px solid #E5E7EB",
            borderRadius: 20,
            padding: "52px 60px 48px",
          }}
        >
          {/* Header */}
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
                  width: 60,
                  height: 60,
                  borderRadius: 14,
                  backgroundColor: "#0B1120",
                  color: "#FFFFFF",
                  fontSize: 24,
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
                    border: "3px solid #FFFFFF",
                  }}
                />
              </div>
              <div
                style={{
                  display: "flex",
                  marginLeft: 20,
                  fontSize: 32,
                  fontWeight: 700,
                  letterSpacing: -0.6,
                  color: "#0B1120",
                }}
              >
                LabBench Index
              </div>
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                padding: "10px 18px",
                borderRadius: 999,
                border: "1px solid #E5E7EB",
                backgroundColor: "#F4F5F7",
                fontSize: 18,
                fontWeight: 600,
                letterSpacing: 2,
                color: "#334155",
              }}
            >
              2026 ED.
            </div>
          </div>

          {/* Headline */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              marginTop: 52,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                fontSize: 18,
                fontWeight: 600,
                letterSpacing: 2.4,
                color: "#047857",
              }}
            >
              <div
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: 5,
                  backgroundColor: "#10B981",
                  marginRight: 12,
                }}
              />
              INDEPENDENT BENCHMARK &amp; DIRECTORY
            </div>
            <div
              style={{
                display: "flex",
                marginTop: 18,
                fontSize: 58,
                lineHeight: 1.08,
                fontWeight: 700,
                letterSpacing: -1.8,
                color: "#0B1120",
                maxWidth: 1000,
              }}
            >
              Tested Directory of STEM Research Writing &amp; Developer AI / MCP
              Tools
            </div>
          </div>

          {/* Stats */}
          <div
            style={{
              display: "flex",
              marginTop: "auto",
              paddingTop: 36,
              borderTop: "1px solid #E5E7EB",
              gap: 16,
            }}
          >
            {stats.map((stat) => (
              <div
                key={stat.label}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  flex: 1,
                  padding: "16px 20px",
                  borderRadius: 14,
                  border: "1px solid #E5E7EB",
                  backgroundColor: "#FAFAFA",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    fontSize: 38,
                    fontWeight: 700,
                    letterSpacing: -1,
                    color: "#0B1120",
                  }}
                >
                  {stat.value}
                </div>
                <div
                  style={{
                    display: "flex",
                    marginTop: 4,
                    fontSize: 18,
                    fontWeight: 500,
                    color: "#475569",
                  }}
                >
                  {stat.label}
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
