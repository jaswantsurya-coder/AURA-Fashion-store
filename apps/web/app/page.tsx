import Link from "next/link";
import { getProducts } from "../lib/api";
import ProductCard from "../components/ProductCard";

export default async function HomePage() {
  const products = await getProducts();

  return (
    <div className="bg-tactile-cream min-h-screen">
      {/* Hero Section */}
      <section className="relative max-w-7xl mx-auto px-6 py-20 md:py-32 flex flex-col md:flex-row items-center gap-12">
        <div className="md:w-1/2 z-10">
          <p className="text-[10px] uppercase tracking-[0.3em] text-tactile-subtext mb-4">Current Curation</p>
          <h1 className="text-6xl md:text-8xl font-serif font-bold text-tactile-green leading-[0.9] tracking-tighter mb-8">
            SCULPTED<br />FOR SPACE
          </h1>
          <p className="max-w-md text-sm text-tactile-subtext leading-relaxed mb-10">
            A curation of objects that bridge the void between architectural form and tactile necessity.
          </p>
          <Link href="/shop" className="inline-block bg-tactile-green text-white px-8 py-4 text-[10px] uppercase tracking-[0.2em] hover:bg-opacity-90 transition-all">
            Explore the Archive
          </Link>
        </div>
        
        <div className="md:w-1/2 relative">
          <div className="aspect-[4/5] bg-tactile-gray overflow-hidden">
            <img 
              src="/images/obsidian-vessel.png" 
              alt="The Obsidian Vessel" 
              className="w-full h-full object-cover"
            />
          </div>
          {/* Decorative offset element */}
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-white/40 backdrop-blur-md hidden md:block" />
        </div>
      </section>

      {/* Product Grid Section */}
      <section className="max-w-7xl mx-auto px-6 py-24 border-t border-gray-100">
        <div className="flex justify-between items-end mb-12">
          <div>
            <p className="text-[10px] uppercase tracking-[0.3em] text-tactile-subtext mb-2">The Tactile Series 01</p>
            <h2 className="text-3xl font-serif font-semibold">Featured Artifacts</h2>
          </div>
          <Link href="/shop" className="text-[10px] uppercase tracking-[.2em] border-b border-tactile-text pb-1 hover:text-tactile-subtext transition-colors">
            View All Series
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-16">
          {products.map((product: any) => (
            <div key={product.id} className="group cursor-pointer">
              <Link href={`/product/${product.slug}`}>
                <div className="aspect-square bg-tactile-gray overflow-hidden mb-6 relative">
                  <img 
                    src={product.images[0]?.url} 
                    alt={product.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute bottom-4 right-4 bg-white/80 p-3 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                  </div>
                </div>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-sm font-medium uppercase tracking-wider mb-1 group-hover:underline underline-offset-4">{product.title}</h3>
                    <p className="text-[10px] text-tactile-subtext uppercase tracking-widest">{product.category.name}</p>
                  </div>
                  <span className="text-sm font-serif">${product.price.toLocaleString()}</span>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter / CTA Section */}
      <section className="bg-tactile-green text-white py-24 mt-20">
        <div className="max-w-3xl mx-auto text-center px-6">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6 tracking-tight">JOIN THE INNER CIRCLE.</h2>
          <p className="text-sm text-white/70 mb-10 tracking-wide uppercase text-[10px] tracking-[0.2em]">
            Subscribe to receive early access to seasonal curations and invitations to our physical showroom showcases.
          </p>
          <div className="flex flex-col md:flex-row gap-4">
            <input 
              type="email" 
              placeholder="Email address" 
              className="flex-grow bg-white/10 border border-white/20 px-6 py-4 text-sm focus:outline-none focus:bg-white/20 transition-all placeholder:text-white/40"
            />
            <button className="bg-[#B6F5D0] text-tactile-green px-10 py-4 text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-white transition-all">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
