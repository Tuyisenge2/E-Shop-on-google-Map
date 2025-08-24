import { MapPin, Search, ShoppingBag, Truck, Clock, Star, ChevronDown } from 'lucide-react';

export default function Footer() {
  return (
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                  <Truck className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold">QuickDeliver</span>
              </div>
              <p className="text-gray-400">
                Fast, reliable delivery service connecting you with local stores and restaurants.
              </p>
            </div>

            {[
              {
                title: "Company",
                links: ["About Us", "Careers", "Press", "Blog"]
              },
              {
                title: "Support",
                links: ["Help Center", "Contact Us", "Track Order", "Returns"]
              },
              {
                title: "Partners",
                links: ["Become a Store", "Driver Signup", "Business Solutions", "API"]
              }
            ].map((section, index) => (
              <div key={index}>
                <h3 className="font-bold mb-4">{section.title}</h3>
                <ul className="space-y-2">
                  {section.links.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <a href="#" className="text-gray-400 hover:text-white transition-colors">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 QuickDeliver. All rights reserved.</p>
          </div>
        </div>
      </footer>)
}
