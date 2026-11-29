import Link from "next/link";
import { Peaks } from "@/components/Brand";

export default function NotFound() {
  return (
    <div className="nf wrap">
      <Peaks className="nf-peaks" />
      <p className="eyebrow">404</p>
      <h1 className="display display-xl">Сторінку не знайдено</h1>
      <p className="muted">Можливо, модель уже розпродана або посилання змінилося.</p>
      <Link href="/catalog" className="btn btn-pink">
        До каталогу
      </Link>
    </div>
  );
}
