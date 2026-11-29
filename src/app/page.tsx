import Image from "next/image";
import Link from "next/link";
import { Hero } from "@/components/Hero";
import { Rail } from "@/components/Rail";
import { ProductCard } from "@/components/ProductCard";
import { Marquee } from "@/components/Marquee";
import { Peaks } from "@/components/Brand";
import { IconArrow, IconBox, IconDirect, IconGift, IconInstagram, IconRuler, IconSnow } from "@/components/Icons";
import { CATEGORIES, PRODUCTS, edImg, getProduct, hits, img, inCategory, kitImg, newIn, toCard } from "@/lib/catalog";
import { formatPrice } from "@/lib/format";
import { site } from "@/lib/site";
import { REVIEWS } from "@/lib/reviews";

const KITS = [
  { code: "Dfg-To0Idsd", t: "Бірюза + фуксія" },
  { code: "Dfg_eK9I2KW", t: "Лайм + білий" },
  { code: "Dffv0Xxow77", t: "Блакитний + фіолет" },
  { code: "Dffw41Mocp8", t: "Графіт + неон" },
  { code: "DffwZwcIpG9", t: "Мʼята" },
  { code: "DexFosJoUz1", t: "Молочний + чорний" },
  { code: "Dfg9AABIWqG", t: "Total black" },
  { code: "DexZKw1o9R4", t: "Гірський принт" },
];
const COUPLE = ["couple-black-ivory", "couple-black-white", "unisex-jacket-milk", "akasaka-lime-beige"];
const LUX_BRANDS = ["Helly Hansen", "Icepeak", "Columbia", "Brunotti", "Tenson", "Quiksilver", "Mountain Warehouse", "CMP", "Celsius", "Push Ball"];
const IG = ["Df9O63uCFEK_2", "DgBP_iIiNCw_0", "Df-1EhXiOkQ_1", "Df32aZhiMCv_0", "DgDGIx_iP0t_9", "Df8Ud0AiOVg_7"];

export default function Home() {
  const fresh = newIn().map(toCard);
  const best = hits().map(toCard);
  const lux = PRODUCTS.filter((p) => inCategory(p, "lux")).map(toCard);
  const plus = PRODUCTS.filter((p) => inCategory(p, "plus")).map(toCard);
  const tiles = CATEGORIES.filter((c) => c.id !== "sport");

  return (
    <>
      <Hero />

      <Marquee className="mq-line" items={["Мембрана 20 000 мм", "Утеплювач Thinsulate", "Розміри S — 8XL", "Нове та люкс б/у", "Нова пошта · Укрпошта", "Відправка в Європу", "Подарунок до замовлення"]} />

      {/* ── categories ── */}
      <section className="sec cats-sec" aria-labelledby="cat-h">
        <div className="wrap sec-head" data-reveal>
          <div>
            <p className="eyebrow">01 — Категорії</p>
            <h2 id="cat-h" className="display">
              Гардероб для гір і міста
            </h2>
          </div>
          <Link href="/catalog" className="link-arrow">
            Весь каталог <IconArrow />
          </Link>
        </div>
        <div className="cats wrap">
          {tiles.map((c, i) => (
            <Link key={c.id} href={`/catalog?c=${c.id}`} className="cat" data-reveal style={{ "--i": i % 3 } as React.CSSProperties}>
              <Image src={img(c.cover)} alt={c.name} fill sizes="(max-width: 760px) 50vw, 33vw" className="cat-img" />
              <span className="cat-name">
                <span>
                  {c.name}
                  <small>{c.note}</small>
                </span>
                <IconArrow />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* ── new in: big shot + 2×2 ── */}
      <section className="sec" aria-labelledby="new-h">
        <div className="wrap sec-head" data-reveal>
          <div>
            <p className="eyebrow">02 — Щойно в магазині</p>
            <h2 id="new-h" className="display">
              Новинки сезону 2026/27
            </h2>
          </div>
          <Link href="/catalog?c=new" className="link-arrow">
            Усі новинки <IconArrow />
          </Link>
        </div>
        <div className="edit wrap">
          <Link href="/product/women-suit-three-colours" className="edit-main" data-reveal>
            <div className="edit-media">
              <Image src={edImg("Df9O63uCFEK_2")} alt="Жіночий костюм льодово-блакитного кольору" fill sizes="(max-width: 960px) 100vw, 50vw" quality={85} className="plx-img" />
            </div>
            <span className="edit-cap">
              <span>Чорний · льодово-блакитний · сливовий</span>
              <span>Є всі розміри</span>
            </span>
          </Link>
          <div className="edit-grid">
            {fresh.filter((c) => c.slug !== "women-suit-three-colours").slice(0, 4).map((c) => (
              <ProductCard key={c.slug} card={c} sizes="(max-width: 960px) 50vw, 24vw" />
            ))}
          </div>
        </div>
      </section>

      {/* ── manifesto ── */}
      <section className="mani" aria-labelledby="mani-h">
        <div className="wrap mani-in">
          <div className="mani-copy" data-reveal>
            <Peaks className="mani-peaks" />
            <p className="eyebrow">03 — Маркет Всіх Сезонів</p>
            <h2 id="mani-h" className="display display-xl">
              Одягаємо вас
              <br />
              із душею
            </h2>
            <p className="mani-text">
              Ми хочемо зігрівати вас не лише теплим одягом, а й щирим ставленням, турботою та увагою до кожного. Підберемо модель, розмір і зберемо повний образ —
              а до кожного замовлення додамо маленький подарунок від нас.
            </p>
            <dl className="facts">
              <div>
                <dt>150+</dt>
                <dd>моделей лижних костюмів</dd>
              </div>
              <div>
                <dt>S—8XL</dt>
                <dd>від найменших до великих</dd>
              </div>
              <div>
                <dt>20 000</dt>
                <dd>мм — мембрана нових костюмів</dd>
              </div>
              <div>
                <dt>{site.followers}</dt>
                <dd>підписників в Instagram</dd>
              </div>
            </dl>
            <Link href="/about" className="link-arrow">
              Про магазин <IconArrow />
            </Link>
          </div>
          <div className="mani-media" data-reveal>
            <div className="mani-shot is-a">
              <Image src={edImg("Dda9SU0iEvn_0")} alt="Костюми AUDSA на тлі фірмового банера магазину" fill sizes="(max-width: 960px) 60vw, 26vw" className="plx-img" />
            </div>
            <div className="mani-shot is-b">
              <Image src={edImg("DdZqrk-CCx2_0")} alt="Гірськолижні костюми AUDSA" fill sizes="(max-width: 960px) 50vw, 20vw" />
            </div>
          </div>
        </div>
      </section>

      {/* ── hits ── */}
      <section className="sec" aria-labelledby="best-h">
        <div className="wrap sec-head" data-reveal>
          <div>
            <p className="eyebrow">04 — Вибір покупців</p>
            <h2 id="best-h" className="display">
              Хіти сезону
            </h2>
          </div>
          <Link href="/catalog?c=hits" className="link-arrow">
            Дивитись усі <IconArrow />
          </Link>
        </div>
        <Rail cards={best} label="Хіти сезону" />
      </section>

      {/* ── couples editorial ── */}
      <section className="story" aria-labelledby="story-h">
        <div className="story-media" data-reveal>
          <Image src={edImg("DgDGIx_iP0t_0")} alt="Парні лижні костюми: чоловічий чорний і жіночий айворі" fill sizes="(max-width: 960px) 100vw, 55vw" quality={85} className="plx-img" />
        </div>
        <div className="story-copy" data-reveal>
          <p className="eyebrow">05 — Для двох</p>
          <h2 id="story-h" className="display display-xl">
            Один стиль —
            <br />
            два образи
          </h2>
          <p className="story-text">Чоловічий чорний і жіночий айворі разом виглядають вау — а можна обрати кожен окремо. Допоможемо підібрати розміри для обох.</p>
          <ul className="story-list">
            {COUPLE.map((slug) => {
              const p = getProduct(slug)!;
              return (
                <li key={slug}>
                  <Link href={`/product/${p.slug}`}>
                    <span>{p.name}</span>
                    <span>{formatPrice(p.price)}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="story-inset">
            <Image src={edImg("DgDGIx_iP0t_9")} alt="" fill sizes="220px" />
          </div>
          <Link href="/catalog?c=unisex" className="btn btn-pink">
            Унісекс і парні
          </Link>
        </div>
      </section>

      {/* ── full kit flat lays ── */}
      <section className="sec kits-sec" aria-labelledby="kit-h">
        <div className="wrap sec-head" data-reveal>
          <div>
            <p className="eyebrow">06 — Повний комплект</p>
            <h2 id="kit-h" className="display">
              Збери образ з голови до ніг
            </h2>
          </div>
          <p className="kits-note muted">Куртка, штани на підтяжках, балаклава, окуляри, рукавиці й шапка. Аксесуари можна придбати окремо.</p>
        </div>
        <div className="kits wrap">
          {KITS.map((k, i) => (
            <Link key={k.code} href="/catalog?c=acc" className="kit" data-reveal style={{ "--i": i % 4 } as React.CSSProperties}>
              <Image src={kitImg(k.code)} alt={`Комплект: ${k.t.toLowerCase()}`} fill sizes="(max-width: 760px) 50vw, 25vw" />
              <span className="kit-t">{k.t}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* ── lux used & stock ── */}
      <section className="lux" aria-labelledby="lux-h">
        <div className="wrap sec-head" data-reveal>
          <div>
            <p className="eyebrow">07 — LUX-версії</p>
            <h2 id="lux-h" className="display">
              Люкс б/у та сток — від 1 999 ₴
            </h2>
          </div>
          <Link href="/info/lux" className="link-arrow">
            Що це означає <IconArrow />
          </Link>
        </div>
        <div className="wrap" data-reveal>
          <p className="lux-text muted">Брендові костюми й куртки у хорошому та відмінному стані — кожна річ в одному екземплярі, з реальними замірами в описі. До куртки підберемо штани окремо.</p>
        </div>
        <Marquee className="mq-brands" items={LUX_BRANDS} />
        <Rail cards={lux} label="Люкс б/у та сток" />
      </section>

      {/* ── plus sizes ── */}
      <section className="plus wrap" aria-labelledby="plus-h">
        <div className="plus-media" data-reveal>
          <Image src={img("Ddvz_RxAjYy_0")} alt="Жіночий лижний костюм батал SNOW" fill sizes="(max-width: 960px) 100vw, 40vw" className="plx-img" />
        </div>
        <div className="plus-copy" data-reveal>
          <p className="eyebrow">08 — Батали</p>
          <h2 id="plus-h" className="display display-xl">
            Великі розміри
            <br />
            до 8XL
          </h2>
          <p className="muted">Жіночі й чоловічі батальні моделі SNOW та SNOW AKASAKA: мембрана 20 000 мм, захист від вітру й вологи. Стиль знайдеться для кожного.</p>
          <div className="plus-sizes" aria-label="Розміри батальних моделей">
            {["2XL", "3XL", "4XL", "5XL", "6XL", "7XL", "8XL"].map((s) => (
              <Link key={s} href={`/catalog?c=plus&size=${s}`}>
                {s}
              </Link>
            ))}
          </div>
          <div className="plus-grid">
            {plus.slice(0, 2).map((c) => (
              <ProductCard key={c.slug} card={c} sizes="(max-width: 960px) 50vw, 20vw" />
            ))}
          </div>
          <Link href="/catalog?c=plus" className="link-arrow">
            Усі батали <IconArrow />
          </Link>
        </div>
      </section>

      {/* ── reviews ── */}
      <section className="reviews" aria-labelledby="rev-h">
        <div className="wrap sec-head" data-reveal>
          <div>
            <p className="eyebrow">09 — Відгуки 2026/27</p>
            <h2 id="rev-h" className="display">
              Нам пишуть покупці
            </h2>
          </div>
          <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer" className="link-arrow">
            Ще більше в Instagram <IconArrow />
          </a>
        </div>
        <div className="rev-track" aria-label="Відгуки покупців">
          <div className="rev-belt">
            {[...REVIEWS, ...REVIEWS].map((r, i) => (
              <figure key={i} className="rev" aria-hidden={i >= REVIEWS.length}>
                <span className="rev-q">“</span>
                <blockquote>{r.text}</blockquote>
                <figcaption>
                  <b>{r.who}</b>
                  <span>{r.what}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ── service ── */}
      <section className="service wrap" aria-labelledby="svc-h">
        <h2 id="svc-h" className="sr-only">
          Доставка та сервіс
        </h2>
        <Link href="/info/delivery" className="svc" data-reveal>
          <IconBox />
          <p className="svc-t">Нова пошта · Укрпошта</p>
          <p className="muted">Відправляємо по всій Україні — у відділення, поштомат або курʼєром.</p>
        </Link>
        <Link href="/info/delivery" className="svc" data-reveal>
          <IconSnow />
          <p className="svc-t">Україна та Європа</p>
          <p className="muted">Відправка в Європу — вкажіть країну, зорієнтуємо щодо доставки.</p>
        </Link>
        <Link href="/info/sizes" className="svc" data-reveal>
          <IconRuler />
          <p className="svc-t">Підбір розміру</p>
          <p className="muted">Напишіть зріст і параметри — підберемо куртку, штани й зберемо комплект.</p>
        </Link>
        <Link href="/about" className="svc" data-reveal>
          <IconGift />
          <p className="svc-t">Подарунок</p>
          <p className="muted">До кожного замовлення — приємна емоція й маленький подарунок від нас.</p>
        </Link>
      </section>

      {/* ── instagram ── */}
      <section className="insta" aria-labelledby="ig-h">
        <div className="wrap sec-head" data-reveal>
          <div>
            <p className="eyebrow">
              <IconInstagram /> @{site.instagram}
            </p>
            <h2 id="ig-h" className="display">
              Новинки щодня — в Instagram
            </h2>
          </div>
          <a href={site.directUrl} target="_blank" rel="noopener noreferrer" className="btn btn-pink">
            <IconDirect /> Написати в Direct
          </a>
        </div>
        <div className="insta-grid wrap">
          {IG.map((id, i) => (
            <a key={id} href={site.instagramUrl} target="_blank" rel="noopener noreferrer" className="insta-item" data-reveal style={{ "--i": i } as React.CSSProperties} aria-label="Відкрити Instagram">
              <Image src={edImg(id)} alt="" fill sizes="(max-width: 760px) 50vw, 17vw" />
              <IconInstagram />
            </a>
          ))}
        </div>
      </section>
    </>
  );
}
