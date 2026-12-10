import { ogSize, renderOg } from "@/lib/og";

export const alt = "Experience, Vishwa Patel";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOg({
    eyebrow: "Experience",
    title: "Seven years of showing up for people.",
    subtitle: "Licensed financial associate, four years teaching, and Computer Science at Western.",
  });
}
