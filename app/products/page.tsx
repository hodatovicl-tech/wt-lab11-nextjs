import type { Metadata } from "next";
import Link from "next/link";
import ProductCard from "../components/ProductCard";
import { getProducts } from "../lib/get-products";

export const metadata: Metadata = { title: "Товары" };
export const dynamic = "force-dynamic";

export default async function Products() {
  const products = await getProducts();

  return (
    <main id="content" className="container inner-page">
      <p className="crumb"><Link href="/">Главная</Link><span>/</span>Каталог</p>
      <div className="page-heading">
        <div><h1>Товары</h1><p className="intro">Каталог учебного интернет-магазина. Цены указаны в белорусских рублях.</p></div>
        <a className="button secondary" href="/api/products">Открыть JSON <span aria-hidden="true">↗</span></a>
      </div>
      <section className="catalog" aria-label="Список товаров">
        <div className="catalog-head" aria-hidden="true"><span>ID</span><span>Товар</span><span>Цена</span><span /></div>
        {products.map((product) => <ProductCard key={product.id} {...product} />)}
      </section>
    </main>
  );
}
