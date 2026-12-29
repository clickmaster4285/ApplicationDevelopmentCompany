import type { Metadata } from "next";
import { canonicalUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Application Development Blog | ClickMasters",
  description:
    "Stories, frameworks, and lessons from the ClickMasters application development team.",
  alternates: {
    canonical: canonicalUrl("/blogs"),
  },
};

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
