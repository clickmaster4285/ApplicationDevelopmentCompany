import { articleOgImage } from "@/components/blog/articleOgImage";

export const alt = "How to build an IoT app: embedded firmware, connectivity, IoT cloud and mobile app";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return articleOgImage({
    lines: ["How to build", "an IoT app"],
    subtitle: "From embedded firmware to the cloud and your phone",
    boxes: ["Device", "Connectivity", "Cloud", "Apps"],
  });
}
