import Link from "next/link";

export default function NotFound() {
  return (
    <main id="content" className="container inner-page">
      <p className="eyebrow"><span className="accent-line" />Ошибка 404</p>
      <h1>Страница не найдена</h1>
      <p className="intro">Проверьте адрес или вернитесь к списку товаров.</p>
      <Link className="button primary" href="/products">Открыть каталог <span aria-hidden="true">→</span></Link>
    </main>
  );
}
