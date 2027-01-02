import { ImageResponse } from "next/og";
import { SITE_NAME, SITE_TITLE } from "@/lib/seo";

export const alt = SITE_TITLE;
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
          justifyContent: "center",
          padding: 80,
          background: "#1a1814",
          color: "#f4efe6",
        }}
      >
        <div style={{ fontSize: 56, fontWeight: 600, lineHeight: 1.2 }}>{SITE_NAME}</div>
        <div style={{ marginTop: 28, fontSize: 32, color: "#c9a227" }}>EBV B95-8</div>
        <div style={{ marginTop: 8, fontSize: 32, color: "#c9a227" }}>KSHV GK18</div>
        <div style={{ marginTop: 8, fontSize: 32, color: "#c9a227" }}>HSV-1 strain 17</div>
      </div>
    ),
    { ...size },
  );
}
