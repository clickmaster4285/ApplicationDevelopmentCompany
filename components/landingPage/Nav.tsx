"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { NavGroup } from "@/lib/cms/navigation";
import type { MainNavItem } from "@/lib/nav-items";

const logo = "/images/logo-white.webp";

// Sub-component for dropdown item
function DropdownItem({
  item,
  isMobile = false,
}: {
  item: any;
  isMobile?: boolean;
}) {
  const pathname = usePathname();
  const isActive = pathname === item.href;

  return (
    <Link
      href={item.href}
      {...(item.target === "_blank"
        ? { target: "_blank", rel: "noopener noreferrer" }
        : {})}
      className={`
        block px-4 py-2 text-sm transition-colors rounded-lg
        ${
          isActive
            ? "text-white bg-white/10"
            : "text-white/70 hover:text-white hover:bg-white/5"
        }
        ${isMobile ? "text-base" : ""}
      `}
    >
      {item.label}
    </Link>
  );
}

export function Nav({
  cmsItems,
  items = [],
}: {
  cmsItems?: NavGroup[];
  /** Built-in menu, computed on the server (see lib/nav-items.ts). */
  items?: MainNavItem[];
} = {}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const pathname = usePathname();
  const toggleRef = useRef<HTMLButtonElement>(null);

  // ERP header navigation replaces the built-in menu only when the ERP has items.
  const mainNav: MainNavItem[] =
    cmsItems && cmsItems.length > 0 ? cmsItems : items;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setActiveDropdown(null);
  }, [pathname]);

  // Escape closes the mobile menu and returns focus to the toggle.
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [mobileMenuOpen]);

  const isActivePath = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname?.startsWith(href);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? "py-3 backdrop-blur-2xl bg-black/55 border-b border-white/[0.08] shadow-[0_12px_40px_-28px_rgba(255,255,255,0.28)]"
          : "py-5 bg-gradient-to-b from-black/25 to-transparent"
      }`}
    >
      <div className="mx-auto flex w-[min(1440px,92vw)] items-center justify-between gap-5 px-3 sm:px-5">
        {/* Logo */}
        <Link href="/" className="flex items-center group">
          <img
            src={logo}
            alt="ClickMasters"
            width={1074}
            height={232}
            className="h-9 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.025]"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-0.5 lg:flex">
          {mainNav.map((item) => (
            <div
              key={item.label}
              className="relative group"
              onMouseEnter={() => setActiveDropdown(item.label)}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              {item.items && item.items.length > 0 ? (
                <>
                  <Link
                    href={item.href}
                    className={`rounded-full px-3 py-2.5 text-[10px] font-medium uppercase tracking-[0.16em] transition-colors duration-200 ${
                      isActivePath(item.href)
                        ? "text-white"
                        : "text-white/60 hover:text-white"
                    }`}
                  >
                    {item.label}
                  </Link>
                  {/* Dropdown with scroll */}
                  {activeDropdown === item.label && (
                  <div className="absolute top-full left-0 pt-2 w-72">
                    <div className="bg-black/90 backdrop-blur-xl border border-white/10 rounded-xl p-2 shadow-2xl">
                      <div className="max-h-80 overflow-y-auto scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">
                        {item.items.slice(0, 8).map((subItem: any) => (
                          <DropdownItem key={subItem.href} item={subItem} />
                        ))}
                      </div>
                      {item.seeAll && (
                        <Link
                          href={item.seeAll}
                          className="block px-4 py-2 text-xs text-white/40 hover:text-white/70 transition-colors border-t border-white/5 mt-1 pt-2 text-center"
                        >
                          View All {item.label} →
                        </Link>
                      )}
                    </div>
                  </div>
                  )}
                </>
              ) : (
                <Link
                  href={item.href}
                  className={`rounded-full px-3 py-2.5 text-[10px] font-medium uppercase tracking-[0.16em] transition-colors duration-200 ${
                    isActivePath(item.href)
                      ? "text-white"
                      : "text-white/60 hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              )}
            </div>
          ))}
        </nav>

        {/* CTA Button */}
        <Link
          href="/contact"
          className="hidden shrink-0 rounded-full border border-white/25 bg-chrome px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.17em] text-[#050505] shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_34px_-12px_rgba(232,237,242,0.65)] md:inline-block"
        >
          Start a Project
        </Link>

        {/* Mobile Menu Toggle */}
        <button
          ref={toggleRef}
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden flex h-11 w-11 shrink-0 flex-col items-center justify-center gap-1.5"
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-menu"
        >
          <span
            className={`block w-6 h-0.5 bg-white transition-all duration-300 ${
              mobileMenuOpen ? "rotate-45 translate-y-2" : ""
            }`}
          />
          <span
            className={`block w-6 h-0.5 bg-white transition-all duration-300 ${
              mobileMenuOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block w-6 h-0.5 bg-white transition-all duration-300 ${
              mobileMenuOpen ? "-rotate-45 -translate-y-2" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile Menu */}
      <nav
        id="mobile-menu"
        aria-label="Mobile"
        className={`lg:hidden absolute inset-x-0 top-full bg-black/95 backdrop-blur-xl border-b border-white/5 transition-all duration-300 overflow-hidden ${
          mobileMenuOpen
            ? "visible max-h-[80vh] opacity-100"
            : "invisible max-h-0 opacity-0"
        }`}
      >
        <div className="p-4 overflow-y-auto max-h-[80vh]">
          {mainNav.map((item) => (
            <div
              key={item.label}
              className="border-b border-white/5 last:border-0"
            >
              {item.items && item.items.length > 0 ? (
                <>
                  <div className="flex items-center">
                    <Link
                      href={item.href}
                      className="flex-1 px-4 py-3 text-sm uppercase tracking-[0.18em] text-white/60 hover:text-white transition-colors"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {item.label}
                    </Link>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveDropdown(
                          activeDropdown === item.label ? null : item.label,
                        )
                      }
                      className="px-4 py-3 text-white/40 hover:text-white transition-colors"
                      aria-label={`${item.label} submenu`}
                      aria-expanded={activeDropdown === item.label}
                    >
                      <svg
                        aria-hidden="true"
                        className={`w-4 h-4 transition-transform duration-300 ${
                          activeDropdown === item.label ? "rotate-180" : ""
                        }`}
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    </button>
                  </div>
                  {mobileMenuOpen && activeDropdown === item.label && (
                    <div className="pl-4 pb-2 max-h-80 overflow-y-auto">
                      {item.items.slice(0, 8).map((subItem: any) => (
                        <DropdownItem
                          key={subItem.href}
                          item={subItem}
                          isMobile
                        />
                      ))}
                      {item.seeAll && (
                        <Link
                          href={item.seeAll}
                          className="block px-4 py-2 text-sm text-white/40 hover:text-white/70 transition-colors"
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          View All {item.label} →
                        </Link>
                      )}
                    </div>
                  )}
                </>
              ) : (
                <Link
                  href={item.href}
                  className={`block px-4 py-3 text-sm uppercase tracking-[0.18em] transition-colors ${
                    isActivePath(item.href)
                      ? "text-white"
                      : "text-white/60 hover:text-white"
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.label}
                </Link>
              )}
            </div>
          ))}
          <Link
            href="/contact"
            className="block mt-4 px-4 py-3 text-sm uppercase tracking-[0.18em] text-center rounded-full bg-chrome text-[#050505] font-medium"
            onClick={() => setMobileMenuOpen(false)}
          >
            Start a Project
          </Link>
        </div>
      </nav>

      {/* Custom scrollbar styles */}
      <style jsx>{`
        .scrollbar-thin::-webkit-scrollbar {
          width: 4px;
        }
        .scrollbar-thin::-webkit-scrollbar-track {
          background: transparent;
        }
        .scrollbar-thin::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.1);
          border-radius: 10px;
        }
        .scrollbar-thin::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 255, 255, 0.2);
        }
      `}</style>
    </header>
  );
}
