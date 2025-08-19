"use client";
import { useState, useContext } from "react";
import { CartContext } from "../../../context/CartContext";

export default function ProductDetailsWrapper({ product }) {
  const { addToCart } = useContext(CartContext);
  const [selectedColor, setSelectedColor] = useState(null);
  const [selectedSize, setSelectedSize] = useState(null);

  const availableSizes =
    product.variants.find((v) => v.color === selectedColor)?.sizes || [];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">{product.name}</h1>
      <p className="text-gray-600">{product.description}</p>
      <p className="text-2xl font-semibold text-blue-600">${product.price}</p>

      {/* Color Selection */}
      <div>
        <h2 className="font-semibold mb-2">Color:</h2>
        <div className="flex gap-3">
          {product.variants.map((variant) => (
            <button
              key={variant.color}
              onClick={() => {
                setSelectedColor(variant.color);
                setSelectedSize(null);
              }}
              className={`w-8 h-8 rounded-full border-2 ${
                selectedColor === variant.color
                  ? "border-black"
                  : "border-gray-300"
              }`}
              style={{ backgroundColor: variant.color.toLowerCase() }}
            />
          ))}
        </div>
      </div>

      {/* Size Selection */}
      {selectedColor && (
        <div>
          <h2 className="font-semibold mb-2">Size: Select a size</h2>
          <div className="flex gap-3">
            {availableSizes.map((size) => (
              <button
                key={size}
                onClick={() => setSelectedSize(size)}
                className={`px-4 py-2 rounded-lg border ${
                  selectedSize === size
                    ? "bg-blue-600 text-white border-blue-600"
                    : "bg-white text-gray-800 border-gray-300"
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Add to Cart */}
      <button
        onClick={() => addToCart(product, selectedColor, selectedSize)}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg mt-6"
      >
        Add to Cart
      </button>
    </div>
  );
}