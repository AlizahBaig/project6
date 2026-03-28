import React from 'react';
import ProductCard from '../components/ProductCard';

const productsList = [
  { id: 1, name: 'Flork Eid Card', price: 300, image: '/card1.jpg.jpeg' },
  { id: 2, name: 'Urdu Eid Mubarak Card', price: 300, image: '/card2.jpg.jpeg' },
  { id: 3, name: 'Henna Hands Card', price: 300, image: '/card3.jpg.jpeg' },
  { id: 4, name: 'Pink Mosque Eid Card', price: 300, image: '/card4.jpeg' },
  { id: 5, name: 'Floral Eid Card', price: 300, image: '/card5.jpg.jpeg' },
  { id: 6, name: 'Classic Eid Card', price: 300, image: '/card6.jpeg' },
  { id: 7, name: 'Modern Eid Card', price: 300, image: '/card7.jpeg' },
  { id: 8, name: 'Simple Eid Card', price: 300, image: '/card8.jpeg' },
];

function Products({ addToCart }) {
  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6 text-center">Our Eid Cards</h2>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
        {productsList.map(product => (
          <ProductCard key={product.id} product={product} addToCart={addToCart} />
        ))}
      </div>
    </div>
  );
}

export default Products;
