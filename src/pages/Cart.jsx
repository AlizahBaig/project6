import React from 'react';

function Cart({ cart, removeFromCart, setCurrentPage }) {
  const totalPrice = cart.reduce((total, item) => total + item.price, 0);

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold mb-6">Your Cart ({cart.length} items)</h2>
      
      {cart.length === 0 ? (
        <div className="text-center text-gray-500 py-10">
          <p>Your cart is empty.</p>
          <button 
            onClick={() => setCurrentPage('products')}
            className="mt-4 text-blue-500 hover:underline"
          >
            Go back to shop
          </button>
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow border p-4">
          {cart.map((item, index) => (
            <div key={index} className="flex justify-between items-center border-b py-3 last:border-0">
              <div className="flex items-center space-x-4">
                <img src={item.image} alt={item.name} className="h-12 w-12 object-cover rounded" />
                <span className="font-semibold">{item.name}</span>
              </div>
              <div className="flex items-center space-x-4">
                <span>{item.price} PKR</span>
                <button 
                  onClick={() => removeFromCart(index)}
                  className="text-red-500 hover:text-red-700 text-sm font-bold"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
          
          <div className="mt-6 pt-4 border-t flex justify-between items-center">
            <span className="text-lg font-bold">Total:</span>
            <span className="text-xl font-bold text-green-600">{totalPrice} PKR</span>
          </div>
          
          <button 
            onClick={() => setCurrentPage('checkout')}
            className="w-full mt-6 bg-green-500 text-white font-bold py-3 rounded hover:bg-green-600 transition"
          >
            Proceed to Checkout
          </button>
        </div>
      )}
    </div>
  );
}

export default Cart;
