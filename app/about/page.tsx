import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "О приложении" };

export default function About() {
  return (
    <main id="content" className="container inner-page">
      <p className="crumb"><Link href="/">Главная</Link><span>/</span>О приложении</p>
      <h1>О приложении</h1>
      <p className="intro">Это учебное приложение по дисциплине «Web-технологии». Оно разработано с использованием Next.js и показывает, как страница каталога получает данные с сервера.</p>
      <div className="about-grid">
        <section className="stack-sheet"><h2>Стек проекта</h2>
          <dl className="facts"><div><dt>Фреймворк</dt><dd>Next.js</dd></div><div><dt>Интерфейс</dt><dd>React</dd></div><div><dt>Язык</dt><dd>TypeScript</dd></div><div><dt>Маршрутизация</dt><dd>App Router</dd></div></dl>
        </section>
        <section className="flow-sheet"><h2>Как загружается каталог</h2>
          <ol className="flow"><li>Браузер запрашивает страницу <Link href="/products">/products</Link>.</li><li>Серверный компонент через <code>fetch()</code> вызывает <a href="/api/products">/api/products</a>.</li><li>Обработчик возвращает JSON. Компонент формирует HTML с карточками товаров.</li></ol>
        </section>
      </div>
    </main>
  );
}
