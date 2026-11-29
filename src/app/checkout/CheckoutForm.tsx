"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { BagTotal } from "@/components/BagDrawer";
import { img } from "@/lib/catalog";
import { formatPrice, plural } from "@/lib/format";
import { site } from "@/lib/site";
import { CONTACT, DELIVERY } from "@/lib/order";
import { useStore, type PlacedOrder } from "@/lib/store";
import { IconCheck, IconCopy, IconDirect } from "@/components/Icons";

export function CheckoutForm() {
  const { bag, total, count, ready, contact, saveContact, clearBag, setLastOrder } = useStore();
  const [f, setF] = useState({ name: "", phone: "+380 ", messenger: "", country: "", city: "", address: "", comment: "", website: "" });
  const [delivery, setDelivery] = useState(DELIVERY[0].id);
  const [via, setVia] = useState(CONTACT[0].id);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState<(PlacedOrder & { text?: string }) | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (contact) setF((v) => ({ ...v, ...contact }));
  }, [contact]);

  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setF((v) => ({ ...v, [k]: e.target.value }));
  const d = DELIVERY.find((x) => x.id === delivery)!;
  const word = (n: number) => plural(n, "річ", "речі", "речей");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSending(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer: { name: f.name, phone: f.phone, messenger: f.messenger, country: d.abroad ? f.country : "", city: f.city, address: f.address, comment: f.comment },
          delivery,
          contact: via,
          website: f.website,
          lines: bag.map((l) => ({ slug: l.slug, size: l.size, qty: l.qty })),
        }),
      });
      const data = (await res.json().catch(() => null)) as { ok?: boolean; id?: string; total?: number; count?: number; error?: string; direct?: boolean; text?: string } | null;
      if (!res.ok || !data?.ok || !data.id) throw new Error(data?.error || "Не вдалося надіслати замовлення. Спробуйте ще раз.");
      const order = { id: data.id, date: new Date().toISOString(), total: data.total ?? total, count: data.count ?? count };
      saveContact({ name: f.name, phone: f.phone, messenger: f.messenger, country: f.country, city: f.city, address: f.address });
      setLastOrder(order);
      clearBag();
      setDone({ ...order, text: data.direct ? data.text : undefined });
      window.scrollTo({ top: 0 });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Помилка мережі");
    } finally {
      setSending(false);
    }
  };

  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  if (done) {
    return (
      <div className="thanks wrap">
        <span className="thanks-ico">
          <IconCheck />
        </span>
        <p className="eyebrow">Замовлення {done.id}</p>
        <h1 className="display display-xl">{done.text ? "Майже готово!" : "Дякуємо!"}</h1>
        {done.text ? (
          <>
            <p className="thanks-text">Скопіюйте замовлення і надішліть нам у Direct — ми підтвердимо наявність, ціну та розмір і узгодимо оплату й доставку.</p>
            <pre className="thanks-order">{done.text}</pre>
            <div className="thanks-ctas">
              <button className="btn btn-line" onClick={() => copy(done.text!)}>
                {copied ? <IconCheck /> : <IconCopy />} {copied ? "Скопійовано" : "Скопіювати"}
              </button>
              <a href={site.directUrl} target="_blank" rel="noopener noreferrer" className="btn btn-pink" onClick={() => copy(done.text!)}>
                <IconDirect /> Надіслати в Direct
              </a>
            </div>
          </>
        ) : (
          <>
            <p className="thanks-text">Ми отримали ваше замовлення. Напишемо вам найближчим часом — підтвердимо наявність, ціну та розмір і узгодимо оплату.</p>
            <div className="thanks-ctas">
              <a href={site.directUrl} target="_blank" rel="noopener noreferrer" className="btn btn-pink">
                <IconDirect /> Написати нам
              </a>
              <Link href="/catalog" className="btn btn-line">
                Продовжити покупки
              </Link>
            </div>
          </>
        )}
        <ol className="thanks-steps">
          <li>
            <span>01</span>
            Підтвердження в повідомленнях
          </li>
          <li>
            <span>02</span>
            Оплата зручним способом
          </li>
          <li>
            <span>03</span>
            Відправка + подарунок 🎁
          </li>
        </ol>
      </div>
    );
  }

  if (ready && bag.length === 0) {
    return (
      <div className="empty wrap">
        <p className="display-s">Кошик порожній</p>
        <p className="muted">Додайте речі, щоб оформити замовлення.</p>
        <Link href="/catalog" className="btn btn-pink">
          До каталогу
        </Link>
      </div>
    );
  }

  return (
    <form className="co wrap" onSubmit={submit}>
      <div className="co-main">
        <header className="co-head">
          <p className="eyebrow">Оформлення</p>
          <h1 className="display display-xl">Замовлення</h1>
        </header>

        <div className="co-note">
          <IconDirect />
          <p>Онлайн-оплати на сайті немає: після оформлення ми напишемо вам, підтвердимо наявність, ціну й розмір та узгодимо оплату і доставку.</p>
        </div>

        <fieldset className="co-block">
          <legend>
            <span>01</span> Контакти
          </legend>
          <label className="field">
            <span>Імʼя та прізвище</span>
            <input required minLength={2} autoComplete="name" value={f.name} onChange={set("name")} placeholder="Олена Коваль" />
          </label>
          <label className="field">
            <span>Телефон</span>
            <input required type="tel" inputMode="tel" autoComplete="tel" pattern="[\d\s\+\(\)\-]{9,20}" value={f.phone} onChange={set("phone")} />
          </label>
          <div className="field">
            <span>Де вам написати</span>
            <div className="seg" role="radiogroup" aria-label="Спосіб звʼязку">
              {CONTACT.map((c) => (
                <button type="button" key={c.id} role="radio" aria-checked={via === c.id} className={via === c.id ? "is-on" : ""} onClick={() => setVia(c.id)}>
                  {c.label}
                </button>
              ))}
            </div>
          </div>
          {via !== "phone" && (
            <label className="field">
              <span>{via === "instagram" ? "Ваш нік в Instagram" : via === "telegram" ? "Нік або номер у Telegram" : "Номер у месенджері (якщо інший)"}</span>
              <input autoComplete="off" value={f.messenger} onChange={set("messenger")} placeholder={via === "instagram" || via === "telegram" ? "@username" : "+380 …"} />
            </label>
          )}
        </fieldset>

        <fieldset className="co-block">
          <legend>
            <span>02</span> Доставка
          </legend>
          <div className="seg seg-2" role="radiogroup" aria-label="Спосіб доставки">
            {DELIVERY.map((x) => (
              <button type="button" key={x.id} role="radio" aria-checked={delivery === x.id} className={delivery === x.id ? "is-on" : ""} onClick={() => setDelivery(x.id)}>
                {x.label}
              </button>
            ))}
          </div>
          <p className="muted small">{d.abroad ? "Вкажіть країну — зорієнтуємо щодо способу й вартості доставки в Європу." : "Доставка за тарифами перевізника. До кожного замовлення — маленький подарунок від нас."}</p>
          {d.abroad && (
            <label className="field">
              <span>Країна</span>
              <input required minLength={2} autoComplete="country-name" value={f.country} onChange={set("country")} placeholder="Польща" />
            </label>
          )}
          <label className="field">
            <span>Місто</span>
            <input required minLength={2} autoComplete="address-level2" value={f.city} onChange={set("city")} placeholder={d.abroad ? "Warszawa" : "Київ"} />
          </label>
          <label className="field">
            <span>{d.hint}</span>
            <input required value={f.address} onChange={set("address")} placeholder={d.place} />
          </label>
          <label className="field">
            <span>Коментар (необовʼязково)</span>
            <textarea rows={3} value={f.comment} onChange={set("comment")} placeholder="Зріст, вага, звичний розмір, побажання щодо кольору…" maxLength={600} />
          </label>
          <label className="hp" aria-hidden>
            Website
            <input tabIndex={-1} autoComplete="off" value={f.website} onChange={set("website")} />
          </label>
        </fieldset>
      </div>

      <aside className="co-side">
        <div className="co-sum">
          <p className="eyebrow">
            Ваше замовлення · {count} {word(count)}
          </p>
          <ul className="co-lines">
            {bag.map((l) => (
              <li key={l.key}>
                <div className="co-img">
                  <Image src={img(l.photo)} alt="" fill sizes="72px" />
                  <i>{l.qty}</i>
                </div>
                <div>
                  <p className="co-name">{l.name}</p>
                  <p className="muted small">Розмір: {l.size}</p>
                </div>
                <span className={l.price === null ? "is-ask" : ""}>{l.price === null ? "за запитом" : formatPrice(l.price * l.qty)}</span>
              </li>
            ))}
          </ul>
          <div className="sum-row">
            <span>Доставка</span>
            <span>за тарифом перевізника</span>
          </div>
          <BagTotal />
          {error && (
            <p className="form-error" role="alert">
              {error}
            </p>
          )}
          <button className="btn btn-pink btn-block" disabled={sending || !ready}>
            {sending ? "Надсилаємо…" : "Підтвердити замовлення"}
          </button>
          <p className="muted small">Натискаючи кнопку, ви погоджуєтесь, що ми звʼяжемося з вами для підтвердження замовлення.</p>
        </div>
      </aside>
    </form>
  );
}
