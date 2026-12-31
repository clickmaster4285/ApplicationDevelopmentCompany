import { articleOgImage } from "@/components/blog/articleOgImage";

export const alt = "Mobile app security best practices for iOS and Android: sign-in, tokens, storage, network and testing";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return articleOgImage({
    lines: ["Mobile app", "security"],
    subtitle: "iOS and Android, from sign-in to the server",
    boxes: ["Sign-in", "Tokens", "Storage", "Network", "Testing"],
  });
}
