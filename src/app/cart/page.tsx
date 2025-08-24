/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @next/next/no-img-element */
"use client";
import React, { useState } from "react";
import {  products } from "@/api/mocke-data";

export default function CartPage({ cart, updateCart, onBackToStore }:any) {
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [deliveryInstructions, setDeliveryInstructions] = useState("");
  const [deliveryFee, setDeliveryFee] = useState(2.99);
  const [estimatedTime, setEstimatedTime] = useState("25-35 min");
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [orderPlaced, setOrderPlaced] = useState(false);

  // Calculate cart items and total
  const cartItems = Object.entries(cart)
    .map(([productId, quantity]) => {
      const product = products.find(p => p.id === parseInt(productId));
      return product ? { ...product, quantity } : null;
    })
    .filter(item => item !== null);

  const subtotal = cartItems.reduce((total:any, item:any) => total + (item.price * item.quantity), 0);
  const tax = subtotal * 0.08; // Example tax calculation
  const total = subtotal + tax + deliveryFee;

  // Handle address selection (would integrate with Google Maps API)
  const handleAddressSelect = () => {
    // This would integrate with Google Maps Places Autocomplete API
    alert("Google Maps address selector would open here");
    // For demo purposes, set a sample address
    setDeliveryAddress("123 Main St, City, State 12345");
    
    // This would call Google Distance Matrix API to calculate delivery fee/time
    setDeliveryFee(3.49);
    setEstimatedTime("20-30 min");
  };

  // Handle checkout process
  const handleCheckout = () => {
    setIsCheckingOut(true);
    // In a real app, this would process payment and create an order
    setTimeout(() => {
      setOrderPlaced(true);
    }, 2000);
  };

  // Update item quantity
  const updateQuantity = (productId:any, newQuantity:any) => {
    if (newQuantity < 1) {
      // Remove item if quantity is 0
      const newCart = { ...cart };
      delete newCart[productId];
      updateCart(newCart);
    } else {
      updateCart({ ...cart, [productId]: newQuantity });
    }
  };

  if (orderPlaced) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="bg-white p-8 rounded-2xl shadow-lg max-w-md w-full mx-4">
          <div className="text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Order Confirmed!</h2>
            <p className="text-gray-600 mb-6">Your order has been placed successfully.</p>
            <p className="text-gray-800 font-medium mb-2">Estimated delivery: {estimatedTime}</p>
            <button 
              onClick={onBackToStore}
              className="bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 transition-colors w-full"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm py-4 px-4 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <button 
            onClick={onBackToStore}
            className="flex items-center text-gray-700"
          >
            <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path>
            </svg>
            Back to Store
          </button>
          <h1 className="text-xl font-bold text-gray-900">Your Cart</h1>
          <div className="w-24"></div> {/* For spacing balance */}
        </div>
      </header>

      <div className="max-w-4xl mx-auto p-4 pb-24">
        {cartItems.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-sm p-8 text-center">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path>
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Your cart is empty</h2>
            <p className="text-gray-600 mb-6">Add some items from the store to get started</p>
            <button 
              onClick={onBackToStore}
              className="bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 transition-colors"
            >
              Browse Products
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Cart Items */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
                <div className="p-4 border-b">
                  <h2 className="font-semibold text-gray-800">Order Items</h2>
                </div>
                <div className="divide-y">
                  {cartItems.map((item:any) => (
                    <div key={item.id} className="p-4 flex">
                      <img 
                        src={item.image} 
                        alt={item.name} 
                        className="w-16 h-16 object-cover rounded-lg"
                      />
                      <div className="ml-4 flex-1">
                        <h3 className="font-medium text-gray-900">{item.name}</h3>
                        <p className="text-gray-600 text-sm">{item.category}</p>
                        <p className="text-blue-600 font-semibold">${item.price.toFixed(2)}</p>
                      </div>
                      <div className="flex items-center">
                        <button 
                          onClick={() => updateQuantity(item.id, (item.quantity as any )- 1)}
                          className="w-8 h-8 flex items-center justify-center bg-gray-100 rounded-l-md"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 12H4"></path>
                          </svg>
                        </button>
                        <span className="w-10 h-8 flex items-center justify-center bg-gray-50">
                          {item.quantity}
                        </span>
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-8 h-8 flex items-center justify-center bg-gray-100 rounded-r-md"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
                          </svg>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Delivery Address Section */}
              <div className="bg-white rounded-2xl shadow-sm mt-6 overflow-hidden">
                <div className="p-4 border-b">
                  <h2 className="font-semibold text-gray-800">Delivery Address</h2>
                </div>
                <div className="p-4">
                  {deliveryAddress ? (
                    <div>
                      <p className="text-gray-800 font-medium">{deliveryAddress}</p>
                      <button 
                        onClick={handleAddressSelect}
                        className="text-blue-600 text-sm font-medium mt-2"
                      >
                        Change address
                      </button>
                    </div>
                  ) : (
                    <button 
                      onClick={handleAddressSelect}
                      className="w-full py-3 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-blue-500 hover:text-blue-600 transition-colors"
                    >
                      + Select delivery address
                    </button>
                  )}
                  
                  <div className="mt-4">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Delivery instructions (optional)</label>
                    <input
                      type="text"
                      placeholder="e.g., Leave at door, call on arrival, etc."
                      value={deliveryInstructions}
                      onChange={(e) => setDeliveryInstructions(e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl shadow-sm sticky top-20">
                <div className="p-4 border-b">
                  <h2 className="font-semibold text-gray-800">Order Summary</h2>
                </div>
                <div className="p-4">
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Subtotal</span>
                      <span className="text-gray-900">${subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Delivery fee</span>
                      <span className="text-gray-900">${deliveryFee.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Tax</span>
                      <span className="text-gray-900">${tax.toFixed(2)}</span>
                    </div>
                    <div className="border-t pt-3 mt-3">
                      <div className="flex justify-between font-semibold text-lg">
                        <span>Total</span>
                        <span>${total.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6">
                    <h3 className="font-medium text-gray-800 mb-2">Payment method</h3>
                    <div className="space-y-2">
                      <div 
                        className={`flex items-center p-3 border rounded-lg cursor-pointer ${paymentMethod === 'card' ? 'border-blue-500 bg-blue-50' : 'border-gray-300'}`}
                        onClick={() => setPaymentMethod('card')}
                      >
                        <div className={`w-5 h-5 rounded-full border flex items-center justify-center mr-3 ${paymentMethod === 'card' ? 'border-blue-500 bg-blue-500' : 'border-gray-400'}`}>
                          {paymentMethod === 'card' && (
                            <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                            </svg>
                          )}
                        </div>
                        <span>Credit/Debit Card</span>
                      </div>
                      <div 
                        className={`flex items-center p-3 border rounded-lg cursor-pointer ${paymentMethod === 'cash' ? 'border-blue-500 bg-blue-50' : 'border-gray-300'}`}
                        onClick={() => setPaymentMethod('cash')}
                      >
                        <div className={`w-5 h-5 rounded-full border flex items-center justify-center mr-3 ${paymentMethod === 'cash' ? 'border-blue-500 bg-blue-500' : 'border-gray-400'}`}>
                          {paymentMethod === 'cash' && (
                            <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                            </svg>
                          )}
                        </div>
                        <span>Cash on Delivery</span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={handleCheckout}
                    disabled={!deliveryAddress || isCheckingOut}
                    className={`w-full mt-6 py-3 rounded-xl font-semibold transition-colors ${!deliveryAddress || isCheckingOut ? 'bg-gray-300 text-gray-500 cursor-not-allowed' : 'bg-blue-600 text-white hover:bg-blue-700'}`}
                  >
                    {isCheckingOut ? (
                      <span className="flex items-center justify-center">
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Processing...
                      </span>
                    ) : (
                      `Place Order • $${total.toFixed(2)}`
                    )}
                  </button>

                  {!deliveryAddress && (
                    <p className="text-red-500 text-sm mt-2 text-center">Please select a delivery address</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}