import Link from "next/link";
import type { Product } from "@/app/lib/products";

export default function ProductCard({ id, name, price }: Product) {
  return (
    <article className="product-card">
      <span className="product-id mono">ID {id}</span>
      <div className="product-name">
        <h2><Link href={`/products/${id}`}>{name}</Link></h2>
        <code>/products/{id}</code>
      </div>
      <p className="price">{price.toLocaleString("ru-BY")} <span>BYN</span></p>
      <Link className="product-open" href={`/products/${id}`} aria-label={`Подробнее о товаре «${name}»`}>
        <span aria-hidden="true">→</span>
      </Link>
    </article>
  );
}
