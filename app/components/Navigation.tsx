"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Главная" },
  { href: "/about", label: "О приложении" },
  { href: "/products", label: "Товары" },
];

export default function Navigation() {
  const pathname = usePathname();

  return (
    <nav className="site-nav" aria-label="Разделы приложения">
      {links.map(({ href, label }) => {
        const current = pathname === href;
        const inside = href !== "/" && pathname.startsWith(`${href}/`);
        return (
          <Link key={href} href={href} aria-current={current ? "page" : inside ? "location" : undefined}>
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
