import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    <div
      style={{
        background: "#a8d5ba",
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: "6px",
      }}
    >
      <div
        style={{
          color: "#0b0d0c",
          fontSize: 21,
          fontWeight: 700,
          lineHeight: 1,
          fontFamily: "serif",
        }}
      >
        T
      </div>
    </div>,
    size
  );
}
