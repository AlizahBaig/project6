import React from 'react';

function Home({ setCurrentPage }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <h2 className="text-4xl font-bold mb-4">Welcome to Alinea</h2>
      <p className="text-gray-600 max-w-md mx-auto mb-8">
        Celebrate this Eid with our beautiful collection of greeting cards. 
        Share the joy with your loved ones!
      </p>
      
      <div className="mb-8">
        <img src="/card1.jpg.jpeg" alt="Featured Eid Card" className="rounded-lg shadow-md max-w-sm h-64 object-cover" />
      </div>

      <button 
        onClick={() => setCurrentPage('products')}
        className="bg-blue-600 text-white px-6 py-3 rounded-lg text-lg font-semibold hover:bg-blue-700 transition"
      >
        Shop Now
      </button>
    </div>
  );
}

export default Home;
