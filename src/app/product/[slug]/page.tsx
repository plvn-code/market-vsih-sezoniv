import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductView } from "./ProductView";
import { Rail } from "@/components/Rail";
import { PRODUCTS, categoryName, getProduct, img, related, toCard } from "@/lib/catalog";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const p = getProduct((await params).slug);
  if (!p) return {};
  return {
    title: p.name,
    description: [p.lead, ...p.details].filter(Boolean).join(" ").slice(0, 300),
    openGraph: { title: `${p.name} — Маркет Всіх Сезонів`, images: [img(p.photos[0])] },
  };
}

export default async function ProductPage({ params }: { params: Params }) {
  const p = getProduct((await params).slug);
  if (!p) notFound();
  const rel = related(p).map(toCard);

  return (
    <>
      <ProductView key={p.slug} product={p} category={categoryName(p.category)} />
      <section className="sec" aria-labelledby="rel-h">
        <div className="wrap sec-head">
          <div>
            <p className="eyebrow">Доповніть образ</p>
            <h2 id="rel-h" className="display">
              Вам також сподобається
            </h2>
          </div>
        </div>
        <Rail cards={rel} label="Схожі товари" />
      </section>
    </>
  );
}
