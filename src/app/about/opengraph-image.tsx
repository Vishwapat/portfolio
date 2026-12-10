import { ogSize, renderOg } from "@/lib/og";

export const alt = "About, Vishwa Patel";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOg({
    eyebrow: "About",
    title: "I learned to explain things before I learned to build them.",
    subtitle: "Four years teaching, a professional licence, and now Computer Science at Western.",
  });
}
