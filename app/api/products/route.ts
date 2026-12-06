import { products } from "@/app/lib/products";

export function GET() {
  return Response.json(products);
}
