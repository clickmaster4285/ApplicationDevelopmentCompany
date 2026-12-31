import { articleOgImage } from "@/components/blog/articleOgImage";

export const alt = "AR and VR in mobile apps: ARKit, ARCore, Flutter, React Native and WebXR";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return articleOgImage({
    lines: ["AR and VR in", "mobile apps"],
    subtitle: "From the camera to the backend",
    boxes: ["ARKit", "ARCore", "Flutter", "React Native", "WebXR"],
  });
}
