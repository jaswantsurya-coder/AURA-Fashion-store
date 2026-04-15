import ShowroomHotspots from "../../components/ShowroomHotspots";

async function getShowroomProducts() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/showroom`, {
    cache: "no-store"
  });
  return res.json();
}

export default async function ShowroomPage() {
  const products = await getShowroomProducts();

  return (
    <div className="bg-tactile-cream min-h-screen">
      <div className="max-w-7xl mx-auto px-6 pt-20">
        <div className="mb-12">
          <p className="text-[10px] uppercase tracking-[0.3em] text-tactile-subtext mb-2">Immersive Experience</p>
          <h1 className="text-6xl font-serif font-bold tracking-tight mb-2">The Selection</h1>
          <p className="text-[10px] uppercase tracking-[0.3em] text-tactile-subtext">Click any artifact to explore its digital provenance.</p>
        </div>
        
        <div className="relative rounded-sm overflow-hidden shadow-2xl border border-gray-100">
           <ShowroomHotspots products={products} />
        </div>

        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-12 pb-20 border-t border-gray-100 pt-16">
           <div className="space-y-4">
              <h3 className="text-[11px] font-bold uppercase tracking-widest">Digital Precision</h3>
              <p className="text-[10px] leading-relaxed text-tactile-subtext uppercase tracking-wider">High-fidelity geometric twins of our physical artifacts, captured to preserve every structural detail.</p>
           </div>
           <div className="space-y-4">
              <h3 className="text-[11px] font-bold uppercase tracking-widest">Curated Space</h3>
              <p className="text-[10px] leading-relaxed text-tactile-subtext uppercase tracking-wider">A digital archive designed to showcase the interplay between light, form, and architectural shadow.</p>
           </div>
           <div className="space-y-4">
              <h3 className="text-[11px] font-bold uppercase tracking-widest">Provenance</h3>
              <p className="text-[10px] leading-relaxed text-tactile-subtext uppercase tracking-wider">Each interactive piece is linked directly to its physical counterpart, ensuring a seamless archival journey.</p>
           </div>
        </div>
      </div>
    </div>
  );
}
