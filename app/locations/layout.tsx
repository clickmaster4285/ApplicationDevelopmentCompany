import type { Metadata } from "next";
import { canonicalUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Locations We Serve | ClickMasters",
  description:
    "ClickMasters builds custom applications for US businesses, working remotely from San Francisco. See how remote delivery works and browse cities we serve.",
  alternates: {
    canonical: canonicalUrl("/locations"),
  },
};

export default function LocationsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
