import { Toaster } from "react-hot-toast";
import ProductCard, { PRODUCTS } from "./components/ProductList";
import type { Product } from "./components/ProductList";
import BasketPanel from "./components/BasketPanel";
import PriceDetails from "./components/PriceDetails";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <Toaster position="top-right" />

      {/* Page title */}
      <h1 className="text-2xl font-bold text-gray-800 mb-6 text-center">
        🛒 Supermarket Checkout
      </h1>

      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">

       
        <div className="lg:col-span-2 space-y-4">
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-widest">
            Products
          </h2>
          <div className="flex flex-wrap gap-4">
            {PRODUCTS.map((product: Product) => (
              <ProductCard key={product.id} item={product} />
            ))}
          </div>

       
          <div className="mt-6 bg-white border border-dashed border-emerald-200 rounded-2xl p-4 space-y-1.5">
            <p className="text-xs font-bold text-emerald-700 uppercase tracking-widest mb-2">
              🏷️ Special Offers
            </p>
            {[
              "Buy a Cheese, get a second Cheese free!",
              "Buy a Soup, get a half-price Bread!",
              "Always get a third off Butter!",
            ].map((offer) => (
              <p key={offer} className="text-sm text-emerald-800 flex items-start gap-2">
                <span className="mt-0.5">✓</span> {offer}
              </p>
            ))}
          </div>
        </div>

   
        <div className="space-y-4">
          <BasketPanel />
          <PriceDetails />
        </div>

      </div>
    </div>
  );
}