import toast from "react-hot-toast";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { addItem, removeItem } from "../features/cartSlice";
import { formatPrice } from "../utils/calculateBill";

import { FiPlus, FiMinus } from "react-icons/fi";
import { GiBread, GiMilkCarton, GiCheeseWedge, GiHotMeal } from "react-icons/gi";
import { PiButterflyBold } from "react-icons/pi";


export interface Product {
  id: number;
  name: string;
  price: number;
}

export const PRODUCTS: Product[] = [
  { id: 1, name: "Bread",  price: 110 },
  { id: 2, name: "Milk",   price: 50  },
  { id: 3, name: "Cheese", price: 90  },
  { id: 4, name: "Soup",   price: 60  },
  { id: 5, name: "Butter", price: 120 },
];

const ITEM_STYLES: Record<
  string,
  { icon: React.ReactNode; bg: string; accent: string; badge: string }
> = {
  Bread: {
    icon: <GiBread />,
    bg: "from-amber-50 to-yellow-100",
    accent: "text-amber-700",
    badge: "bg-amber-500",
  },
  Milk: {
    icon: <GiMilkCarton />,
    bg: "from-sky-50 to-blue-100",
    accent: "text-sky-700",
    badge: "bg-sky-500",
  },
  Cheese: {
    icon: <GiCheeseWedge />,
    bg: "from-yellow-50 to-orange-100",
    accent: "text-orange-700",
    badge: "bg-orange-500",
  },
  Soup: {
    icon: <GiHotMeal />,
    bg: "from-red-50 to-rose-100",
    accent: "text-red-700",
    badge: "bg-red-500",
  },
  Butter: {
    icon: <PiButterflyBold />,
    bg: "from-lime-50 to-green-100",
    accent: "text-green-700",
    badge: "bg-green-500",
  },
};

export default function ProductCard({ item }: { item: Product }) {
  const dispatch = useAppDispatch();
  const cartItems = useAppSelector((state) => state.cart.items);

  if (!item) return null;

  const existing = cartItems.find((i) => i.id === item.id);
  const quantity = existing ? existing.quantity : 0;
  const style = ITEM_STYLES[item.name] ?? {
    icon: <GiBread />,
    bg: "from-gray-50 to-gray-100",
    accent: "text-gray-700",
    badge: "bg-gray-500",
  };

  return (
    <div className="relative group bg-white border border-gray-100 shadow-md rounded-2xl p-4 w-full max-w-[155px] hover:shadow-xl hover:-translate-y-1 transition-all duration-200">

      {quantity > 0 && (
        <span
          className={`absolute -top-2 -right-2 ${style.badge} text-white text-[11px] font-bold w-6 h-6 flex items-center justify-center rounded-full shadow`}
        >
          {quantity}
        </span>
      )}

      <div className="flex justify-center mb-3">
        <div
          className={`bg-gradient-to-br ${style.bg} p-3 rounded-full text-3xl ${style.accent} group-hover:scale-110 transition`}
        >
          {style.icon}
        </div>
      </div>

      <h2 className="text-sm font-semibold text-center text-gray-800 mb-0.5">
        {item.name}
      </h2>

      <p className="text-xs font-medium text-gray-500 text-center mb-3">
        {formatPrice(item.price)}
      </p>

      <div className="flex justify-center items-center gap-2">
        <button
          onClick={() => { dispatch(removeItem(item.id)); toast.error(`${item.name} removed`); }}
          disabled={quantity === 0}
          className="w-8 h-8 flex items-center justify-center rounded-full bg-red-50 text-red-500 hover:bg-red-100 disabled:opacity-30 transition active:scale-90"
        >
          <FiMinus size={13} />
        </button>

        <span className="w-5 text-center text-sm font-bold text-gray-700">{quantity}</span>

        <button
          onClick={() => { dispatch(addItem({ ...item, quantity: 1 })); toast.success(`${item.name} added`); }}
          className="w-8 h-8 flex items-center justify-center rounded-full bg-green-50 text-green-600 hover:bg-green-100 transition active:scale-90"
        >
          <FiPlus size={13} />
        </button>
      </div>
    </div>
  );
}