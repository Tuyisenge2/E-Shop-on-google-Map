import { MapPin, Search, ShoppingBag, Truck, Clock, Star, ChevronDown } from 'lucide-react';

export default function Navbar() {
  return (
 <header className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <Truck className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                QuickDeliver
              </span>
            </div>
            
            <nav className="hidden md:flex space-x-8">
              <a href="#" className="text-gray-700 hover:text-blue-600 transition-colors">Home</a>
              <a href="#" className="text-gray-700 hover:text-blue-600 transition-colors">Stores</a>
              <a href="#" className="text-gray-700 hover:text-blue-600 transition-colors">Track Order</a>
              <a href="#" className="text-gray-700 hover:text-blue-600 transition-colors">Help</a>
            </nav>

            <div className="flex items-center space-x-4">
              <button className="p-2 rounded-full hover:bg-gray-100 transition-colors">
                <ShoppingBag className="w-5 h-5 text-gray-700" />
              </button>
              <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-lg hover:shadow-lg transition-all duration-300 transform hover:-translate-y-0.5">
                Sign In
              </button>
            </div>
          </div>
        </div>
      </header>
  )
}
