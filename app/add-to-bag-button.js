"use client";

import { useState } from "react";
import { Check, ShoppingBag } from "lucide-react";
import { useCart } from "./cart-provider";

export default function AddToBagButton({ product, className = "" }) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  return (
    <button
      type="button"
      onClick={() => {
        addToCart(product);
        setAdded(true);
      }}
      className={`inline-flex items-center justify-center gap-2 ${className}`}
    >
      {added ? <Check aria-hidden="true" size={16} /> : <ShoppingBag aria-hidden="true" size={16} />}
      <span>{added ? "Added to bag" : "Add to bag"}</span>
    </button>
  );
}