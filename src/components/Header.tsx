"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { CATEGORIES, img } from "@/lib/catalog";
import { site } from "@/lib/site";
import { useStore } from "@/lib/store";
import { IconBag, IconChevron, IconClose, IconDirect, IconHeart, IconInstagram, IconSearch, IconThreads } from "./Icons";
import { Peaks, Wordmark } from "./Brand";

const NOTES = [
  "Відправка по Україні та Європі",
  "Подарунок до кожного замовлення",
  "Нові костюми від 4 999 ₴",
  "Люкс б/у від 1 999 ₴",
  "Розміри від S до 8XL",
];
const NAV = [
  { href: "/catalog?c=new", label: "Новинки" },
  { href: "/catalog?c=suits-w", label: "Жінкам" },
  { href: "/catalog?c=suits-m", label: "Чоловікам" },
  { href: "/catalog?c=lux", label: "Люкс б/у" },
];
const NAV_R = [
  { href: "/catalog?c=acc", label: "Аксесуари" },
  { href: "/catalog", label: "Каталог" },
];

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { count, openBag, wishlist, ready } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menu, setMenu] = useState(false);
  const [q, setQ] = useState("");
  const overHero = pathname === "/";

  useEffect(() => {
    let last = window.scrollY;
    const on = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      setHidden(y > 400 && y > last + 4 ? true : y < last - 4 ? false : (h) => h);
      last = y;
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => setMenu(false), [pathname]);

  useEffect(() => {
    document.documentElement.classList.toggle("is-menu", menu);
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [menu]);

  const solid = !overHero || scrolled;

  return (
    <>
      <div className="note-bar" aria-label="Оголошення">
        <div className="note-track">
          {[...NOTES, ...NOTES, ...NOTES].map((n, i) => (
            <span key={i} aria-hidden={i >= NOTES.length}>
              {n}
            </span>
          ))}
        </div>
      </div>

      <header className={`hdr${solid ? " is-solid" : ""}${hidden && !menu ? " is-hidden" : ""}`}>
        <div className="hdr-row">
          <div className="hdr-left">
            <button className="burger" aria-label={menu ? "Закрити меню" : "Меню"} aria-expanded={menu} onClick={() => setMenu((v) => !v)}>
              <span />
              <span />
            </button>
            <nav className="hdr-nav" aria-label="Основне меню">
              {NAV.map((n) => (
                <Link key={n.href} href={n.href}>
                  {n.label}
                </Link>
              ))}
            </nav>
          </div>

          <Link href="/" className="hdr-logo" aria-label={`${site.name} — на головну`}>
            <Peaks className="hdr-peaks" />
            <Wordmark className="hdr-word" />
          </Link>

          <div className="hdr-right">
            <nav className="hdr-nav hdr-nav-r" aria-label="Каталог">
              {NAV_R.map((n) => (
                <Link key={n.href} href={n.href}>
                  {n.label}
                </Link>
              ))}
            </nav>
            <button className="ico hide-s" aria-label="Пошук" onClick={() => setMenu(true)}>
              <IconSearch />
            </button>
            <Link href="/wishlist" className="ico" aria-label="Обране">
              <IconHeart />
              {ready && wishlist.length > 0 && <i className="dot">{wishlist.length}</i>}
            </Link>
            <button className="ico" aria-label={`Кошик: ${count}`} onClick={openBag}>
              <IconBag />
              {ready && count > 0 && <i className="dot">{count}</i>}
            </button>
          </div>
        </div>
      </header>

      <div className={`menu${menu ? " is-open" : ""}`} aria-hidden={!menu} inert={!menu}>
        <button className="menu-scrim" tabIndex={-1} aria-label="Закрити меню" onClick={() => setMenu(false)} />
        <aside
          className="menu-panel"
          role="dialog"
          aria-modal="true"
          aria-label="Меню"
          onClick={(e) => {
            if ((e.target as HTMLElement).closest("a")) setMenu(false);
          }}
        >
          <div className="menu-top">
            <button className="ico" aria-label="Закрити меню" onClick={() => setMenu(false)}>
              <IconClose />
            </button>
            <Peaks className="menu-peaks" />
          </div>

          <form
            className="menu-search"
            role="search"
            onSubmit={(e) => {
              e.preventDefault();
              router.push(`/catalog${q.trim() ? `?q=${encodeURIComponent(q.trim())}` : ""}`);
              setMenu(false);
            }}
          >
            <IconSearch />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Пошук: AKASAKA, батал, рукавиці…" aria-label="Пошук по каталогу" />
          </form>

          <nav className="menu-links" aria-label="Категорії">
            <Link href="/catalog?c=new" className="menu-link is-accent">
              Новинки сезону 2026/27
              <IconChevron />
            </Link>
            {CATEGORIES.map((c, i) => (
              <Link key={c.id} href={`/catalog?c=${c.id}`} className="menu-link" style={{ "--i": i } as React.CSSProperties}>
                <span className="menu-thumb">
                  <Image src={img(c.cover)} alt="" fill sizes="56px" />
                </span>
                {c.name}
                <small>{c.note}</small>
                <IconChevron />
              </Link>
            ))}
            <Link href="/catalog?c=hits" className="menu-link">
              Хіти сезону
              <IconChevron />
            </Link>
          </nav>

          <div className="menu-sub">
            <Link href="/about">Про магазин</Link>
            <Link href="/info/delivery">Доставка та оплата</Link>
            <Link href="/info/sizes">Як підібрати розмір</Link>
            <Link href="/info/lux">Люкс б/у та сток</Link>
            <Link href="/info/how-to-order">Як замовити</Link>
            <Link href="/info/contacts">Контакти</Link>
          </div>

          <div className="menu-social">
            <a href={site.directUrl} target="_blank" rel="noopener noreferrer" className="btn btn-pink btn-block">
              <IconDirect /> Написати в Direct
            </a>
            <div className="menu-icons">
              <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer">
                <IconInstagram /> @{site.instagram}
              </a>
              <a href={site.threadsUrl} target="_blank" rel="noopener noreferrer">
                <IconThreads /> Threads
              </a>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}
