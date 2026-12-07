import { ImageResponse } from "next/og";

export const alt = "Conduit AI | Business AI integration";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", width: "100%", height: "100%", padding: 78, background: "#101b35", color: "#ffffff" }}>
      <div style={{ fontSize: 35, color: "#a6bbff" }}>Conduit AI</div>
      <div style={{ fontSize: 78, marginTop: 30, lineHeight: 1.05 }}>Put AI to work in your business.</div>
      <div style={{ fontSize: 28, marginTop: 35, color: "#cbd8fe" }}>Operations · Finance · Team knowledge</div>
    </div>,
    size,
  );
}
