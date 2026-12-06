import { Fragment } from "react";
import type { Product } from "@/app/lib/products";

type JsonPreviewProps = { product: Product; caption: string };

export default function JsonPreview({ product, caption }: JsonPreviewProps) {
  const fields = Object.entries(product);

  return (
    <figure className="json-panel">
      <figcaption className="json-heading">
        <span className="method">GET</span>
        <a href="/api/products">/api/products</a>
      </figcaption>
      <pre aria-label={caption}>
        <code>
          {"{\n"}
          {fields.map(([key, value], index) => (
            <Fragment key={key}>
              {"  "}<span className="json-key">{JSON.stringify(key)}</span>{": "}
              <span className={typeof value === "number" ? "json-number" : "json-string"}>
                {JSON.stringify(value)}
              </span>
              {index < fields.length - 1 ? ",\n" : "\n"}
            </Fragment>
          ))}
          {"}"}
        </code>
      </pre>
      <div className="json-caption"><span>{caption}</span><span className="mono">JSON</span></div>
    </figure>
  );
}
