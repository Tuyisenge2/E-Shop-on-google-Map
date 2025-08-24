/* eslint-disable @next/next/no-img-element */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import React, { useState } from "react";
import { categories, products, store } from "@/api/mocke-data";
import SingleStoreHeaderComponet from "../components/store-header";
import CartPage from "@/app/cart/page";

export default function SingleStorePage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [cart, setCart] = useState<any>({});
  const [searchQuery, setSearchQuery] = useState("");
  const [showCart, setShowCart] = useState(false);
  const [showCartPage, setShowCartPage] = useState(false);


  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === "All" || product.category === selectedCategory;
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const addToCart = (productId: any) => {
    setCart((prev: any) => ({
      ...prev,
      [productId]: (prev[productId] || 0) + 1,
    }));
  };

  const removeFromCart = (productId: any) => {
    setCart((prev: any) => {
      const newCart = { ...prev };
      if (newCart[productId] > 1) {
        newCart[productId]--;
      } else {
        delete newCart[productId];
      }
      return newCart;
    });
  };

  const getCartTotal = () => {
    return Object.entries(cart).reduce((total, [productId, quantity]) => {
      const product = products.find((p) => p.id === parseInt(productId));
      return total + (product?.price || 0) * (quantity as any);
    }, 0);
  };

  const getCartItemsCount = (): any => {
    return Object.values(cart).reduce(
      (total: any, quantity) => total + quantity,
      0
    );
  };

  return (
    <>
     {showCartPage ? (
  <CartPage 
    cart={cart} 
    updateCart={setCart}
    onBackToStore={() => setShowCartPage(false)}
  />
) : 
        <div className='min-h-screen bg-gray-50'>
      <SingleStoreHeaderComponet
        addToCart={addToCart}
        getCartItemsCount={getCartItemsCount}
        removeFromCart={removeFromCart}
        setShowCart={setShowCart}
        filteredProducts={filteredProducts}
        showCart={showCart}
        cart={cart}
        categories={categories}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        selectedCategory={selectedCategory}
         setSelectedCategory={setSelectedCategory}
         store={store}
      />
      {/* Floating Cart Summary */}
      {getCartItemsCount() > 0 && (
        <div className='fixed bottom-4 left-4 right-4 z-50'>
          <div className='max-w-4xl mx-auto'>
            <div className='bg-blue-600 text-white rounded-2xl shadow-lg p-4'>
              <div className='flex justify-between items-center'>
                <div>
                  <p className='font-semibold'>
                    {getCartItemsCount()} item
                    {getCartItemsCount() !== 1 ? "s" : ""} • $
                    {getCartTotal().toFixed(2)}
                  </p>
                  <p className='text-blue-100 text-sm'>
                    {getCartTotal() < store.minOrder &&
                      `Add $${(store.minOrder - getCartTotal()).toFixed(
                        2
                      )} more for delivery`}
                  </p>
                </div>
                <button
                  className='bg-white text-blue-600 px-6 py-3 rounded-xl font-semibold hover:bg-blue-50 transition-colors'
                //   disabled={getCartTotal() < store.minOrder}
            onClick={() => {setShowCartPage(true)

                console.log('FFFFFFFFFFFFFffffff')
            }}
                >
                  View Cart
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
}
    
    </>
  );
}
