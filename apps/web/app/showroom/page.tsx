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
    <div className="max-w-7xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold mb-6">3D Showroom</h1>
      <ShowroomHotspots products={products} />
      <p className="mt-4 text-gray-600">
        Click a product in the 3D scene to open its product page.
      </p>
    </div>
  );
}
