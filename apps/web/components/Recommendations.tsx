import ProductCard from "./ProductCard";

async function getRecommendations(productId: string) {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/products/${productId}/recommendations`,
    { cache: "no-store" }
  );
  if (!res.ok) return [];
  return res.json();
}

export default async function Recommendations({ productId }: { productId: string }) {
  const products = await getRecommendations(productId);

  if (products.length === 0) return null;

  return (
    <div className="mt-20 border-t border-gray-100 pt-16">
      <div className="flex justify-between items-end mb-10">
        <div>
          <p className="text-[10px] uppercase tracking-[0.3em] text-tactile-subtext mb-2">Curated Selection</p>
          <h3 className="text-3xl font-serif font-semibold">You May Also Like</h3>
        </div>
        <a href="/shop" className="text-[10px] uppercase tracking-[.2em] border-b border-tactile-text pb-1 hover:text-tactile-subtext transition-colors">
          View Collection
        </a>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-16">
        {products.map((product: any) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
