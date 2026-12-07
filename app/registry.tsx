"use client";

import React, { useState } from "react";
import { useServerInsertedHTML } from "next/navigation";
import { StyleRegistry, createStyleRegistry } from "styled-jsx";

/**
 * Server-renders `<style jsx>` rules (Next.js CSS-in-JS guide). Without it the
 * App Router only adds those styles after hydration, so components such as the
 * testimonial carousel render unstyled first and then jump (layout shift).
 */
export default function StyledJsxRegistry({ children }: { children: React.ReactNode }) {
  // Only create the stylesheet once (lazy initial state).
  const [jsxStyleRegistry] = useState(() => createStyleRegistry());

  useServerInsertedHTML(() => {
    const styles = jsxStyleRegistry.styles();
    jsxStyleRegistry.flush();
    return <>{styles}</>;
  });

  return <StyleRegistry registry={jsxStyleRegistry}>{children}</StyleRegistry>;
}
