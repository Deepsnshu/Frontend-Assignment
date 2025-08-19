"use client";
import { useEffect } from "react";

export default function ProductClient({ product }) {
  useEffect(() => {
    if (product) {
      let viewed = JSON.parse(localStorage.getItem("recentlyViewed")) || [];

      // Agar product already list me hai to remove kardo
      viewed = viewed.filter((p) => p.id !== product.id);

      // Current product ko sabse upar daal do
      viewed.unshift(product);

      // Sirf 3 hi rakho
      if (viewed.length > 3) {
        viewed = viewed.slice(0, 3);
      }

      localStorage.setItem("recentlyViewed", JSON.stringify(viewed));
    }
  }, [product]);

  return (
    <div>
      <h1>{product.name}</h1>
    </div>
  );
}