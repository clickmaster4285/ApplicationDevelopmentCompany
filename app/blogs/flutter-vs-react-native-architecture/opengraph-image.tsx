import { articleOgImage } from "@/components/blog/articleOgImage";

export const alt = "Flutter vs React Native architecture: rendering, state, testing and upgrades for apps that scale";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return articleOgImage({
    lines: ["Flutter vs React Native", "architecture"],
    subtitle: "Building mobile apps that scale and last",
    boxes: ["Rendering", "State", "Testing", "Upgrades"],
  });
}
