import Link from "next/link";
import JsonPreview from "./components/JsonPreview";
import { products } from "./lib/products";

export default function Home() {
  return (
    <main id="content" className="container">
      <section className="hero">
        <div>
          <p className="eyebrow"><span className="accent-line" />Практическая работа WT-11</p>
          <h1>Web-технологии</h1>
          <p className="lead">Обзорная работа по Next.js</p>
          <p className="intro">Разработка современных веб-приложений с использованием React и Next.js.</p>
          <div className="actions">
            <Link className="button primary" href="/products">Открыть каталог <span aria-hidden="true">→</span></Link>
            <Link className="text-link" href="/about">О приложении</Link>
          </div>
        </div>
        <JsonPreview product={products[0]} caption="Первый объект в ответе API" />
      </section>
      <section className="route-section" aria-labelledby="routes-title">
        <h2 id="routes-title">Маршруты приложения</h2>
        <div className="route-grid">
          <Link href="/about" className="route-card"><code>/about</code><span>О приложении</span><i aria-hidden="true">→</i></Link>
          <Link href="/products" className="route-card"><code>/products</code><span>Каталог товаров</span><i aria-hidden="true">→</i></Link>
          <a href="/api/products" className="route-card"><code>/api/products</code><span>Данные в JSON</span><i aria-hidden="true">→</i></a>
        </div>
      </section>
    </main>
  );
}
