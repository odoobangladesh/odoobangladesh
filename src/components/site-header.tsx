"use client";

import { Search } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { SiteBrandLockup } from "@/components/site-logo";

const nav = [
  { href: "/learning-center", label: "Learning Center" },
  { href: "/training", label: "Training" },
  { href: "/modules", label: "Modules" },
  { href: "/industries", label: "Industries" },
  { href: "/packages", label: "Packages" },
  { href: "/implementation-guide", label: "Implementation" },
] as const;

const SEARCH_PLACEHOLDER = "e.g. inventory, VAT, garments";

function learningCenterSearchHref(query: string) {
  const q = query.trim();
  if (!q) return "/learning-center#browse-catalog";
  return `/learning-center?q=${encodeURIComponent(q)}#browse-catalog`;
}

const chromeControl =
  "inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-control)] border border-line text-ink transition-colors duration-[var(--dur-fast)] hover:border-brand";

export function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [desktopQuery, setDesktopQuery] = useState("");
  const [mobileQuery, setMobileQuery] = useState("");
  const menuId = useId();
  const searchId = useId();
  const searchPanelId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);
  const openRef = useRef<HTMLButtonElement>(null);
  const searchToggleRef = useRef<HTMLButtonElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const searchWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const trigger = openRef.current;
    const dialog = document.getElementById(menuId);
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        return;
      }
      if (e.key !== "Tab" || !dialog) return;
      const focusable = dialog.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      trigger?.focus();
    };
  }, [menuOpen, menuId]);

  useEffect(() => {
    if (!searchOpen) return;
    searchInputRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSearchOpen(false);
        searchToggleRef.current?.focus();
      }
    };
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as Node | null;
      if (target && searchWrapRef.current?.contains(target)) return;
      setSearchOpen(false);
    };

    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, [searchOpen]);

  function goSearch(query: string) {
    setMenuOpen(false);
    setSearchOpen(false);
    setDesktopQuery("");
    setMobileQuery("");
    router.push(learningCenterSearchHref(query));
  }

  function onDesktopSearch(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    goSearch(desktopQuery);
  }

  function onMobileSearch(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    goSearch(mobileQuery);
  }

  return (
    <header
      className={`glass-surface sticky top-0 z-40 transition-[box-shadow,border-color] duration-[var(--dur-base)] ease-[var(--ease-out)] ${
        scrolled ? "border-line shadow-1" : "border-line/70"
      }`}
    >
      <div className="site-container flex h-[var(--header-h)] items-center justify-between gap-3 xl:gap-4">
        <div className="flex min-w-0 items-center gap-4 xl:gap-5">
          <SiteBrandLockup priority />
          <nav
            className="hidden min-w-0 items-center gap-0.5 xl:flex"
            aria-label="Primary"
          >
            {nav.map((item) => {
              const active =
                pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`nav-link relative px-1.5 py-2 text-sm text-ink-muted transition-colors duration-[var(--dur-fast)] hover:text-ink 2xl:px-2 ${
                    active ? "text-ink" : ""
                  }`}
                  aria-current={active ? "page" : undefined}
                >
                  {item.label}
                  <span
                    className={`absolute inset-x-1.5 bottom-1 h-px origin-left bg-brand transition-transform duration-[var(--dur-base)] ease-[var(--ease-out)] 2xl:inset-x-2 ${
                      active ? "scale-x-100" : "scale-x-0"
                    }`}
                    aria-hidden="true"
                  />
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <div ref={searchWrapRef} className="relative hidden md:block">
            <button
              ref={searchToggleRef}
              type="button"
              className={chromeControl}
              aria-label={searchOpen ? "Close search" : "Open search"}
              aria-expanded={searchOpen}
              aria-controls={searchPanelId}
              onClick={() => setSearchOpen((open) => !open)}
            >
              <Search className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            </button>
            {searchOpen ? (
              <form
                id={searchPanelId}
                onSubmit={onDesktopSearch}
                className="absolute right-0 top-full z-50 mt-2 flex w-[min(18rem,calc(100vw-2rem))] items-center gap-1 rounded-[var(--radius-control)] border border-line bg-surface p-1.5 shadow-2"
                role="search"
              >
                <label htmlFor={searchId} className="sr-only">
                  Search resources
                </label>
                <input
                  ref={searchInputRef}
                  id={searchId}
                  type="search"
                  value={desktopQuery}
                  onChange={(e) => setDesktopQuery(e.target.value)}
                  placeholder={SEARCH_PLACEHOLDER}
                  className="input-field !h-10 min-w-0 flex-1"
                  autoComplete="off"
                />
                <button
                  type="submit"
                  className={chromeControl}
                  aria-label="Submit search"
                >
                  <Search className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                </button>
              </form>
            ) : null}
          </div>
          <Link
            href="/contact"
            className="hidden h-10 items-center rounded-[var(--radius-control)] border border-line px-3 text-sm text-ink transition-colors duration-[var(--dur-fast)] hover:border-brand sm:inline-flex"
          >
            Request consultation
          </Link>
          <Link
            href="/training"
            className="hidden h-10 items-center rounded-[var(--radius-control)] bg-brand px-3 text-sm font-semibold text-on-brand transition-colors duration-[var(--dur-fast)] hover:bg-brand-hover sm:inline-flex"
          >
            Explore training
          </Link>
          <button
            ref={openRef}
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-control)] border border-line text-ink xl:hidden"
            aria-expanded={menuOpen}
            aria-controls={menuId}
            onClick={() => setMenuOpen(true)}
          >
            <span className="sr-only">Open menu</span>
            <span aria-hidden="true" className="flex flex-col gap-1.5">
              <span className="block h-0.5 w-5 bg-ink" />
              <span className="block h-0.5 w-5 bg-ink" />
              <span className="block h-0.5 w-5 bg-ink" />
            </span>
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div
          id={menuId}
          className="fixed inset-0 z-50 flex flex-col bg-surface xl:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div className="site-container flex h-[var(--header-h)] items-center justify-between border-b border-line">
            <SiteBrandLockup onNavigate={() => setMenuOpen(false)} />
            <button
              ref={closeRef}
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-control)] border border-line"
              onClick={() => setMenuOpen(false)}
            >
              <span className="sr-only">Close menu</span>
              <span aria-hidden="true" className="text-xl leading-none">
                ×
              </span>
            </button>
          </div>
          <nav
            className="site-container flex flex-1 flex-col gap-1 overflow-y-auto py-6"
            aria-label="Mobile"
          >
            <form onSubmit={onMobileSearch} className="mb-4" role="search">
              <label className="grid gap-1 text-sm">
                <span className="text-ink-muted">Search resources</span>
                <div className="flex gap-2">
                  <input
                    type="search"
                    value={mobileQuery}
                    onChange={(e) => setMobileQuery(e.target.value)}
                    placeholder={SEARCH_PLACEHOLDER}
                    className="input-field min-w-0 flex-1"
                    autoComplete="off"
                  />
                  <button
                    type="submit"
                    className={chromeControl}
                    aria-label="Submit search"
                  >
                    <Search className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                  </button>
                </div>
              </label>
            </form>
            {nav.map((item, i) => {
              const active =
                pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-[var(--radius-control)] px-3 py-3 text-base font-medium text-ink transition-opacity duration-[var(--dur-base)] ease-[var(--ease-out)] ${
                    active ? "bg-brand-tint text-brand-deep" : ""
                  }`}
                  style={{ transitionDelay: `calc(var(--stagger) * ${i})` }}
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="mt-6 flex flex-col gap-3 border-t border-line pt-6">
              <Link href="/contact" className="btn-secondary w-full">
                Request consultation
              </Link>
              <Link href="/training" className="btn-primary w-full">
                Explore training
              </Link>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
