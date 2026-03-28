import React from 'react';

function ProductCard({ product, addToCart }) {
  return (
    <div className="bg-white p-4 rounded-lg shadow border flex flex-col items-center">
      <img 
        src={product.image} 
        alt={product.name} 
        className="h-48 w-auto object-cover rounded mb-4"
      />
      <h3 className="font-semibold text-lg">{product.name}</h3>
      <p className="text-gray-500 mb-4">{product.price} PKR</p>
      <button 
        onClick={() => addToCart(product)}
        className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition"
      >
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;
