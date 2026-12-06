import Link from "next/link";
import { notFound } from "next/navigation";
import { cache } from "react";
import JsonPreview from "../../components/JsonPreview";
import { getProducts } from "../../lib/get-products";

export const dynamic = "force-dynamic";

type ProductPageProps = { params: Promise<{ id: string }> };

const findProduct = cache(async (id: string) => {
  const products = await getProducts();
  return products.find((item) => String(item.id) === id);
});

export async function generateMetadata({ params }: ProductPageProps) {
  const product = await findProduct((await params).id);
  return { title: product?.name ?? "Страница не найдена" };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const product = await findProduct((await params).id);
  if (!product) notFound();

  return (
    <main id="content" className="container inner-page">
      <p className="crumb"><Link href="/">Главная</Link><span>/</span><Link href="/products">Товары</Link><span>/</span>{product.name}</p>
      <div className="detail-grid">
        <div>
          <p className="eyebrow"><span className="accent-line" />Товар № {product.id}</p>
          <h1>{product.name}</h1>
          <p className="detail-price"><span>Цена</span>{product.price.toLocaleString("ru-BY")} <small>BYN</small></p>
          <Link className="text-link" href="/products">← Все товары</Link>
        </div>
        <JsonPreview product={product} caption="Данные выбранного товара" />
      </div>
    </main>
  );
}
