import Link from "next/link";
import { CATEGORIES } from "@/lib/catalog";
import { site } from "@/lib/site";
import { IconDirect, IconInstagram, IconThreads } from "./Icons";
import { Peaks, Wordmark } from "./Brand";

export function Footer() {
  return (
    <footer className="ftr">
      <div className="wrap">
        <div className="ftr-cta">
          <div>
            <p className="eyebrow">Підбір розміру</p>
            <p className="ftr-cta-title">Не знаєте свій розмір? Напишіть зріст і параметри — підберемо костюм саме під вас.</p>
          </div>
          <a className="btn btn-pink" href={site.directUrl} target="_blank" rel="noopener noreferrer">
            <IconDirect /> Написати в Direct
          </a>
        </div>

        <div className="ftr-grid">
          <div className="ftr-brand">
            <Link href="/" className="ftr-logo" aria-label="На головну">
              <Peaks className="ftr-peaks" />
              <Wordmark />
            </Link>
            <p>
              Лижний одяг — новий і люкс б/у, термо-аксесуари.
              <br />
              Для всієї сімʼї · доставка по Україні та Європі.
            </p>
          </div>
          <nav className="ftr-col" aria-label="Каталог">
            <p className="eyebrow">Каталог</p>
            <Link href="/catalog?c=new">Новинки</Link>
            {CATEGORIES.map((c) => (
              <Link key={c.id} href={`/catalog?c=${c.id}`}>
                {c.name}
              </Link>
            ))}
          </nav>
          <nav className="ftr-col" aria-label="Покупцям">
            <p className="eyebrow">Покупцям</p>
            <Link href="/info/how-to-order">Як замовити</Link>
            <Link href="/info/delivery">Доставка та оплата</Link>
            <Link href="/info/sizes">Як підібрати розмір</Link>
            <Link href="/info/lux">Люкс б/у та сток</Link>
            <Link href="/about">Про магазин</Link>
            <Link href="/info/contacts">Контакти</Link>
          </nav>
          <div className="ftr-col">
            <p className="eyebrow">На звʼязку</p>
            <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer">
              <IconInstagram /> @{site.instagram}
            </a>
            <a href={site.threadsUrl} target="_blank" rel="noopener noreferrer">
              <IconThreads /> Threads
            </a>
            <a href={site.directUrl} target="_blank" rel="noopener noreferrer">
              <IconDirect /> Direct
            </a>
          </div>
        </div>
      </div>

      <div className="ftr-mast" aria-hidden>
        <span>Всіх сезонів</span>
      </div>

      <div className="wrap ftr-legal">
        <span>© {new Date().getFullYear()} Маркет Всіх Сезонів</span>
        <span>Зима · Гори · Стиль</span>
      </div>
    </footer>
  );
}
