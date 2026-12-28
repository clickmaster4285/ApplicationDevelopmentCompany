"use client";

// A link that is prefetched only when the visitor shows intent (hover, touch or
// keyboard focus). Used for the logo and breadcrumbs: they sit in the first
// screen of every page, so the default prefetch made every visit download the
// homepage's code and images as well.
// Pattern from node_modules/next/dist/docs/01-app/02-guides/prefetching.md.
import { useState, type ComponentProps } from "react";
import Link from "next/link";

export function HoverPrefetchLink(props: ComponentProps<typeof Link>) {
  const [active, setActive] = useState(false);
  const activate = () => setActive(true);
  return (
    <Link
      {...props}
      prefetch={active ? null : false}
      onMouseEnter={activate}
      onTouchStart={activate}
      onFocus={activate}
    />
  );
}
