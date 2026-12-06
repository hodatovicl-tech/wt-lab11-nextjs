import type { Product } from "./products";

export async function getProducts(): Promise<Product[]> {
  const origin = process.env.APP_ORIGIN || `http://127.0.0.1:${process.env.PORT || 3000}`;
  const response = await fetch(new URL("/api/products", origin), {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Не удалось загрузить каталог (HTTP ${response.status}).`);
  }

  return response.json();
}
