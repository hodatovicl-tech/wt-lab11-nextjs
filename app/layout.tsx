import type { Metadata } from "next";
import Link from "next/link";
import Navigation from "./components/Navigation";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Web-технологии · Практикум", template: "%s · Практикум" },
  description: "Учебное приложение по Next.js. Страницы, каталог техники и серверный API.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru">
      <body>
        <a className="skip-link" href="#content">К содержанию</a>
        <header className="topbar">
          <div className="container bar-inner">
            <Link href="/" className="brand"><span className="brand-mark" aria-hidden="true">WT</span>Практикум</Link>
            <Navigation />
          </div>
        </header>
        {children}
        <footer className="container footer"><span>WT-11 · Web-технологии</span><span>Next.js / App Router</span></footer>
      </body>
    </html>
  );
}
