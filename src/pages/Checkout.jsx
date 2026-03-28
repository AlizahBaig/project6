import React, { useState } from 'react';

function Checkout({ cart, setCurrentPage, setCart }) {
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    phone: '',
  });
  
  const [orderPlaced, setOrderPlaced] = useState(false);

  const totalPrice = cart.reduce((total, item) => total + item.price, 0);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setOrderPlaced(true);
    setCart([]); // Clear the cart
  };

  if (orderPlaced) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <h2 className="text-3xl font-bold text-green-600 mb-4">Order Placed Successfully!</h2>
        <p className="text-gray-600 mb-6">Thank you for your purchase. We will deliver your Eid cards soon.</p>
        <button 
          onClick={() => setCurrentPage('home')}
          className="bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600"
        >
          Back to Home
        </button>
      </div>
    );
  }

  // If cart is empty and user directly navigates here
  if (cart.length === 0) {
    return (
      <div className="flex flex-col items-center py-20">
        <p className="text-gray-500 mb-4">Your cart is empty.</p>
        <button onClick={() => setCurrentPage('products')} className="text-blue-500 underline">
          Go to Products
        </button>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-lg mx-auto bg-white shadow rounded-lg mt-6">
      <h2 className="text-2xl font-bold mb-6 border-b pb-2">Checkout Details</h2>
      
      <div className="mb-6">
        <p className="font-semibold text-gray-700">Order Summary:</p>
        <p>Items: {cart.length}</p>
        <p className="font-bold text-lg text-green-600">Total payable: {totalPrice} PKR</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-gray-700 mb-1">Full Name</label>
          <input 
            type="text" 
            name="name" 
            value={formData.name} 
            onChange={handleChange} 
            required 
            className="w-full border rounded p-2"
            placeholder="John Doe"
          />
        </div>
        <div>
          <label className="block text-gray-700 mb-1">Delivery Address</label>
          <textarea 
            name="address" 
            value={formData.address} 
            onChange={handleChange} 
            required 
            className="w-full border rounded p-2"
            rows="3"
            placeholder="123 Street, City..."
          ></textarea>
        </div>
        <div>
          <label className="block text-gray-700 mb-1">Phone Number</label>
          <input 
            type="tel" 
            name="phone" 
            value={formData.phone} 
            onChange={handleChange} 
            required 
            className="w-full border rounded p-2"
            placeholder="0300-1234567"
          />
        </div>
        <button type="submit" className="w-full py-2 bg-blue-600 text-white font-bold rounded hover:bg-blue-700">
          Confirm & Place Order
        </button>
      </form>
    </div>
  );
}

export default Checkout;
