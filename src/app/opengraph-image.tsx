import { ImageResponse } from "next/og";

export const alt = "Conduit AI | Business AI integration";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", width: "100%", height: "100%", padding: 78, background: "#fafbf7", color: "#191b17", borderTop: "22px solid #eeef78" }}>
      <div style={{ fontSize: 35, color: "#191b17" }}>Conduit AI</div>
      <div style={{ fontSize: 78, marginTop: 30, lineHeight: 1.05 }}>Your leads have a next step.</div>
      <div style={{ fontSize: 28, marginTop: 35, color: "#4e5149" }}>Operations · Finance · Team knowledge</div>
    </div>,
    size,
  );
}
