
interface CartItem {
  id: number;
  name: string;
  price: number; 
  quantity: number;
}

interface OfferSaving {
  name: string;
  saving: number; 
}

interface BillResult {
  subtotal: number;    
  offers: OfferSaving[];
  totalSavings: number; 
  total: number;        
}

export function calculateBill(items: CartItem[]): BillResult {
 
  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

  const offers: OfferSaving[] = [];

  const get = (name: string) => items.find((i) => i.name === name);

  const cheese = get("Cheese");
  if (cheese && cheese.quantity >= 2) {
    const freeCheeses = Math.floor(cheese.quantity / 2);
    const saving = freeCheeses * cheese.price;
    offers.push({ name: `Cheese BOGOF (×${freeCheeses} free)`, saving });
  }


  const soup = get("Soup");
  const bread = get("Bread");
  if (soup && bread) {
    const discountedBreads = Math.min(soup.quantity, bread.quantity);
    const saving = Math.round((bread.price / 2) * discountedBreads);
    if (saving > 0) {
      offers.push({ name: `Half-price Bread with Soup (×${discountedBreads})`, saving });
    }
  }


  const butter = get("Butter");
  if (butter) {
    const saving = Math.round((butter.price * butter.quantity) / 3);
    offers.push({ name: `1/3 off Butter (×${butter.quantity})`, saving });
  }

  const totalSavings = offers.reduce((s, o) => s + o.saving, 0);
  const total = subtotal - totalSavings;

  return { subtotal, offers, totalSavings, total };
}


export function formatPrice(pence: number): string {
  if (pence >= 100) {
    return `£${(pence / 100).toFixed(2)}`;
  }
  return `${pence}p`;
}