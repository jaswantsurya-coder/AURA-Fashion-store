import Image from "next/image";
import Link from "next/link";

export default function ProductCard({ product }: { product: any }) {
  const image = product.images?.[0]?.url || "https://via.placeholder.com/400";
  return (
    <Link
      href={`/product/${product.slug}`}
      className="group block transition-all"
    >
      <div className="relative aspect-[4/5] w-full mb-6 bg-tactile-gray overflow-hidden">
        <Image
          src={image}
          alt={product.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-700"
        />
      </div>
      <div className="flex justify-between items-start">
        <div className="max-w-[70%]">
          <h3 className="text-[10px] font-medium tracking-[0.2em] uppercase text-tactile-text mb-1 leading-tight group-hover:underline underline-offset-4 decoration-1">
            {product.title}
          </h3>
          <p className="text-[9px] text-tactile-subtext uppercase tracking-widest leading-none">
            {product.category?.name || "Artifact"}
          </p>
        </div>
        <p className="font-serif text-sm text-tactile-text">
          ${product.price.toLocaleString(undefined, { minimumFractionDigits: 2 })}
        </p>
      </div>
    </Link>
  );
}
