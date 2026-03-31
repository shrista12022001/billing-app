import { useAppSelector } from "../store/hooks";
import { calculateBill, formatPrice } from "../utils/calculateBill";

export default function PriceDetails() {
  const { items } = useAppSelector((state) => state.cart);
  const bill = calculateBill(items);

  return (
    <div className="bg-white border border-gray-100 shadow-lg rounded-2xl p-6 w-full">

      {/* Header */}
      <h2 className="text-base font-bold mb-5 text-center text-gray-800 tracking-wide uppercase">
        🧾 Bill Summary
      </h2>

      <div className="flex justify-between items-center text-sm text-gray-700 mb-4 pb-3 border-b border-dashed border-gray-200">
        <span className="font-medium">Subtotal (before offers)</span>
        <span className="font-semibold text-gray-900">{formatPrice(bill.subtotal)}</span>
      </div>

      {bill.offers.length > 0 && (
        <div className="mb-4">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-2">
            Special Offers Applied
          </p>
          <div className="space-y-2">
            {bill.offers.map((o, i) => (
              <div
                key={i}
                className="flex justify-between items-center text-sm bg-emerald-50 border border-emerald-100 text-emerald-700 px-3 py-2 rounded-lg"
              >
                <span>{o.name}</span>
                <span className="font-semibold whitespace-nowrap ml-2">
                  − {formatPrice(o.saving)}
                </span>
              </div>
            ))}
          </div>

          <div className="flex justify-between items-center text-sm text-emerald-600 font-semibold mt-2 px-1">
            <span>Total savings</span>
            <span>− {formatPrice(bill.totalSavings)}</span>
          </div>
        </div>
      )}

      <div className="border-t border-gray-200 my-4" />

     
      <div className="flex justify-between items-center text-lg font-bold text-gray-900">
        <span>Total to Pay</span>
        <span className="text-green-700">{formatPrice(bill.total)}</span>
      </div>

      {items.length === 0 && (
        <p className="text-xs text-center text-gray-400 mt-4">
          Add items to see your bill
        </p>
      )}
    </div>
  );
}