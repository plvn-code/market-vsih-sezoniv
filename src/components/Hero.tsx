"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { edImg } from "@/lib/catalog";

/** Three looks from the November studio shoot. Desktop: a triptych per slide; phones: the first frame. */
const SLIDES = [
  { frames: ["DgDBPc7iBCB_1", "Df9O63uCFEK_0", "Df8Ud0AiOVg_0"], label: "Жіночі костюми", href: "/catalog?c=suits-w" },
  { frames: ["DgD4cXriPXk_0", "DgBULeTCFCV_2", "DgOPjcsCGwP_0"], label: "Чоловічі костюми", href: "/catalog?c=suits-m" },
  { frames: ["DgDGIx_iP0t_0", "Df-t-IIEd4J_1", "Df8VnJaiBpB_1"], label: "Новинки 2026/27", href: "/catalog?c=new" },
] as const;
const MS = 6500;
const WORDS = ["Всіх", "сезонів"];

export function Hero() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setTimeout(() => setI((v) => (v + 1) % SLIDES.length), MS);
    return () => window.clearTimeout(t);
  }, [i, paused]);

  let d = 0;
  return (
    <section className="hero" aria-label="Маркет Всіх Сезонів — лижний одяг" onPointerEnter={() => setPaused(true)} onPointerLeave={() => setPaused(false)}>
      <div className="hero-stage">
        {SLIDES.map((s, k) => (
          <div key={k} className={`hero-slide${k === i ? " is-on" : ""}`} aria-hidden={k !== i}>
            {s.frames.map((f, n) => (
              <div key={f} className="hero-frame" style={{ "--n": n } as React.CSSProperties}>
                <Image src={edImg(f)} alt={n === 0 ? s.label : ""} fill priority={k === 0 && n === 0} loading={k === 0 && n > 0 ? "eager" : undefined} sizes={n === 0 ? "(max-width: 760px) 100vw, 34vw" : "34vw"} quality={85} className="hero-img" />
              </div>
            ))}
          </div>
        ))}
        <div className="hero-shade" />
      </div>

      <div className="hero-copy">
        <p className="hero-kicker">
          <span>Market</span>
          <i />
          <span>Одяг для активного життя</span>
          <i />
          <span>Сезон 2026/27</span>
        </p>
        <h1 className="hero-mast" aria-label="Маркет Всіх Сезонів">
          {WORDS.map((w) => (
            <span key={w} className="hero-word" aria-hidden>
              {w.split("").map((ch, n) => (
                <span key={n} style={{ "--d": `${(d++) * 55}ms` } as React.CSSProperties}>
                  {ch}
                </span>
              ))}
            </span>
          ))}
        </h1>
        <div className="hero-bar">
          <Link href={SLIDES[i].href} className="hero-label">
            <span className="hero-count">
              {String(i + 1).padStart(2, "0")} — {String(SLIDES.length).padStart(2, "0")}
            </span>
            <span key={i} className="hero-label-t">
              {SLIDES[i].label}
            </span>
          </Link>
          <div className="hero-ctas">
            <Link href="/catalog?c=suits-w" className="btn btn-pink">
              Жінкам
            </Link>
            <Link href="/catalog?c=suits-m" className="btn btn-line">
              Чоловікам
            </Link>
          </div>
          <div className="hero-dots" role="tablist" aria-label="Слайди">
            {SLIDES.map((s, k) => (
              <button key={k} role="tab" aria-selected={k === i} aria-label={s.label} className={k === i ? "is-on" : ""} onClick={() => setI(k)} style={{ "--ms": `${MS}ms` } as React.CSSProperties}>
                <i key={k === i ? `on-${i}` : "off"} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
