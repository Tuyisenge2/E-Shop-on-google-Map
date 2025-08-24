import React from 'react'
import GoogleMapComponent from './google-map'

export default function Mapholder() {
  return (
    <div>
           {/* Map Placeholder */}
            <div className="relative">
              <div className="bg-white rounded-3xl shadow-2xl p-6 h-96">
                <div className="w-full h-full bg-gradient-to-br from-blue-100 to-purple-100 rounded-2xl flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 opacity-20">
                    <div className="absolute top-4 left-4 w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                    <div className="absolute top-16 right-8 w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                    <div className="absolute bottom-12 left-12 w-3 h-3 bg-blue-500 rounded-full animate-pulse"></div>
                    <div className="absolute bottom-6 right-6 w-3 h-3 bg-yellow-500 rounded-full animate-pulse"></div>
                  </div>
                  <div className="text-center z-10 h-full w-full">

                    <GoogleMapComponent/>
                    {/* <MapPin className="w-16 h-16 text-blue-600 mx-auto mb-4" />
                    <p className="text-gray-600 font-medium">Interactive Map Coming Soon</p>
                    <p className="text-sm text-gray-500">Find stores near you</p> */}
                  </div>
                </div>
              </div>
            </div>
          </div>
  )
}
