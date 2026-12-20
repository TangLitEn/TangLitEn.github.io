"use client";

import Link from "next/link";
import Seal from "./Seal";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { SearchEntry } from "../lib/posts";
import styles from "./NavBar.module.css";
import { rememberPostSource } from "../lib/post-navigation";

export default function NavBar({ entries }: { entries: SearchEntry[] }) {
  const pathname = usePathname();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const header = useRef<HTMLElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const search = useRef<HTMLDivElement>(null);
  const words = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const matches = words.length ? entries.filter((entry) => words.every((word) => entry.searchText.includes(word))) : [];
  const results = matches.slice(0, 8);

  useEffect(() => {
    const rememberSource = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target instanceof Element ? event.target.closest("a[href]") : null;
      if (!(link instanceof HTMLAnchorElement) || (link.target && link.target !== "_self") || link.hasAttribute("download") || link.classList.contains("back-link")) return;
      rememberPostSource(link.href, window.location.href);
    };
    document.addEventListener("click", rememberSource, true);
    return () => document.removeEventListener("click", rememberSource, true);
  }, []);

  useEffect(() => {
    const element = header.current;
    if (!element) return;
    // Keep anchor targets below the header, including after text zoom or rotation.
    const updateHeight = () => {
      document.documentElement.style.setProperty("--header-height", `${element.getBoundingClientRect().height}px`);
    };
    updateHeight();
    const observer = new ResizeObserver(updateHeight);
    observer.observe(element);
    return () => {
      observer.disconnect();
      document.documentElement.style.removeProperty("--header-height");
    };
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement;
      const editing = /INPUT|TEXTAREA|SELECT/.test(target.tagName) || target.isContentEditable;
      if (!input.current) return;
      if (((event.metaKey || event.ctrlKey) && event.key === "k") || (event.key === "/" && !editing)) {
        event.preventDefault();
        input.current?.focus();
        setOpen(true);
      }
      if (event.key === "Escape") setOpen(false);
    };
    const onOutside = (event: PointerEvent) => {
      if (!search.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onOutside);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onOutside);
    };
  }, []);

  useEffect(() => {
    if (open && active >= 0) search.current?.querySelector(`#search-result-${active}`)?.scrollIntoView({ block: "nearest" });
  }, [active, open]);

  const isCheckpoint = pathname.startsWith("/blog/") && entries.some((entry) =>
    entry.checkpoint && pathname.replace(/\/$/, "") === `/blog/${entry.slug}`
  );
  const links = [
    { href: "/", label: "Notes", chinese: "随记", current: pathname === "/" || pathname.startsWith("/archive") || (pathname.startsWith("/blog/") && !isCheckpoint) },
    { href: "/about/", label: "About", chinese: "关于", current: pathname.replace(/\/$/, "") === "/about" || pathname.startsWith("/checkpoints") || isCheckpoint },
  ];

  return (
    <header ref={header} className="site-header">
      <div className="header-inner">
        <Link href="/" className="wordmark" aria-label="Lit En home">
          <Seal className={styles.logo} priority />
          <span className={styles.name}>Lit En<span lang="zh-Hans">个人随记</span></span>
        </Link>
        <nav className="main-nav" aria-label="Main navigation">
          {links.map(({ href, label, chinese, current }) => <Link key={href} href={href} aria-current={current ? "page" : undefined}><span lang="zh-Hans" className={styles.navChinese}>{chinese}</span>{label}</Link>)}
        </nav>
        <div className={styles.tools}>
          <div className="header-search" ref={search} onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
          }}>
            <div className="search-input-wrap">
              <span className="search-icon" aria-hidden="true" />
              <input ref={input} type="search" placeholder="Search the notebook…" aria-label="Search current posts and checkpoints"
                role="combobox" aria-expanded={open && words.length > 0} aria-controls={open && words.length > 0 ? "search-results" : undefined} aria-autocomplete="list"
                aria-activedescendant={open && active >= 0 ? `search-result-${active}` : undefined}
                value={query} onFocus={() => setOpen(true)} onChange={(event) => { setQuery(event.target.value); setOpen(true); setActive(-1); }}
                onKeyDown={(event) => {
                  if (event.key === "ArrowDown" || event.key === "ArrowUp") {
                    event.preventDefault(); setOpen(true);
                    setActive((index) => results.length ? (index + (event.key === "ArrowDown" ? 1 : -1) + results.length) % results.length : -1);
                  }
                  if (event.key === "Enter" && results.length) {
                    event.preventDefault();
                    const link = search.current?.querySelector<HTMLAnchorElement>(`#search-result-${Math.max(0, active)} a`);
                    link?.click();
                  }
                }} />
              <kbd aria-hidden="true">/</kbd>
            </div>
            {open && words.length > 0 && <div className="search-popover">
              <p className="search-status" role="status">{matches.length ? `${matches.length} result${matches.length === 1 ? "" : "s"}${matches.length > 8 ? " · showing first 8" : ""}` : `No results for “${query}”`}</p>
              <ul id="search-results" role="listbox" aria-label="Search results">
                {results.map((entry, index) => <li id={`search-result-${index}`} key={entry.slug} role="option" aria-selected={active === index}>
                  <Link href={`/blog/${entry.slug}/`} onClick={() => { setOpen(false); input.current?.blur(); }}>
                    <strong>{entry.title}</strong><span>{entry.checkpoint ? "Life checkpoint" : "Notebook"} · {entry.date.slice(0, 4)}{entry.tags.length > 0 && ` · ${entry.tags.join(" / ")}`}</span>
                  </Link>
                </li>)}
              </ul>
              {!matches.length && <p className="search-hint">Try a topic, project, or a word from a post.</p>}
            </div>}
          </div>
        </div>
      </div>
    </header>
  );
}
