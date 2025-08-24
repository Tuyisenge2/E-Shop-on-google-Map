// 'use client'
// import GoogleMapComponent from "@/component/google-map";
// import Image from "next/image";

// export default function Home() {
//   return (
//     <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
//      <GoogleMapComponent/>
//     </div>
//   );
// }
'use client'

import React, { useState } from 'react';
import { MapPin, Search, ShoppingBag, Truck, Clock, Star, ChevronDown } from 'lucide-react';
import Navbar from '@/component/navbar';
import GoogleMapComponent from '@/component/google-map';
import Mapholder from '@/component/map-holder';
import Footer from '@/component/footer';

export default function Homepage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = ['All', 'Restaurants', 'Groceries', 'Pharmacy', 'Electronics', 'Fashion'];
  
  const featuredStores = [
    {
      id: 1,
      name: "Fresh Market",
      category: "Groceries",
      rating: 4.8,
      deliveryTime: "15-30 min",
      image: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=300&h=200&fit=crop",
      distance: "0.8 km"
    },
    {
      id: 2,
      name: "Pizza Corner",
      category: "Restaurants",
      rating: 4.6,
      deliveryTime: "20-35 min",
      image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=300&h=200&fit=crop",
      distance: "1.2 km"
    },
    {
      id: 3,
      name: "TechStore",
      category: "Electronics",
      rating: 4.9,
      deliveryTime: "45-60 min",
      image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=300&h=200&fit=crop",
      distance: "2.1 km"
    },
    {
      id: 4,
      name: "HealthPlus Pharmacy",
      category: "Pharmacy",
      rating: 4.7,
      deliveryTime: "10-20 min",
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=300&h=200&fit=crop",
      distance: "0.5 km"
    }
  ];

  const filteredStores = selectedCategory === 'All' 
    ? featuredStores 
    : featuredStores.filter(store => store.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
     <Navbar/>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
                  <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    Fast Delivery
                  </span>
                  <br />
                  <span className="text-gray-900">Right to Your Door</span>
                </h1>
                <p className="text-xl text-gray-600 leading-relaxed max-w-lg">
                  Discover amazing stores around you and get everything delivered in minutes. 
                  From groceries to gadgets, we have got you covered.
                </p>
              </div>

              {/* Search Bar */}
              <div className="bg-white rounded-2xl shadow-xl p-2 max-w-md">
                <div className="flex items-center space-x-3">
                  <div className="flex items-center space-x-2 flex-1">
                    <MapPin className="w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Enter your delivery address..."
                      className="flex-1 px-2 py-3 bg-transparent outline-none text-gray-700 placeholder-gray-400"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                  <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-3 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:-translate-y-0.5">
                    <Search className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Stats */}
              <div className="flex space-x-8">
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900">500+</div>
                  <div className="text-sm text-gray-600">Partner Stores</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900">15 min</div>
                  <div className="text-sm text-gray-600">Avg Delivery</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900">50K+</div>
                  <div className="text-sm text-gray-600">Happy Customers</div>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
          <Mapholder/>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-12 bg-white/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-8 text-gray-900">Browse Categories</h2>
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-300 transform hover:-translate-y-0.5 ${
                  selectedCategory === category
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-gray-50 shadow-md'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Stores */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">
              {selectedCategory === 'All' ? 'Popular Stores' : `${selectedCategory} Near You`}
            </h2>
            <button className="flex items-center space-x-2 text-blue-600 hover:text-purple-600 transition-colors">
              <span>View All</span>
              <ChevronDown className="w-4 h-4 rotate-[-90deg]" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredStores.map((store) => (
              <div
                key={store.id}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer group"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={store.image}
                    alt={store.name}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg text-xs font-medium text-gray-700">
                    {store.distance}
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-lg text-gray-900 group-hover:text-blue-600 transition-colors">
                      {store.name}
                    </h3>
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      <span className="text-sm font-medium text-gray-700">{store.rating}</span>
                    </div>
                  </div>
                  
                  <p className="text-gray-600 text-sm mb-3">{store.category}</p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-1 text-green-600">
                      <Clock className="w-4 h-4" />
                      <span className="text-sm font-medium">{store.deliveryTime}</span>
                    </div>
                    <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:shadow-lg transition-all duration-300 transform hover:-translate-y-0.5">
                      Order Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">Why Choose QuickDeliver?</h2>
            <p className="text-blue-100 text-lg max-w-2xl mx-auto">
              We are revolutionizing local delivery with cutting-edge technology and exceptional service
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <Clock className="w-8 h-8" />,
                title: "Lightning Fast",
                description: "Get your orders delivered in as little as 15 minutes with our optimized routing"
              },
              {
                icon: <MapPin className="w-8 h-8" />,
                title: "Real-time Tracking",
                description: "Track your delivery driver in real-time and know exactly when your order arrives"
              },
              {
                icon: <Star className="w-8 h-8" />,
                title: "Quality Assured",
                description: "We partner with only the best local stores to ensure top-quality products"
              }
            ].map((feature, index) => (
              <div key={index} className="text-center group">
                <div className="bg-white/20 backdrop-blur-sm w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-white/30 transition-colors">
                  <div className="text-white">
                    {feature.icon}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                <p className="text-blue-100">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer/>
    </div>
  );
}