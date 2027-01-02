import { permanentRedirect } from "next/navigation";

// Retired route. next.config.ts answers this URL with a 301 before this file is reached;
// the redirect here is only a fallback. Safe to delete together with this folder.
export default function Page() {
  permanentRedirect("/ai-data-cloud-development/ai-automation-development");
}
