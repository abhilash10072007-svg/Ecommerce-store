import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import axios from 'axios';
import toast from 'react-hot-toast';

const CheckoutPage = () => {
  const { cartItems, getCartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [shippingAddress, setShippingAddress] = useState({
    street: '', city: '', state: '', zipCode: '', country: ''
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const orderData = {
        items: cartItems.map(item => ({
          product: item.product._id,
          quantity: item.quantity
        })),
        shippingAddress
      };
      await axios.post('http://localhost:5000/api/orders', orderData);
      toast.success('Order placed successfully!');
      clearCart();
      navigate('/orders');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to place order');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Checkout</h1>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <form onSubmit={handleSubmit} className="space-y-4">
          <h2 className="text-xl font-semibold">Shipping Address</h2>
          <input type="text" placeholder="Street Address" required className="w-full border p-2 rounded"
            value={shippingAddress.street} onChange={(e) => setShippingAddress({...shippingAddress, street: e.target.value})} />
          <input type="text" placeholder="City" required className="w-full border p-2 rounded"
            value={shippingAddress.city} onChange={(e) => setShippingAddress({...shippingAddress, city: e.target.value})} />
          <input type="text" placeholder="State" required className="w-full border p-2 rounded"
            value={shippingAddress.state} onChange={(e) => setShippingAddress({...shippingAddress, state: e.target.value})} />
          <input type="text" placeholder="ZIP Code" required className="w-full border p-2 rounded"
            value={shippingAddress.zipCode} onChange={(e) => setShippingAddress({...shippingAddress, zipCode: e.target.value})} />
          <input type="text" placeholder="Country" required className="w-full border p-2 rounded"
            value={shippingAddress.country} onChange={(e) => setShippingAddress({...shippingAddress, country: e.target.value})} />
          <button type="submit" disabled={loading} className="w-full bg-green-600 text-white py-3 rounded hover:bg-green-700">
            {loading ? 'Placing Order...' : `Place Order ($${getCartTotal().toFixed(2)})`}
          </button>
        </form>
        <div className="bg-gray-50 p-6 rounded-lg h-fit">
          <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
          {cartItems.map(item => (
            <div key={item.product._id} className="flex justify-between mb-2">
              <span>{item.product.name} x{item.quantity}</span>
              <span>${(item.product.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
          <div className="border-t pt-2 mt-2 font-bold flex justify-between">
            <span>Total:</span>
            <span>${getCartTotal().toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
