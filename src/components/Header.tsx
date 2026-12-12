"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { BrandMark } from "@/components/BrandMark";

const navItems = [
  { href: "/", label: "首页" },
  { href: "/cases/", label: "AI 工作流" },
  { href: "/works/", label: "影像作品" },
  { href: "/about/", label: "关于" },
  { href: "/contact/", label: "联系" },
  { href: "/timeline/", label: "简历档案", protected: true }
];

export function Header() {
  const pathname = usePathname();
  const menuToggle = useRef<HTMLButtonElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 20);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const mobileViewport = window.matchMedia("(max-width: 800px)");
    const closeMenu = () => setMenuOpen(false);
    mobileViewport.addEventListener("change", closeMenu);
    window.addEventListener("popstate", closeMenu);
    return () => {
      mobileViewport.removeEventListener("change", closeMenu);
      window.removeEventListener("popstate", closeMenu);
    };
  }, [menuOpen]);

  const currentPath = pathname.endsWith("/") ? pathname : `${pathname}/`;
  const links = navItems.map((item) => {
    const currentPage = currentPath === item.href;
    const active = currentPage || (item.href !== "/" && currentPath.startsWith(item.href));
    return (
      <Link
        key={item.href}
        href={item.href}
        className={`${active ? "active" : ""}${item.protected ? " nav-lock" : ""}`.trim() || undefined}
        aria-current={currentPage ? "page" : active ? "location" : undefined}
        onClick={() => setMenuOpen(false)}
      >
        {item.protected && <span className="nav-lock__dot" aria-hidden="true" />}
        {item.label}
      </Link>
    );
  });

  return (
    <header
      className={`site-header${scrolled ? " site-header--scrolled" : ""}${pathname === "/" ? " site-header--home" : ""}`}
      onBlur={(event) => {
        if (menuOpen && !event.currentTarget.contains(event.relatedTarget)) setMenuOpen(false);
      }}
      onKeyDown={(event) => {
        if (menuOpen && event.key === "Escape") {
          event.preventDefault();
          setMenuOpen(false);
          menuToggle.current?.focus();
        }
      }}
    >
      <Link className="brand" href="/" aria-label="Ralph Studio 首页" onClick={() => setMenuOpen(false)}>
        <BrandMark />Ralph<span>Studio</span>
      </Link>
      <nav className="desktop-nav" aria-label="主导航">{links}</nav>
      <button
        type="button"
        ref={menuToggle}
        className="menu-toggle"
        aria-expanded={menuOpen}
        aria-controls="mobile-nav"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span /><span /><span />
        <span className="sr-only">{menuOpen ? "关闭菜单" : "打开菜单"}</span>
      </button>
      <nav id="mobile-nav" className={`mobile-nav ${menuOpen ? "mobile-nav--open" : ""}`} aria-label="移动导航">{links}</nav>
    </header>
  );
}
