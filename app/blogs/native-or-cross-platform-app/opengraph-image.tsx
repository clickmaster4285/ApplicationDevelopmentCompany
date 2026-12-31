import { articleOgImage } from "@/components/blog/articleOgImage";

export const alt = "Native or cross-platform: how to choose between Swift, Kotlin, Flutter, React Native and Kotlin Multiplatform";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return articleOgImage({
    lines: ["Native or", "cross-platform?"],
    subtitle: "How to choose for iOS and Android",
    boxes: ["Swift", "Kotlin", "Flutter", "React Native", "KMP"],
  });
}
