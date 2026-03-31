import { useAppSelector, useAppDispatch } from "../store/hooks";
import { addItem, removeItem } from "../features/cartSlice";
import { formatPrice } from "../utils/calculateBill";
import toast from "react-hot-toast";
import { FiPlus, FiMinus } from "react-icons/fi";

export default function BasketPanel() {
  const { items } = useAppSelector((state) => state.cart);
  const dispatch = useAppDispatch();

  return (
    <div className="bg-white shadow-md rounded-2xl p-5 w-full">
      <h2 className="text-base font-semibold mb-4 flex items-center gap-2 text-gray-800">
        🛒 Your Basket
      </h2>

      {items.length === 0 ? (
        <div className="text-center py-10 text-gray-400">
          <p className="text-3xl mb-2">🛍️</p>
          <p className="text-sm">Your basket is empty</p>
        </div>
      ) : (
        <div className="space-y-3">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between bg-gray-50 hover:bg-gray-100 transition p-3 rounded-xl"
            >
           
              <div className="flex-1 min-w-0">
                <p className="font-medium text-gray-800 text-sm truncate">{item.name}</p>
                <p className="text-xs text-gray-500">
                  {formatPrice(item.price)} × {item.quantity}
                </p>
              </div>

          
              <div className="flex items-center gap-1.5 bg-white border border-gray-200 rounded-lg px-2 py-1 shadow-sm mx-3">
                <button
                  onClick={() => { dispatch(removeItem(item.id)); toast.error(`${item.name} removed`); }}
                  className="p-0.5 hover:bg-red-100 rounded transition"
                >
                  <FiMinus size={13} />
                </button>
                <span className="text-sm font-semibold w-5 text-center">{item.quantity}</span>
                <button
                  onClick={() => { dispatch(addItem(item)); toast.success(`${item.name} added`); }}
                  className="p-0.5 hover:bg-green-100 rounded transition"
                >
                  <FiPlus size={13} />
                </button>
              </div>

              <div className="text-sm font-semibold text-gray-800 w-14 text-right">
                {formatPrice(item.price * item.quantity)}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}