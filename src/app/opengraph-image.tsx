import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const alt = `${site.name}: ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          position: "relative",
          background: "linear-gradient(#081b17, #0e2a24 50%, #b4532a)",
          color: "#f3e9d2",
        }}
      >
        <div style={{ position: "absolute", bottom: 60, width: 220, height: 220, borderRadius: 220, background: "#e8a33d" }} />
        <div style={{ position: "absolute", bottom: -260, left: -100, width: 1400, height: 400, borderRadius: "50%", background: "#081b17" }} />
        <div style={{ fontSize: 40, color: "#bfd3c6" }}>{site.name}</div>
        <div style={{ fontSize: 100, marginTop: 8 }}>{site.tagline}</div>
        <div style={{ fontSize: 32, marginTop: 16, marginBottom: 120 }}>Elephant jeep safaris from Dambulla, Sri Lanka</div>
      </div>
    ),
    size,
  );
}
