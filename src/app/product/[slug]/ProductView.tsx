"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { CONDITION, img, postUrl, type Product } from "@/lib/catalog";
import { formatPrice } from "@/lib/format";
import { HELP_SIZE } from "@/lib/order";
import { site } from "@/lib/site";
import { useStore } from "@/lib/store";
import { IconArrow, IconCheck, IconClose, IconDirect, IconHeart, IconInstagram, IconRuler } from "@/components/Icons";

const STANDARD = ["S", "M", "L", "XL", "2XL", "3XL"];
/** short column names for the per-size table (fits a phone) */
const SHORT: Record<string, string> = { "Півобхват грудей": "ПОГ", "Півобхват низу": "Низ", Довжина: "Довж." };

/** How the size picker behaves for this product */
function sizeMode(p: Product): { options: string[]; fixed: string | null; note: string | null } {
  if (p.condition !== "new" && p.sizes.length <= 1)
    return { options: [], fixed: p.sizes[0] ? `${p.sizes[0]} (один екземпляр)` : "За замірами (один екземпляр)", note: "Річ в одному екземплярі — орієнтуйтеся на заміри нижче." };
  if (p.sizes.length === 1) return { options: [], fixed: p.sizes[0], note: null };
  if (p.sizes.length > 1) return { options: [...p.sizes, HELP_SIZE], fixed: null, note: null };
  if (p.category === "acc") return { options: [], fixed: "Уточнимо при підтвердженні", note: "Модель, колір і розмір уточнимо в повідомленнях." };
  return {
    options: [...STANDARD, HELP_SIZE],
    fixed: null,
    note: p.anySize ? "У наявності всі розміри — оберіть свій або попросіть підібрати." : "Оберіть орієнтовний розмір — менеджер підтвердить наявність і посадку.",
  };
}

export function ProductView({ product: p, category }: { product: Product; category: string }) {
  const { add, wishlist, toggleWish, ready } = useStore();
  const mode = sizeMode(p);
  const [size, setSize] = useState<string | null>(mode.fixed);
  const [warn, setWarn] = useState(false);
  const [slide, setSlide] = useState(0);
  const [zoom, setZoom] = useState<number | null>(null);
  const [showBar, setShowBar] = useState(false);
  const [added, setAdded] = useState(false);
  const gallery = useRef<HTMLDivElement>(null);
  const buyRef = useRef<HTMLDivElement>(null);
  const zoomRef = useRef<HTMLDivElement>(null);
  const photos = p.photos;
  const wished = ready && wishlist.includes(p.slug);
  const onRequest = p.price === null;
  const details = p.details.filter((d) => !(p.lead ?? "").includes(d.slice(0, 40)));
  const hasMeasure = p.measure.jacket.length + p.measure.pants.length > 0;

  useEffect(() => {
    const el = buyRef.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([e]) => setShowBar(!e.isIntersecting && e.boundingClientRect.top < 0), { threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("is-locked", zoom !== null);
    if (zoom === null) return;
    const el = zoomRef.current;
    if (el) el.scrollLeft = zoom * el.clientWidth;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setZoom(null);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [zoom]);

  const onScroll = () => {
    const el = gallery.current;
    if (!el) return;
    setSlide(Math.round(el.scrollLeft / el.clientWidth));
  };

  const buy = () => {
    if (!size) {
      setWarn(true);
      document.getElementById("sizes")?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    add({ slug: p.slug, name: p.name, size, photo: photos[0], price: p.price });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 2200);
  };

  return (
    <div className="pdp">
      <div className="pdp-gallery">
        <div className="pdp-track" ref={gallery} onScroll={onScroll} aria-label={`Фото: ${p.name}`}>
          {photos.map((id, i) => (
            <button key={id} className="pdp-shot" onClick={() => setZoom(i)} aria-label={`Збільшити фото ${i + 1}`}>
              <Image src={img(id)} alt={i === 0 ? p.name : ""} fill priority={i === 0} sizes="(max-width: 960px) 100vw, 30vw" quality={85} className="pdp-img" />
            </button>
          ))}
        </div>
        {photos.length > 1 && (
          <div className="pdp-dots" aria-hidden>
            {photos.map((id, i) => (
              <i key={id} className={i === slide ? "is-on" : ""} />
            ))}
          </div>
        )}
        <span className="pdp-count" aria-hidden>
          {slide + 1} / {photos.length}
        </span>
      </div>

      <div className="pdp-info">
        <div className="pdp-sticky">
          <nav className="crumbs" aria-label="Навігація">
            <Link href="/catalog">Каталог</Link>
            <span>/</span>
            <Link href={`/catalog?c=${p.category}`}>{category}</Link>
          </nav>
          <p className="pdp-tags">
            {p.isNew && <span className="pdp-badge">Новинка</span>}
            {p.condition !== "new" && <span className="pdp-badge is-lux">{CONDITION[p.condition]}</span>}
            {p.brand && <span className="pdp-brand">{p.brand}</span>}
          </p>
          <h1 className="pdp-name">{p.name}</h1>
          <p className={`pdp-price${onRequest ? " is-ask" : ""}`}>{formatPrice(p.price)}</p>
          {onRequest && <p className="pdp-ask-note">Асортимент оновлюється щодня — актуальну ціну менеджер назве при підтвердженні замовлення.</p>}
          {p.lead && <p className="pdp-lead">{p.lead}</p>}

          <div className="pdp-opt" id="sizes">
            <p className="pdp-label">
              Розмір {warn && !size && <span className="warn">— оберіть розмір</span>}
              <Link href="/info/sizes" className="pdp-guide">
                <IconRuler /> Як підібрати
              </Link>
            </p>
            {mode.fixed ? (
              <p className="pdp-fixed">{mode.fixed}</p>
            ) : (
              <div className="pdp-sizes" role="radiogroup" aria-label="Розмір">
                {mode.options.map((s) => (
                  <button key={s} role="radio" aria-checked={size === s} className={`size${size === s ? " is-on" : ""}${s === HELP_SIZE ? " is-help" : ""}`} onClick={() => (setSize(s), setWarn(false))}>
                    {s}
                  </button>
                ))}
              </div>
            )}
            {mode.note && <p className="pdp-note">{mode.note}</p>}
          </div>

          {(hasMeasure || p.sizeTable.length > 0) && (
            <div className="pdp-measure">
              {hasMeasure &&
                (["jacket", "pants"] as const).map(
                  (part) =>
                    p.measure[part].length > 0 && (
                      <dl key={part} className="mtable">
                        <p className="pdp-label">{part === "jacket" ? (p.category === "outer" && p.name.startsWith("Лижні штани") ? "Заміри" : "Заміри куртки") : "Заміри штанів"}</p>
                        {p.measure[part].map(([k, v], i) => (
                          <div key={`${k}${i}`}>
                            <dt>{k}</dt>
                            <dd>{v}</dd>
                          </div>
                        ))}
                      </dl>
                    ),
                )}
              {p.sizeTable.length > 0 && (
                <div className="table-wrap">
                  <p className="pdp-label">Заміри куртки, см</p>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Розмір</th>
                        {Object.keys(p.sizeTable[0][1]).map((h) => (
                          <th key={h} title={h}>
                            {SHORT[h] ?? h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {p.sizeTable.map(([s, row]) => (
                        <tr key={s}>
                          <th>{s}</th>
                          {Object.values(row).map((v, i) => (
                            <td key={i}>{v}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <p className="pdp-note">ПОГ — півобхват грудей, низ — півобхват по низу куртки, довжина — по спинці.</p>
                </div>
              )}
            </div>
          )}

          <div className="pdp-buy" ref={buyRef}>
            <button className={`btn btn-pink btn-block${added ? " is-done" : ""}`} onClick={buy}>
              {added ? (
                <>
                  <IconCheck /> Додано в кошик
                </>
              ) : onRequest ? (
                "Додати в кошик"
              ) : (
                <>
                  Додати в кошик — <span className="nc">{formatPrice(p.price)}</span>
                </>
              )}
            </button>
            <button className={`btn btn-line btn-square${wished ? " is-on" : ""}`} aria-label={wished ? "Прибрати з обраного" : "Додати в обране"} aria-pressed={wished} onClick={() => toggleWish(p.slug)}>
              <IconHeart filled={wished} />
            </button>
          </div>
          <a className="pdp-ask" href={site.directUrl} target="_blank" rel="noopener noreferrer">
            <IconDirect /> Питання щодо ціни, розміру чи наявності? Напишіть у Direct — підберемо.
          </a>

          <div className="pdp-perks">
            <span>Нова пошта · Укрпошта</span>
            <span>Україна та Європа</span>
            <span>Подарунок до замовлення</span>
          </div>

          <div className="acc">
            <details open>
              <summary>Опис</summary>
              {details.length > 0 && (
                <ul className="acc-list">
                  {details.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              )}
              <ul className="acc-list">
                <li>Стан: {CONDITION[p.condition].toLowerCase()}</li>
                {p.brand && <li>Бренд: {p.brand}</li>}
              </ul>
              <a className="acc-link" href={postUrl(p.source)} target="_blank" rel="noopener noreferrer">
                <IconInstagram /> Цей пост в Instagram
              </a>
            </details>
            <details>
              <summary>Як замовити</summary>
              <p>
                Додайте модель у кошик і оформіть замовлення — ми напишемо вам, підтвердимо наявність, ціну й розмір та узгодимо оплату. Або просто напишіть нам у Direct.{" "}
                <Link href="/info/how-to-order">Детальніше</Link>
              </p>
            </details>
            <details>
              <summary>Доставка</summary>
              <p>
                Нова пошта та Укрпошта — по всій Україні. Відправляємо також у Європу. До кожного замовлення — маленький подарунок. <Link href="/info/delivery">Детальніше</Link>
              </p>
            </details>
            {p.condition !== "new" && (
              <details>
                <summary>Люкс б/у та сток</summary>
                <p>
                  Брендові речі в хорошому та відмінному стані, кожна — в одному екземплярі. До куртки підберемо штани окремо. <Link href="/info/lux">Детальніше</Link>
                </p>
              </details>
            )}
          </div>
        </div>
      </div>

      <div className={`buybar${showBar ? " is-on" : ""}`} aria-hidden={!showBar}>
        <div className="buybar-info">
          <span>{p.name}</span>
          <span>
            {formatPrice(p.price)} · {size ?? "оберіть розмір"}
          </span>
        </div>
        <button className="btn btn-pink" onClick={buy} tabIndex={showBar ? 0 : -1}>
          {added ? <IconCheck /> : "В кошик"}
        </button>
      </div>

      {zoom !== null && (
        <div className="zoom" role="dialog" aria-modal="true" aria-label="Перегляд фото">
          <button className="zoom-x ico" aria-label="Закрити" onClick={() => setZoom(null)}>
            <IconClose />
          </button>
          <div className="zoom-track" ref={zoomRef}>
            {photos.map((id) => (
              <div key={id} className="zoom-item">
                <Image src={img(id)} alt="" fill sizes="100vw" quality={90} className="zoom-img" />
              </div>
            ))}
          </div>
          <p className="zoom-hint">
            Гортайте <IconArrow />
          </p>
        </div>
      )}
    </div>
  );
}
