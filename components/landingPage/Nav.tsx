"use client";

import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowRight, ArrowUpRight, BookOpen, Bot, Boxes, Brain, Briefcase, Building2,
  Calculator, ChevronDown, Cloud, Code2, Compass, Cpu, Database, Factory,
  FileText, GraduationCap, HeartPulse, Info, Landmark, Layers, Mail, MapPin,
  Newspaper, Route, Scale, Server, ShieldCheck, ShoppingCart, Smartphone,
  Truck, Users, Wallet, Workflow, type LucideIcon,
} from "lucide-react";
import type { NavGroup } from "@/lib/cms/navigation";
import { cn } from "@/lib/utils";
import type { MainNavItem, MegaLink, NavIcon } from "@/lib/nav-items";
import { HoverPrefetchLink } from "@/components/shared/HoverPrefetchLink";

// 432 px wide copy of logo-white.webp: sharp at the 36 px menu height on 3x screens.
const logo = "/images/logo-white-432.webp";

const ICONS: Record<NavIcon, LucideIcon> = {
  code: Code2, smartphone: Smartphone, brain: Brain, cloud: Cloud, database: Database,
  users: Users, building: Building2, cart: ShoppingCart, heart: HeartPulse, wallet: Wallet,
  bot: Bot, workflow: Workflow, factory: Factory, truck: Truck, graduation: GraduationCap,
  landmark: Landmark, layers: Layers, server: Server, cpu: Cpu, boxes: Boxes, scale: Scale,
  info: Info, shield: ShieldCheck, map: MapPin, briefcase: Briefcase, book: BookOpen,
  newspaper: Newspaper, file: FileText, calculator: Calculator, compass: Compass,
  route: Route, mail: Mail,
};

const CTA_HREF = "/contact";
const CTA_LABEL = "Start Your Project";

/** Blue → cyan CTA. Both gradient stops keep white text above 4.5:1 contrast. */
const ctaClass =
  "group/cta relative items-center justify-center gap-2 rounded-full " +
  "bg-[linear-gradient(135deg,#2563eb_0%,#0e7490_100%)] font-semibold text-white " +
  "shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_0_0_1px_rgba(34,211,238,0.35),0_10px_30px_-12px_rgba(14,165,233,0.7)] " +
  "transition-[transform,box-shadow,filter] duration-300 hover:-translate-y-0.5 hover:brightness-110 " +
  "hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.3),0_0_0_1px_rgba(34,211,238,0.6),0_14px_38px_-10px_rgba(34,211,238,0.75)] " +
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-black " +
  "motion-reduce:transition-none motion-reduce:hover:translate-y-0";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/80 focus-visible:ring-offset-0";

const norm = (href: string) => {
  const path = href.split(/[?#]/)[0];
  return path.length > 1 ? path.replace(/\/+$/, "") : path;
};

const firstSegment = (href: string) => norm(href).split("/")[1] ?? "";

function allLinks(item: MainNavItem): MegaLink[] {
  return [
    { label: item.label, href: item.href },
    ...(item.features ?? []),
    ...item.columns.flatMap((c) => (c.href ? [{ label: c.title, href: c.href }, ...c.links] : c.links)),
  ];
}

const isExternal = (link: MegaLink) => link.target === "_blank";
const linkTargetProps = (link: MegaLink) =>
  isExternal(link) ? { target: "_blank", rel: "noopener noreferrer" } : {};

/** ERP header navigation -> the mega menu shape (one column per group). */
function fromCms(groups: NavGroup[]): MainNavItem[] {
  return groups.map((group) => ({
    label: group.label,
    href: group.href,
    columns: group.items.length > 0 ? [{ title: group.label, links: group.items }] : [],
  }));
}

export function Nav({
  cmsItems,
  items = [],
}: {
  cmsItems?: NavGroup[];
  /** Built-in menu, computed on the server (see lib/nav-items.ts). */
  items?: MainNavItem[];
} = {}) {
  const pathname = usePathname() ?? "/";
  const current = norm(pathname);
  const baseId = useId();

  // ERP header navigation replaces the built-in menu only when the ERP has items.
  const mainNav = useMemo<MainNavItem[]>(
    () => (cmsItems && cmsItems.length > 0 ? fromCms(cmsItems) : items),
    [cmsItems, items],
  );

  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<number | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<number | null>(null);
  // The mobile drawer's links are only rendered once it has been opened: the
  // desktop panels already put every link in the server HTML for crawlers.
  const [mobileMounted, setMobileMounted] = useState(false);

  const headerRef = useRef<HTMLElement>(null);
  const triggerRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const panelRefs = useRef<(HTMLDivElement | null)[]>([]);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const hoverTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Which top-level section the current page belongs to (first match wins).
  const activeSection = useMemo(() => {
    if (current === "/") return -1;
    const seg = firstSegment(current);
    let bySegment = -1;
    for (let i = 0; i < mainNav.length; i++) {
      const links = allLinks(mainNav[i]);
      if (links.some((l) => norm(l.href) === current)) return i;
      if (bySegment === -1 && links.some((l) => firstSegment(l.href) === seg)) bySegment = i;
    }
    return bySegment;
  }, [current, mainNav]);

  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setScrolled(window.scrollY > 24));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Close everything on route change.
  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
    setMobileSection(null);
  }, [pathname]);

  // Desktop: click / tap outside the header closes the open panel.
  useEffect(() => {
    if (openMenu === null) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setOpenMenu(null);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [openMenu]);

  // Mobile drawer: Escape closes it, and the page behind it does not scroll.
  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        toggleRef.current?.focus();
      }
    };
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    return () => {
      root.style.overflow = previous;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  // The drawer only exists below the xl breakpoint: close it when resized past.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1280px)");
    const onChange = () => {
      if (mq.matches) setMobileOpen(false);
      else setOpenMenu(null);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => () => {
    if (hoverTimer.current) clearTimeout(hoverTimer.current);
  }, []);

  const clearHover = () => {
    if (hoverTimer.current) clearTimeout(hoverTimer.current);
    hoverTimer.current = null;
  };

  const hoverOpen = (index: number) => (event: React.PointerEvent) => {
    if (event.pointerType !== "mouse") return; // touch / pen use click
    clearHover();
    // Switch instantly between menus; delay only the first open a little.
    hoverTimer.current = setTimeout(() => setOpenMenu(index), openMenu === null ? 80 : 0);
  };

  const hoverClose = (event: React.PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    clearHover();
    hoverTimer.current = setTimeout(() => setOpenMenu(null), 180);
  };

  const focusFirstLink = useCallback((index: number) => {
    requestAnimationFrame(() => {
      panelRefs.current[index]?.querySelector<HTMLAnchorElement>("a[href]")?.focus();
    });
  }, []);

  const onTriggerKeyDown = (index: number) => (event: React.KeyboardEvent) => {
    const count = mainNav.length;
    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        setOpenMenu(index);
        focusFirstLink(index);
        break;
      case "ArrowRight":
      case "ArrowLeft": {
        event.preventDefault();
        const next = (index + (event.key === "ArrowRight" ? 1 : -1) + count) % count;
        triggerRefs.current[next]?.focus();
        if (openMenu !== null) setOpenMenu(next);
        break;
      }
      case "Escape":
        if (openMenu !== null) {
          event.preventDefault();
          setOpenMenu(null);
        }
        break;
    }
  };

  const onPanelKeyDown = (index: number) => (event: React.KeyboardEvent) => {
    if (event.key === "Escape") {
      event.preventDefault();
      setOpenMenu(null);
      triggerRefs.current[index]?.focus();
      return;
    }
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      const links = Array.from(
        panelRefs.current[index]?.querySelectorAll<HTMLAnchorElement>("a[href]") ?? [],
      );
      const at = links.indexOf(document.activeElement as HTMLAnchorElement);
      if (at === -1) return;
      event.preventDefault();
      const next = event.key === "ArrowDown" ? Math.min(at + 1, links.length - 1) : at - 1;
      if (next < 0) triggerRefs.current[index]?.focus();
      else links[next]?.focus();
    }
  };

  // Tabbing out of a menu item (trigger + panel) closes its panel.
  const onItemBlur = (index: number) => (event: React.FocusEvent<HTMLLIElement>) => {
    const next = event.relatedTarget as Node | null;
    if (next && !event.currentTarget.contains(next) && openMenu === index) setOpenMenu(null);
  };

  const closeAll = () => {
    setOpenMenu(null);
    setMobileOpen(false);
  };

  const toggleMobile = () => {
    setMobileMounted(true);
    setMobileSection(null);
    setMobileOpen((open) => !open);
  };

  return (
    <header
      ref={headerRef}
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,box-shadow,backdrop-filter] duration-500 motion-reduce:transition-none ${
        scrolled || openMenu !== null || mobileOpen
          ? "border-b border-white/[0.08] bg-[#050505]/80 shadow-[0_18px_50px_-30px_rgba(0,0,0,0.9)] backdrop-blur-2xl backdrop-saturate-150"
          : "border-b border-transparent bg-gradient-to-b from-black/40 to-transparent"
      }`}
    >
      {/* Hairline accent that appears once the page scrolls. */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent transition-opacity duration-500 ${
          scrolled ? "opacity-100" : "opacity-0"
        }`}
      />

      <div
        className={`mx-auto flex w-full max-w-[1440px] items-center justify-between gap-4 px-4 transition-[height] duration-500 motion-reduce:transition-none sm:px-6 xl:gap-5 ${
          scrolled ? "h-[68px]" : "h-[84px]"
        }`}
      >
        {/* Logo */}
        <HoverPrefetchLink
          href="/"
          aria-label="ClickMasters home"
          className={`group flex shrink-0 items-center rounded-md ${focusRing}`}
          onClick={closeAll}
        >
          <img
            src={logo}
            alt="ClickMasters"
            width={432}
            height={93}
            className="h-7 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.025] sm:h-8 min-[1440px]:h-9"
          />
        </HoverPrefetchLink>

        {/* Desktop navigation */}
        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center">
            {mainNav.map((item, index) => {
              const hasPanel = item.columns.length > 0;
              const isOpen = openMenu === index;
              const isActive = activeSection === index;
              const panelId = `${baseId}-panel-${index}`;
              const labelClass = `relative flex items-center gap-0.5 whitespace-nowrap rounded-full px-2 py-2 text-[12.5px] font-medium tracking-[-0.005em] transition-colors duration-200 min-[1440px]:gap-1 min-[1440px]:px-3 min-[1440px]:text-[13.5px] ${focusRing} ${
                isOpen || isActive ? "text-white" : "text-white/70 hover:text-white"
              }`;
              const underline = (
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-3 -bottom-0.5 h-px origin-left bg-gradient-to-r from-sky-400 to-cyan-300 transition-transform duration-300 motion-reduce:transition-none ${
                    isOpen || isActive ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              );

              if (!hasPanel) {
                return (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className={labelClass}
                      aria-current={norm(item.href) === current ? "page" : undefined}
                    >
                      {item.label}
                      {underline}
                    </Link>
                  </li>
                );
              }

              return (
                <li
                  key={item.label}
                  onPointerEnter={hoverOpen(index)}
                  onPointerLeave={hoverClose}
                  onBlur={onItemBlur(index)}
                >
                  <button
                    ref={(el) => {
                      triggerRefs.current[index] = el;
                    }}
                    type="button"
                    className={labelClass}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenMenu(isOpen ? null : index)}
                    onKeyDown={onTriggerKeyDown(index)}
                  >
                    {item.label}
                    <ChevronDown
                      aria-hidden="true"
                      className={`h-3.5 w-3.5 opacity-60 transition-transform duration-300 motion-reduce:transition-none ${
                        isOpen ? "rotate-180 opacity-100" : ""
                      }`}
                    />
                    {underline}
                  </button>

                  {/* Panel: always in the HTML (crawlable), display:none while closed. */}
                  <div
                    id={panelId}
                    ref={(el) => {
                      panelRefs.current[index] = el;
                    }}
                    className={`absolute inset-x-0 top-full px-4 pt-2 sm:px-6 ${isOpen ? "block" : "hidden"}`}
                    onKeyDown={onPanelKeyDown(index)}
                  >
                    <MegaPanel
                      item={item}
                      current={current}
                      onNavigate={closeAll}
                    />
                  </div>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <Link
            href={CTA_HREF}
            className={`${ctaClass} hidden whitespace-nowrap px-4 py-2.5 text-[13px] sm:inline-flex min-[1440px]:px-6 min-[1440px]:py-3 min-[1440px]:text-sm`}
            onClick={closeAll}
          >
            {CTA_LABEL}
            <ArrowRight
              aria-hidden="true"
              className="hidden h-4 w-4 transition-transform duration-300 group-hover/cta:translate-x-0.5 motion-reduce:transition-none min-[1440px]:block"
            />
          </Link>

          {/* Mobile / tablet menu toggle */}
          <button
            ref={toggleRef}
            type="button"
            onClick={toggleMobile}
            className={`relative flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] transition-colors hover:bg-white/[0.08] xl:hidden ${focusRing}`}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
          >
            <span aria-hidden="true" className="relative block h-3.5 w-5">
              <span
                className={`absolute left-0 top-0 block h-0.5 w-5 rounded bg-white transition-transform duration-300 ${
                  mobileOpen ? "translate-y-[6px] rotate-45" : ""
                }`}
              />
              <span
                className={`absolute left-0 top-[6px] block h-0.5 w-5 rounded bg-white transition-opacity duration-200 ${
                  mobileOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`absolute left-0 top-3 block h-0.5 w-5 rounded bg-white transition-transform duration-300 ${
                  mobileOpen ? "-translate-y-[6px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {/* Mobile / tablet drawer */}
      <nav
        id="mobile-menu"
        aria-label="Mobile"
        data-lenis-prevent
        className={`absolute inset-x-0 top-full border-b border-white/[0.08] bg-[#050505] xl:hidden ${
          mobileOpen
            ? "block animate-in fade-in slide-in-from-top-2 duration-300 motion-reduce:animate-none"
            : "hidden"
        }`}
      >
        {mobileMounted && (
          <div
            className={`mx-auto max-w-3xl overflow-y-auto overscroll-contain px-4 pb-8 pt-3 sm:px-6 ${
              scrolled ? "max-h-[calc(100dvh-68px)]" : "max-h-[calc(100dvh-84px)]"
            }`}
          >
            <ul className="divide-y divide-white/[0.06]">
              {mainNav.map((item, index) => {
                const hasPanel = item.columns.length > 0;
                const isOpen = mobileSection === index;
                const isActive = activeSection === index;
                const sectionId = `${baseId}-m-${index}`;
                const rowClass = `flex w-full items-center justify-between gap-3 rounded-lg px-2 py-4 text-left text-[15px] font-medium transition-colors ${focusRing} ${
                  isActive || isOpen ? "text-white" : "text-white/75 hover:text-white"
                }`;

                if (!hasPanel) {
                  return (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        className={rowClass}
                        aria-current={norm(item.href) === current ? "page" : undefined}
                        onClick={closeAll}
                        {...linkTargetProps(item)}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                }

                return (
                  <li key={item.label}>
                    <button
                      type="button"
                      className={rowClass}
                      aria-expanded={isOpen}
                      aria-controls={sectionId}
                      onClick={() => setMobileSection(isOpen ? null : index)}
                    >
                      <span className="flex items-center gap-2.5">
                        {isActive && (
                          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                        )}
                        {item.label}
                      </span>
                      <ChevronDown
                        aria-hidden="true"
                        className={`h-4 w-4 shrink-0 text-white/50 transition-transform duration-300 motion-reduce:transition-none ${
                          isOpen ? "rotate-180 text-cyan-300" : ""
                        }`}
                      />
                    </button>
                    <div
                      id={sectionId}
                      className={isOpen ? "block animate-in fade-in duration-200 pb-5" : "hidden"}
                    >
                      <MobileSection item={item} current={current} onNavigate={closeAll} />
                    </div>
                  </li>
                );
              })}
            </ul>

            <Link
              href={CTA_HREF}
              className={`${ctaClass} mt-6 flex w-full px-6 py-3.5 text-[15px]`}
              onClick={closeAll}
            >
              {CTA_LABEL}
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
}

function MegaPanel({
  item,
  current,
  onNavigate,
}: {
  item: MainNavItem;
  current: string;
  onNavigate: () => void;
}) {
  const hasIntro = !!(item.intro || item.features?.length);
  const cols = item.columns.length;
  const gridCols =
    cols >= 5
      ? "grid-cols-5 gap-x-5"
      : cols === 4
        ? "grid-cols-4 gap-x-6"
        : cols === 3
          ? "grid-cols-3 gap-x-6"
          : cols === 2
            ? "grid-cols-2 gap-x-6"
            : "grid-cols-1";

  return (
    <div
      data-lenis-prevent
      className="mx-auto max-h-[calc(100dvh-96px)] max-w-[1280px] overflow-y-auto overscroll-contain rounded-2xl border border-white/10 bg-[#0a0b0d] shadow-[0_40px_120px_-40px_rgba(0,0,0,0.95),0_0_0_1px_rgba(255,255,255,0.02)] animate-in fade-in slide-in-from-top-1 duration-200 motion-reduce:animate-none">
      <div
        className={
          hasIntro ? (cols >= 5 ? "grid grid-cols-[264px_1fr]" : "grid grid-cols-[300px_1fr]") : ""
        }
      >
        {hasIntro && (
          <div className="relative flex flex-col gap-5 border-r border-white/[0.06] bg-[radial-gradient(120%_80%_at_0%_0%,rgba(14,165,233,0.12),transparent_60%)] p-7">
            <div>
              {item.pillar ? (
                <p>
                  <Link
                    href={item.pillar.href}
                    onClick={onNavigate}
                    aria-current={norm(item.pillar.href) === current ? "page" : undefined}
                    className={cn(
                      "group/pillar -mx-1 inline-flex items-center gap-1.5 rounded px-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-cyan-300 transition-colors hover:text-cyan-100",
                      focusRing,
                    )}
                  >
                    {item.pillar.label}
                    <ArrowRight
                      aria-hidden="true"
                      className="h-3 w-3 transition-transform duration-150 group-hover/pillar:translate-x-0.5"
                    />
                  </Link>
                </p>
              ) : (
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-cyan-300/80">
                  {item.label}
                </p>
              )}
              {item.intro && (
                <p className="mt-3 text-[13.5px] leading-relaxed text-white/60">{item.intro}</p>
              )}
            </div>

            {item.features && item.features.length > 0 && (
              <ul className="flex flex-col gap-2">
                {item.features.map((feature) => {
                  const Icon = ICONS[feature.icon] ?? Compass;
                  return (
                    <li key={feature.href}>
                      <Link
                        href={feature.href}
                        onClick={onNavigate}
                        aria-current={norm(feature.href) === current ? "page" : undefined}
                        className={`group/feat flex items-start gap-3 rounded-xl border border-white/[0.06] bg-white/[0.025] p-3 transition-colors duration-200 hover:border-cyan-400/30 hover:bg-white/[0.05] ${focusRing}`}
                      >
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-gradient-to-br from-sky-500/20 to-cyan-400/10 text-cyan-300">
                          <Icon aria-hidden="true" className="h-[18px] w-[18px]" />
                        </span>
                        <span className="min-w-0">
                          <span className="flex items-center gap-1 text-[13.5px] font-semibold text-white">
                            {feature.label}
                            <ArrowUpRight
                              aria-hidden="true"
                              className="h-3.5 w-3.5 text-white/40 transition-transform duration-200 group-hover/feat:-translate-y-0.5 group-hover/feat:translate-x-0.5 group-hover/feat:text-cyan-300"
                            />
                          </span>
                          <span className="mt-0.5 block text-[12.5px] leading-snug text-white/50">
                            {feature.description}
                          </span>
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            )}

            {item.seeAll && (
              <Link
                href={item.seeAll.href}
                onClick={onNavigate}
                className={`group/all mt-auto inline-flex items-center gap-1.5 self-start rounded-md text-[13px] font-semibold text-cyan-300 transition-colors hover:text-cyan-200 ${focusRing}`}
              >
                {item.seeAll.label}
                <ArrowRight
                  aria-hidden="true"
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover/all:translate-x-0.5"
                />
              </Link>
            )}
          </div>
        )}

        <div className={`grid ${gridCols} gap-y-6 p-7`}>
          {item.columns.map((column) => {
            const Icon = column.icon ? ICONS[column.icon] : null;
            return (
              <div key={column.title} className="min-w-0">
                <ColumnHeading
                  title={column.title}
                  href={column.href}
                  icon={Icon}
                  current={current}
                  onNavigate={onNavigate}
                  // Five narrow columns: two-line headings, so keep every list on one baseline.
                  className={cols >= 5 ? "mb-3 min-h-[32px]" : "mb-3"}
                />
                <ul className="flex flex-col gap-0.5">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <MenuLink link={link} current={current} onNavigate={onNavigate} />
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex items-center justify-between gap-4 border-t border-white/[0.06] bg-white/[0.015] px-7 py-3.5">
        <p className="text-[12.5px] text-white/45">
          Not sure where to start? Our engineers will scope it with you, free.
        </p>
        <Link
          href={CTA_HREF}
          onClick={onNavigate}
          className={`group/talk inline-flex items-center gap-1.5 rounded-md text-[12.5px] font-semibold text-white/80 transition-colors hover:text-cyan-300 ${focusRing}`}
        >
          Talk to an expert
          <ArrowRight
            aria-hidden="true"
            className="h-3.5 w-3.5 transition-transform duration-200 group-hover/talk:translate-x-0.5"
          />
        </Link>
      </div>
    </div>
  );
}

const headingClass =
  "flex items-start gap-2 text-[11px] font-semibold uppercase leading-[1.45] tracking-[0.16em]";

/** Column title; a link (to a pillar page) when the column has an href. */
function ColumnHeading({
  title,
  href,
  icon: Icon,
  current,
  onNavigate,
  className = "",
}: {
  title: string;
  href?: string;
  icon: LucideIcon | null;
  current: string;
  onNavigate: () => void;
  className?: string;
}) {
  const icon = Icon && (
    <Icon aria-hidden="true" className="mt-px h-3.5 w-3.5 shrink-0 text-cyan-300/70" />
  );
  if (!href) {
    return (
      <p className={cn(headingClass, "text-white/45", className)}>
        {icon}
        <span>{title}</span>
      </p>
    );
  }
  const active = norm(href) === current;
  // Keep the arrow on the same line as the last word.
  const split = title.lastIndexOf(" ");
  const head = split === -1 ? "" : title.slice(0, split + 1);
  const tail = split === -1 ? title : title.slice(split + 1);
  return (
    <p className={className}>
      <Link
        href={href}
        onClick={onNavigate}
        aria-current={active ? "page" : undefined}
        className={cn(
          headingClass,
          "group/head -mx-1 inline-flex rounded px-1 transition-colors duration-150",
          active ? "text-cyan-200" : "text-white/80 hover:text-cyan-200",
          focusRing,
        )}
      >
        {icon}
        {/* The arrow stays after the last word when the heading wraps. */}
        <span>
          {head}
          <span className="whitespace-nowrap">
            {tail}
            <ArrowRight
            aria-hidden="true"
              className="ml-1.5 inline-block h-3 w-3 align-[-2px] text-cyan-300/70 transition-transform duration-150 group-hover/head:translate-x-0.5"
            />
          </span>
        </span>
      </Link>
    </p>
  );
}

function MenuLink({
  link,
  current,
  onNavigate,
  className = "",
}: {
  link: MegaLink;
  current: string;
  onNavigate: () => void;
  className?: string;
}) {
  const active = norm(link.href) === current;
  return (
    <Link
      href={link.href}
      onClick={onNavigate}
      aria-current={active ? "page" : undefined}
      {...linkTargetProps(link)}
      className={cn(
        "group/link -mx-2 flex items-start gap-2 rounded-md px-2 py-1.5 text-[13.5px] leading-snug transition-colors duration-150",
        focusRing,
        active ? "bg-white/[0.06] text-white" : "text-white/65 hover:bg-white/[0.04] hover:text-white",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={`mt-[0.6em] h-1 w-1 shrink-0 rounded-full transition-colors duration-150 ${
          active ? "bg-cyan-300" : "bg-white/20 group-hover/link:bg-cyan-300"
        }`}
      />
      {/* Wraps rather than truncating, so every service name stays readable. */}
      <span className="min-w-0 text-pretty">{link.label}</span>
    </Link>
  );
}

function MobileSection({
  item,
  current,
  onNavigate,
}: {
  item: MainNavItem;
  current: string;
  onNavigate: () => void;
}) {
  return (
    <div className="flex flex-col gap-5 px-2">
      {item.pillar && (
        <Link
          href={item.pillar.href}
          onClick={onNavigate}
          aria-current={norm(item.pillar.href) === current ? "page" : undefined}
          className={`inline-flex items-center gap-1.5 self-start rounded-md text-[11px] font-semibold uppercase tracking-[0.16em] text-cyan-300 ${focusRing}`}
        >
          {item.pillar.label} overview
          <ArrowRight aria-hidden="true" className="h-3 w-3" />
        </Link>
      )}
      {item.features && item.features.length > 0 && (
        <ul className="grid gap-2 sm:grid-cols-2">
          {item.features.map((feature) => {
            const Icon = ICONS[feature.icon] ?? Compass;
            return (
              <li key={feature.href}>
                <Link
                  href={feature.href}
                  onClick={onNavigate}
                  aria-current={norm(feature.href) === current ? "page" : undefined}
                  className={`flex items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.03] p-3 transition-colors hover:border-cyan-400/30 ${focusRing}`}
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-sky-500/20 to-cyan-400/10 text-cyan-300">
                    <Icon aria-hidden="true" className="h-[18px] w-[18px]" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold text-white">{feature.label}</span>
                    <span className="block text-xs leading-snug text-white/50">{feature.description}</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      )}

      <div className="grid gap-x-6 gap-y-5 sm:grid-cols-2">
        {item.columns.map((column) => {
          const Icon = column.icon ? ICONS[column.icon] : null;
          return (
            <div key={column.title}>
              <ColumnHeading
                title={column.title}
                href={column.href}
                icon={Icon}
                current={current}
                onNavigate={onNavigate}
                className="mb-2"
              />
              <ul className="flex flex-col">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <MenuLink
                      link={link}
                      current={current}
                      onNavigate={onNavigate}
                      className="mx-0 py-2.5 text-[14.5px]"
                    />
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>

      {item.seeAll && (
        <Link
          href={item.seeAll.href}
          onClick={onNavigate}
          className={`inline-flex items-center gap-1.5 self-start rounded-md text-sm font-semibold text-cyan-300 ${focusRing}`}
        >
          {item.seeAll.label}
          <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
        </Link>
      )}
    </div>
  );
}
