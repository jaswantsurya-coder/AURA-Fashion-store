import CartClient from "../../components/CartClient";

export default function CartPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold mb-6">Cart</h1>
      <CartClient />
    </div>
  );
}
