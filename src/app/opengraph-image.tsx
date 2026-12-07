import { ImageResponse } from "next/og";

export const alt = "Conduit AI | Business AI integration";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", width: "100%", height: "100%", padding: 78, background: "#101d2b", color: "#f7fbff", borderTop: "22px solid #bbd8f6" }}>
      <div style={{ fontSize: 35, color: "#e3efff" }}>Conduit AI</div>
      <div style={{ fontSize: 78, marginTop: 30, lineHeight: 1.05 }}>Run every location to the same standard.</div>
      <div style={{ fontSize: 28, marginTop: 35, color: "#b6cfea" }}>Operations · Finance · Team knowledge</div>
    </div>,
    size,
  );
}
