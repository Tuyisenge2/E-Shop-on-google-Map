/* eslint-disable @next/next/no-img-element */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import {
  ArrowLeft,
  Star,
  Clock,
  MapPin,
  Phone,
  Search,
  Plus,
  Minus,
  ShoppingCart,
  Heart,
  Info,
  Truck,
} from "lucide-react";
interface SingleStorePageProps {
  setShowCart: any;
  showCart: any;
  getCartItemsCount: any;
  store: any;
  categories: any;
  setSearchQuery: any;
  searchQuery: any;
  filteredProducts: any;
  selectedCategory: any;
  setSelectedCategory: any;
  cart: any;
  addToCart: any;
  removeFromCart: any;
}

export default function SingleStoreHeaderComponet({
  setShowCart,
  selectedCategory,
  setSelectedCategory,
  filteredProducts,
  showCart,
  getCartItemsCount,
  store,
  searchQuery,
  setSearchQuery,
  categories,
  removeFromCart,
  cart,
  addToCart,
}: SingleStorePageProps) {
  return (
    <div className='min-h-screen bg-gray-50'>
      {/* Header */}
      <header className='bg-white shadow-sm sticky top-0 z-40'>
        <div className='max-w-4xl mx-auto px-4 py-3'>
          <div className='flex items-center justify-between'>
            <button className='p-2 hover:bg-gray-100 rounded-full transition-colors'>
              <ArrowLeft className='w-6 h-6 text-gray-700' />
            </button>

            <div className='flex items-center space-x-4'>
              <button className='p-2 hover:bg-gray-100 rounded-full transition-colors'>
                <Search className='w-6 h-6 text-gray-700' />
              </button>
              <button
                className='p-2 hover:bg-gray-100 rounded-full transition-colors relative'
                onClick={() => setShowCart(!showCart)}
              >
                <ShoppingCart className='w-6 h-6 text-gray-700' />
                {getCartItemsCount() > 0 && (
                  <span className='absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center'>
                    {getCartItemsCount()}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className='max-w-4xl mx-auto px-4'>
        {/* Store Header */}
        <div className='bg-white rounded-2xl shadow-sm overflow-hidden mb-6'>
          <div className='relative h-48'>
            <img
              src={store.image}
              alt={store.name}
              className='w-full h-full object-cover'
            />
            <div className='absolute top-4 right-4'>
              <button className='bg-white/90 backdrop-blur-sm p-2 rounded-full hover:bg-white transition-colors'>
                <Heart className='w-5 h-5 text-gray-700' />
              </button>
            </div>
          </div>

          <div className='p-6'>
            <div className='flex justify-between items-start mb-4'>
              <div>
                <h1 className='text-2xl font-bold text-gray-900 mb-2'>
                  {store.name}
                </h1>
                <p className='text-gray-600 mb-3'>{store.description}</p>

                <div className='flex items-center space-x-4 text-sm text-gray-600'>
                  <div className='flex items-center space-x-1'>
                    <Star className='w-4 h-4 text-yellow-400 fill-current' />
                    <span className='font-medium'>{store.rating}</span>
                    <span>({store.reviewCount})</span>
                  </div>
                  <div className='flex items-center space-x-1'>
                    <Clock className='w-4 h-4' />
                    <span>{store.deliveryTime}</span>
                  </div>
                  <div className='flex items-center space-x-1'>
                    <MapPin className='w-4 h-4' />
                    <span>{store.distance}</span>
                  </div>
                </div>
              </div>

              <div className='text-right'>
                <div
                  className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                    store.isOpen
                      ? "bg-green-100 text-green-800"
                      : "bg-red-100 text-red-800"
                  }`}
                >
                  {store.isOpen ? "Open" : "Closed"}
                </div>
                <p className='text-sm text-gray-600 mt-1'>{store.openHours}</p>
              </div>
            </div>

            {/* Delivery Info */}
            <div className='bg-blue-50 rounded-xl p-4'>
              <div className='flex items-center justify-between'>
                <div className='flex items-center space-x-3'>
                  <div className='bg-blue-100 p-2 rounded-lg'>
                    <Truck className='w-5 h-5 text-blue-600' />
                  </div>
                  <div>
                    <p className='font-medium text-gray-900'>Delivery Info</p>
                    <p className='text-sm text-gray-600'>
                      ${store.deliveryFee.toFixed(2)} delivery fee • $
                      {store.minOrder.toFixed(2)} minimum order
                    </p>
                  </div>
                </div>
                <div className='flex items-center space-x-3'>
                  <button className='flex items-center space-x-1 text-blue-600 hover:text-blue-700'>
                    <Phone className='w-4 h-4' />
                    <span className='text-sm font-medium'>Call</span>
                  </button>
                  <button className='flex items-center space-x-1 text-blue-600 hover:text-blue-700'>
                    <Info className='w-4 h-4' />
                    <span className='text-sm font-medium'>Info</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Search and Categories */}
        <div className='bg-white rounded-2xl shadow-sm p-6 mb-6'>
          {/* Search */}
          <div className='relative mb-6'>
            <Search className='absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400' />
            <input
              type='text'
              placeholder='Search products...'
              className='w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent'
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {/* Categories */}
          <div className='flex space-x-2 overflow-x-auto pb-2'>
            {categories.map((category: any) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full whitespace-nowrap text-sm font-medium transition-colors ${
                  selectedCategory === category
                    ? "bg-blue-600 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <div className='grid grid-cols-1 md:grid-cols-2 gap-4 mb-20'>
          {filteredProducts.map((product: any) => (
            <div
              key={product.id}
              className='bg-white rounded-2xl shadow-sm overflow-hidden hover:shadow-md transition-shadow'
            >
              <div className='flex'>
                <div className='w-24 h-24 relative flex-shrink-0'>
                  <img
                    src={product.image}
                    alt={product.name}
                    className='w-full h-full object-cover'
                  />
                  {product.discount && (
                    <div className='absolute top-1 left-1 bg-red-500 text-white text-xs px-1 py-0.5 rounded'>
                      -{product.discount}%
                    </div>
                  )}
                  {product.popular && (
                    <div className='absolute bottom-1 left-1 bg-orange-500 text-white text-xs px-1 py-0.5 rounded'>
                      Popular
                    </div>
                  )}
                </div>

                <div className='flex-1 p-4'>
                  <div className='flex justify-between items-start mb-2'>
                    <div>
                      <h3 className='font-semibold text-gray-900 text-sm'>
                        {product.name}
                      </h3>
                      <p className='text-xs text-gray-500 mb-1'>
                        {product.unit}
                      </p>
                      <p className='text-xs text-gray-600 line-clamp-2'>
                        {product.description}
                      </p>
                    </div>
                  </div>

                  <div className='flex justify-between items-center'>
                    <div className='flex items-center space-x-2'>
                      <span className='font-bold text-gray-900'>
                        ${product.price.toFixed(2)}
                      </span>
                      {product.originalPrice && (
                        <span className='text-sm text-gray-500 line-through'>
                          ${product.originalPrice.toFixed(2)}
                        </span>
                      )}
                    </div>

                    {product.inStock ? (
                      cart[product?.id] > 0 ? (
                        <div className='flex items-center space-x-2 bg-blue-100 rounded-lg px-2 py-1'>
                          <button
                            onClick={() => removeFromCart(product.id)}
                            className='text-blue-600 hover:text-blue-700 p-1'
                          >
                            <Minus className='w-4 h-4' />
                          </button>
                          <span className='font-medium text-blue-900 min-w-[20px] text-center'>
                            {cart[product.id]}
                          </span>
                          <button
                            onClick={() => addToCart(product.id)}
                            className='text-blue-600 hover:text-blue-700 p-1'
                          >
                            <Plus className='w-4 h-4' />
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => addToCart(product.id)}
                          className='bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 transition-colors'
                        >
                          <Plus className='w-4 h-4' />
                        </button>
                      )
                    ) : (
                      <span className='text-red-500 text-sm font-medium'>
                        Out of Stock
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
