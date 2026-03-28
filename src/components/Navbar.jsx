import React from 'react';

function Navbar({ currentPage, setCurrentPage, cartCount }) {
  return (
    <nav className="bg-white shadow p-4 flex justify-between items-center">
      <h1 className="text-xl font-bold text-blue-600">Alinea</h1>
      <div className="space-x-4">
        <button 
          onClick={() => setCurrentPage('home')}
          className={`px-3 py-1 rounded ${currentPage === 'home' ? 'bg-blue-100 text-blue-700' : 'text-gray-600 hover:bg-gray-100'}`}
        >
          Home
        </button>
        <button 
          onClick={() => setCurrentPage('products')}
          className={`px-3 py-1 rounded ${currentPage === 'products' ? 'bg-blue-100 text-blue-700' : 'text-gray-600 hover:bg-gray-100'}`}
        >
          Products
        </button>
        <button 
          onClick={() => setCurrentPage('cart')}
          className={`px-3 py-1 rounded ${currentPage === 'cart' ? 'bg-blue-100 text-blue-700' : 'text-gray-600 hover:bg-gray-100'}`}
        >
          Cart ({cartCount})
        </button>
      </div>
    </nav>
  );
}

export default Navbar;


