import { ImageResponse } from "next/og";
import { loadFont, toArrayBuffer } from "@/lib/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** ios masks the corners itself, so the tile stays square edge to edge */
export default async function AppleIcon() {
  const serif = toArrayBuffer(await loadFont("InstrumentSerif-Italic.ttf"));
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#f6f3ec",
        color: "#2440b8",
        fontFamily: "Serif",
        fontStyle: "italic",
        fontSize: 104,
      }}
    >
      <div style={{ display: "flex", alignItems: "flex-end" }}>
        <span style={{ lineHeight: 0.78, letterSpacing: -4 }}>VP</span>
        <div
          style={{
            display: "flex",
            width: 16,
            height: 16,
            marginLeft: 5,
            marginBottom: 3,
            background: "#2440b8",
          }}
        />
      </div>
    </div>,
    { ...size, fonts: [{ name: "Serif", data: serif, style: "italic", weight: 400 }] },
  );
}
