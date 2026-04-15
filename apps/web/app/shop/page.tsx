import ProductCard from "../../components/ProductCard";

async function getProducts(searchParams: {
  q?: string;
  category?: string;
  minPrice?: string;
  maxPrice?: string;
}) {
  const base = process.env.NEXT_PUBLIC_API_URL;
  const url = new URL(`${base}/products`);

  Object.entries(searchParams).forEach(([key, value]) => {
    if (value) url.searchParams.set(key, value);
  });

  const res = await fetch(url.toString(), { cache: "no-store" });
  return res.json();
}

export default async function ShopPage({
  searchParams
}: {
  searchParams: {
    q?: string;
    category?: string;
    minPrice?: string;
    maxPrice?: string;
  };
}) {
  const products = await getProducts(searchParams);

  return (
    <div className="bg-tactile-cream min-h-screen">
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="flex flex-col md:flex-row gap-16">
          {/* Sidebar Filters */}
          <aside className="w-full md:w-64 flex-shrink-0">
            <div className="sticky top-32">
              <div className="mb-12">
                <h3 className="text-[11px] font-bold tracking-[0.2em] uppercase mb-6 border-b border-gray-200 pb-2">Category</h3>
                <ul className="flex flex-col gap-3 text-[11px] tracking-wide uppercase text-tactile-subtext">
                  <li><button className="hover:text-tactile-text transition-colors flex justify-between w-full">Ready-to-Wear <span>24</span></button></li>
                  <li><button className="hover:text-tactile-text transition-colors flex justify-between w-full font-medium text-tactile-text">Objects <span>12</span></button></li>
                  <li><button className="hover:text-tactile-text transition-colors flex justify-between w-full">Artifacts <span>8</span></button></li>
                  <li><button className="hover:text-tactile-text transition-colors flex justify-between w-full">Footwear <span>16</span></button></li>
                </ul>
              </div>

              <div className="mb-12">
                <h3 className="text-[11px] font-bold tracking-[0.2em] uppercase mb-6 border-b border-gray-200 pb-2">Price Range</h3>
                <div className="px-2">
                  <div className="h-0.5 bg-gray-200 relative mb-4">
                    <div className="absolute left-[20%] right-[40%] h-full bg-tactile-text"></div>
                    <div className="absolute left-[20%] top-1/2 -translate-y-1/2 w-2 h-2 rounded-full border border-tactile-text bg-white"></div>
                    <div className="absolute right-[40%] top-1/2 -translate-y-1/2 w-2 h-2 rounded-full border border-tactile-text bg-white"></div>
                  </div>
                  <div className="flex justify-between text-[10px] text-tactile-subtext uppercase tracking-widest font-mono">
                    <span>$250</span>
                    <span>$2,500+</span>
                  </div>
                </div>
              </div>

              <div className="mb-12">
                <h3 className="text-[11px] font-bold tracking-[0.2em] uppercase mb-6 border-b border-gray-200 pb-2">Size</h3>
                <div className="grid grid-cols-4 gap-2">
                  {['XS', 'S', 'M', 'L', 'XL'].map(s => (
                    <button key={s} className={`h-12 border border-gray-100 flex items-center justify-center text-[10px] tracking-widest transition-all ${s === 'S' ? 'bg-tactile-green text-white border-tactile-green' : 'hover:border-tactile-text'}`}>
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-tactile-gray p-6">
                <h4 className="text-[10px] font-bold tracking-[0.1em] uppercase mb-4">Sustainable Curations</h4>
                <p className="text-[10px] leading-relaxed text-tactile-subtext mb-4">Discover pieces crafted from eco-certified linen and recycled silk threads.</p>
                <button className="text-[9px] font-bold tracking-[0.2em] uppercase border-b border-tactile-text pb-1">Explore Materials</button>
              </div>
            </div>
          </aside>

          {/* Product Grid */}
          <main className="flex-grow">
            <div className="flex justify-between items-end mb-12">
              <div>
                <h1 className="text-5xl font-serif font-bold tracking-tight mb-2">The Archive</h1>
                <p className="text-[10px] uppercase tracking-[0.3em] text-tactile-subtext">Curation of {products.length} pieces</p>
              </div>
              <div className="flex items-center gap-6 text-[10px] uppercase tracking-widest font-medium text-tactile-subtext">
                <div className="flex items-center gap-2 cursor-pointer hover:text-tactile-text">
                  Sort By: <span className="text-tactile-text">Featured</span>
                  <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </div>
                <div className="flex items-center gap-2 border-l border-gray-200 pl-6 text-tactile-text">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect width="7" height="7" x="3" y="3"/><rect width="7" height="7" x="14" y="3"/><rect width="7" height="7" x="14" y="14"/><rect width="7" height="7" x="3" y="14"/></svg>
                  <svg className="text-tactile-subtext opacity-50" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><line x1="21" x2="3" y1="6" y2="6"/><line x1="21" x2="3" y1="12" y2="12"/><line x1="21" x2="3" y1="18" y2="18"/></svg>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
              {products.map((product: any) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            {/* Pagination */}
            <div className="mt-20 pt-10 border-t border-gray-100 flex justify-center items-center gap-8 text-[10px] font-bold tracking-[0.3em] uppercase text-tactile-subtext">
              <button className="opacity-30 cursor-not-allowed">Previous</button>
              <div className="flex gap-4">
                <span className="text-tactile-text underline underline-offset-8 decoration-2">01</span>
                <span className="hover:text-tactile-text cursor-pointer">02</span>
                <span className="hover:text-tactile-text cursor-pointer">03</span>
              </div>
              <button className="hover:text-tactile-text">Next</button>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
