import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Peaks } from "@/components/Brand";
import { IconArrow, IconDirect } from "@/components/Icons";
import { edImg } from "@/lib/catalog";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Про магазин" };

const MOSAIC = ["Ddb70AdgmUE_0", "DgBP_iIiNCw_0", "Df-1EhXiOkQ_1", "Df32aZhiMCv_0", "Df8VnJaiBpB_1", "DgOPjcsCGwP_0"];

export default function AboutPage() {
  return (
    <div className="about">
      <section className="about-hero">
        <div className="about-hero-media">
          <Image src={edImg("DgDGIx_iP0t_0")} alt="" fill priority sizes="100vw" quality={85} className="about-img" />
        </div>
        <div className="about-hero-copy wrap">
          <Peaks className="about-peaks" />
          <p className="eyebrow">Про магазин · Зима · Гори · Стиль</p>
          <h1 className="about-mast">Всіх сезонів</h1>
          <p className="about-sub">Одяг для активного життя — для всієї сімʼї</p>
        </div>
      </section>

      <section className="wrap about-letter" data-reveal>
        <p className="eyebrow">Давайте знайомитися</p>
        <p className="letter-hi">Друзі, всіх вітаємо!</p>
        <div className="letter-body">
          <p>Ми займаємося лижним одягом — і готуємося до сезону 2026/2027 разом з вами. Дуже великий вибір на будь-який бюджет: костюми, термобілизна, куртки, штани й аксесуари.</p>
          <p>Також підбираємо брендовий б/у одяг — LUX-версії в ідеальному стані. Буде з чого вибрати!</p>
          <p>
            Від щирого серця дякуємо кожному, хто обирає наш магазин, особливо в такі непрості часи. Ми хочемо зігрівати вас не лише теплим одягом, а й щирим ставленням,
            турботою та увагою до кожного. Для нас ви не просто покупці — ви частина нашої великої дружньої родини.
          </p>
          <p>І ми завжди подбаємо, щоб до кожного замовлення додавалася приємна емоція й маленький подарунок від нас 🎁</p>
        </div>
        <p className="letter-sign">
          Обіймаємо кожного — команда Маркету Всіх Сезонів <Peaks className="letter-peaks" />
        </p>
      </section>

      <section className="mosaic wrap" aria-label="Образи сезону">
        {MOSAIC.map((id, i) => (
          <div key={id} className="mosaic-item" data-reveal style={{ "--i": i } as React.CSSProperties}>
            <Image src={edImg(id)} alt="" fill sizes="(max-width: 760px) 50vw, 33vw" className="plx-img" />
          </div>
        ))}
      </section>

      <section className="wrap values">
        {[
          ["150+ моделей", "Жіночі й чоловічі костюми, батали до 8XL, дитячі моделі, люкс-версії брендів і термо-аксесуари — від найменших розмірів до великих."],
          ["Підбір під вас", "Не знаєте, що обрати? Допоможемо підібрати саме вашу модель, ідеальний розмір і зібрати стильний образ."],
          ["Тепло й весело", "Приємні ціни, доступні кожному, і подарунки для наших покупців. У нас буде не тільки тепло, а ще й весело ❄️"],
        ].map(([h, p], i) => (
          <div key={h} className="value" data-reveal>
            <span className="value-n">0{i + 1}</span>
            <p className="value-t">{h}</p>
            <p className="muted">{p}</p>
          </div>
        ))}
      </section>

      <section className="wrap about-cta" data-reveal>
        <h2 className="display">150+ моделей. Твій стиль. Твоя зима. Твій вибір.</h2>
        <div className="info-ctas">
          <Link href="/catalog" className="btn btn-pink">
            До каталогу <IconArrow />
          </Link>
          <a href={site.directUrl} target="_blank" rel="noopener noreferrer" className="btn btn-line">
            <IconDirect /> Direct
          </a>
        </div>
      </section>
    </div>
  );
}
