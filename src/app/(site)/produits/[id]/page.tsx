import { notFound } from "next/navigation";
import { api } from "@/lib/api";
import { formatPrice } from "@/lib/format";
import { AddToCartForm } from "@/components/AddToCartForm";

export default async function ProductDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const id = Number(params.id);
  if (Number.isNaN(id)) notFound();

  let product;
  try {
    product = await api.getProduct(id);
  } catch {
    notFound();
  }

  if (!product) notFound();

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
      <div className="grid sm:grid-cols-2 gap-10">
        <div className="aspect-square bg-white border border-indigo-950/10 rounded-lg flex items-center justify-center overflow-hidden">
          {product.imageUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={product.imageUrl}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          ) : (
            <span className="font-display text-6xl text-indigo-950/20">
              {product.name.charAt(0)}
            </span>
          )}
        </div>

        <div className="flex flex-col gap-4">
          {product.categoryName && (
            <p className="text-xs uppercase tracking-wide text-indigo-950/50">
              {product.categoryName}
            </p>
          )}
          <h1 className="font-display text-3xl">{product.name}</h1>
          <p className="text-2xl font-semibold text-ochre-600">
            {formatPrice(product.price)}
          </p>
          {product.description && (
            <p className="text-indigo-950/70 leading-relaxed">{product.description}</p>
          )}

          <div className="mt-4 pt-4 border-t border-indigo-950/10">
            <AddToCartForm product={product} />
          </div>
        </div>
      </div>
    </div>
  );
}
