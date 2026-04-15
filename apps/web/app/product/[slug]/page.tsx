import Image from "next/image";
import { getProduct } from "../../../lib/api";
import AddToCartButton from "../../../components/AddToCartButton";
import AddToWishlistButton from "../../../components/AddToWishlistButton";
import ProductViewTracker from "../../../components/ProductViewTracker";
import ReviewForm from "../../../components/ReviewForm";
import ReviewList from "../../../components/ReviewList";
import Recommendations from "../../../components/Recommendations";

export default async function ProductPage({
  params
}: {
  params: { slug: string };
}) {
  const product = await getProduct(params.slug);

  if (!product) {
    return (
      <div className="bg-tactile-cream min-h-screen flex items-center justify-center px-6">
        <div className="text-center">
          <h1 className="text-4xl font-serif mb-4">Product Not Found</h1>
          <p className="text-tactile-subtext mb-8 uppercase tracking-widest text-xs">The artifact you seek does not exist.</p>
          <a href="/shop" className="text-[10px] font-bold tracking-[0.2em] uppercase border-b border-tactile-text pb-1">Return to Archive</a>
        </div>
      </div>
    );
  }

  const images = product.images?.length > 0 
    ? product.images.map((img: any) => img.url)
    : ["https://via.placeholder.com/800x1000"];

  return (
    <div className="bg-tactile-cream min-h-screen pb-20">
      <ProductViewTracker
        productId={product.id}
        slug={product.slug}
        title={product.title}
      />

      {/* Breadcrumbs */}
      <nav className="max-w-7xl mx-auto px-6 py-8 text-[9px] uppercase tracking-[0.3em] text-tactile-subtext flex gap-3">
        <a href="/shop" className="hover:text-tactile-text transition-colors">Collections</a>
        <span>/</span>
        <a href={`/shop?category=${product.category?.slug}`} className="hover:text-tactile-text transition-colors">{product.category?.name}</a>
        <span>/</span>
        <span className="text-tactile-text">{product.title}</span>
      </nav>

      <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row gap-16 relative">
        {/* Left: Staggered Images */}
        <div className="lg:w-3/5 space-y-12">
          {images.map((url: string, index: number) => (
            <div 
              key={index} 
              className={`relative bg-tactile-gray overflow-hidden transform transition-all duration-1000 ${
                index % 2 === 0 ? "aspect-[4/5] w-full" : "aspect-square w-4/5 mx-auto"
              }`}
            >
              <img 
                src={url} 
                alt={`${product.title} - view ${index + 1}`} 
                className="w-full h-full object-cover"
              />
            </div>
          ))}
          
          {/* Detailed Review Section in Left Col */}
          <div className="pt-20 border-t border-gray-100">
             <ReviewList productId={product.id} />
          </div>
        </div>

        {/* Right: Sticky Summary */}
        <aside className="lg:w-2/5">
          <div className="lg:sticky lg:top-32 space-y-12">
            <div>
              <p className="text-[10px] font-bold tracking-[0.3em] uppercase text-tactile-green mb-4">New Arrival</p>
              <h1 className="text-5xl font-serif font-bold tracking-tight mb-4 leading-tight">{product.title}</h1>
              <p className="text-2xl font-serif text-tactile-text">${product.price.toLocaleString(undefined, { minimumFractionDigits: 2 })}</p>
            </div>

            <div className="prose prose-sm prose-tactile max-w-none">
              <p className="text-sm leading-relaxed text-tactile-subtext italic">
                A masterclass in modern craft. This piece features a sharp, architectural silhouette crafted with sustainable expertise.
              </p>
              <p className="text-sm leading-relaxed text-tactile-text mt-4">
                {product.description}
              </p>
            </div>

            <div className="space-y-4">
               <AddToCartButton productId={product.id} />
               <AddToWishlistButton productId={product.id} />
            </div>

            {/* Accordions */}
            <div className="border-t border-gray-100">
              <details className="group border-b border-gray-100">
                <summary className="flex justify-between items-center py-6 cursor-pointer list-none">
                  <span className="text-[10px] font-bold tracking-[0.2em] uppercase">Product Details</span>
                  <span className="transform group-open:rotate-180 transition-transform">
                    <svg width="12" height="8" viewBox="0 0 12 8" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1 1L6 6L11 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
                  </span>
                </summary>
                <div className="pb-8 text-[11px] leading-relaxed text-tactile-subtext space-y-2 uppercase tracking-wider">
                  <p>• 100% Sustainable Sourced Materials</p>
                  <p>• Hand-finished architectural form</p>
                  <p>• Sculptural depth and texture</p>
                  <p>• Dry clean or gentle brush only</p>
                  <p>• Made in Limited Series</p>
                </div>
              </details>

              <details className="group border-b border-gray-100">
                <summary className="flex justify-between items-center py-6 cursor-pointer list-none">
                  <span className="text-[10px] font-bold tracking-[0.2em] uppercase">Shipping & Returns</span>
                  <span className="transform group-open:rotate-180 transition-transform">
                    <svg width="12" height="8" viewBox="0 0 12 8" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1 1L6 6L11 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
                  </span>
                </summary>
                <div className="pb-8 text-[11px] leading-relaxed text-tactile-subtext uppercase tracking-wider">
                  <p>Complimentary worldwide shipping on orders over $500. Returns accepted within 14 days of receipt for store credit or exchange.</p>
                </div>
              </details>
            </div>
            
            <div className="pt-10">
               <ReviewForm productId={product.id} />
            </div>
          </div>
        </aside>
      </div>

      {/* Recommendations */}
      <div className="max-w-7xl mx-auto px-6 pt-32">
        <Recommendations productId={product.id} />
      </div>
    </div>
  );
}
