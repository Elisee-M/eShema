import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = "eShema — Engineering ideas. Creating possibilities.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          backgroundColor: "#111820",
          color: "#F5F4F0",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: "1px solid #283440",
            paddingBottom: "28px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <div
              style={{
                width: "46px",
                height: "46px",
                borderRadius: "50%",
                border: "6px solid #F5F4F0",
                borderRightColor: "transparent",
                display: "flex",
              }}
            />
            <div style={{ fontSize: "38px", fontWeight: 700, letterSpacing: "-2px" }}>
              eShema
            </div>
          </div>
          <div style={{ fontSize: "17px", color: "#9BA5B1", letterSpacing: "3px" }}>
            TECHNOLOGY &amp; DIGITAL INNOVATION
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          <div
            style={{
              fontSize: "76px",
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: "-3px",
              maxWidth: "920px",
            }}
          >
            Technology that moves ideas forward.
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <div style={{ width: "12px", height: "12px", backgroundColor: "#245BDB" }} />
            <div style={{ fontSize: "22px", color: "#9BA5B1" }}>{site.tagline}</div>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
