import React, { useState } from 'react';
import { MapPin, Phone, Clock, Search, BookOpen, AlertCircle } from 'lucide-react';
import { nearbyServices, soilTestingGuide } from '../data/mockData';

const NearMe = () => {
  const [activeTab, setActiveTab] = useState("stores");
  const [expandedGuide, setExpandedGuide] = useState(0);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-kisan-green-600 to-kisan-green-700 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold mb-2">Services Near Me</h1>
          <p className="text-green-100 text-lg">Find fertilizer stores, soil testing labs, and agricultural services</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Tab Navigation */}
        <div className="flex gap-4 mb-8 border-b-2 border-gray-200">
          <button
            onClick={() => setActiveTab("stores")}
            className={`pb-4 px-6 font-bold border-b-4 transition ${
              activeTab === "stores"
                ? "text-kisan-green-600 border-kisan-green-600"
                : "text-gray-600 border-transparent hover:text-gray-800"
            }`}
          >
            🏪 Stores & Shops ({nearbyServices.stores.length})
          </button>
          <button
            onClick={() => setActiveTab("labs")}
            className={`pb-4 px-6 font-bold border-b-4 transition ${
              activeTab === "labs"
                ? "text-kisan-green-600 border-kisan-green-600"
                : "text-gray-600 border-transparent hover:text-gray-800"
            }`}
          >
            🔬 Soil Testing Labs ({nearbyServices.soilTestingCenters.length})
          </button>
          <button
            onClick={() => setActiveTab("guide")}
            className={`pb-4 px-6 font-bold border-b-4 transition ${
              activeTab === "guide"
                ? "text-kisan-green-600 border-kisan-green-600"
                : "text-gray-600 border-transparent hover:text-gray-800"
            }`}
          >
            📖 Self Testing Guide
          </button>
        </div>

        {/* Stores Tab */}
        {activeTab === "stores" && (
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow p-6 mb-6">
              <div className="flex items-center space-x-3">
                <MapPin className="text-kisan-orange-500" />
                <div>
                  <p className="text-sm text-gray-600">Showing results for</p>
                  <p className="font-bold text-gray-800">Indore Region (5km radius)</p>
                </div>
              </div>
            </div>

            {nearbyServices.stores.map((store) => (
              <div key={store.id} className="bg-white rounded-lg shadow-md hover:shadow-lg transition overflow-hidden border-l-4 border-kisan-orange-500">
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-gray-800">{store.name}</h3>
                      <p className="text-sm text-gray-600 mt-1">{store.type}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-kisan-green-600">{store.distance}</p>
                      <p className="text-xs text-gray-500">Away</p>
                    </div>
                  </div>

                  <div className="space-y-2 mb-4 pb-4 border-b border-gray-200">
                    <div className="flex items-start space-x-3">
                      <MapPin size={16} className="text-gray-500 flex-shrink-0 mt-1" />
                      <p className="text-sm text-gray-700">{store.address}</p>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Phone size={16} className="text-gray-500 flex-shrink-0" />
                      <a href={`tel:${store.phone}`} className="text-sm text-kisan-green-600 hover:underline font-semibold">
                        {store.phone}
                      </a>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Clock size={16} className="text-gray-500 flex-shrink-0" />
                      <p className="text-sm text-gray-700">{store.openTime} - {store.closeTime}</p>
                    </div>
                  </div>

                  <div className="mb-4">
                    <p className="text-xs font-bold text-gray-600 mb-2">AVAILABLE PRODUCTS:</p>
                    <div className="flex flex-wrap gap-2">
                      {store.products.map((product, idx) => (
                        <span key={idx} className="px-3 py-1 bg-kisan-orange-100 text-kisan-orange-700 rounded-full text-xs font-semibold">
                          {product}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <button className="flex-1 bg-kisan-green-600 text-white py-2 rounded font-bold hover:bg-kisan-green-700 transition">
                      Get Directions
                    </button>
                    <button className="flex-1 border-2 border-kisan-green-600 text-kisan-green-600 py-2 rounded font-bold hover:bg-kisan-green-50 transition">
                      Call Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Labs Tab */}
        {activeTab === "labs" && (
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow p-6 mb-6">
              <div className="flex items-center space-x-3">
                <MapPin className="text-kisan-green-600" />
                <div>
                  <p className="text-sm text-gray-600">Soil testing facilities</p>
                  <p className="font-bold text-gray-800">Free & Paid Options Available</p>
                </div>
              </div>
            </div>

            {nearbyServices.soilTestingCenters.map((lab) => (
              <div key={lab.id} className="bg-white rounded-lg shadow-md hover:shadow-lg transition overflow-hidden border-l-4 border-kisan-green-600">
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-gray-800">{lab.name}</h3>
                      <p className="text-sm text-gray-600 mt-1">Soil Testing Center</p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-kisan-green-600">{lab.distance}</p>
                      <p className="text-xs text-gray-500">Away</p>
                    </div>
                  </div>

                  <div className="space-y-2 mb-4 pb-4 border-b border-gray-200">
                    <div className="flex items-start space-x-3">
                      <MapPin size={16} className="text-gray-500 flex-shrink-0 mt-1" />
                      <p className="text-sm text-gray-700">{lab.address}</p>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Phone size={16} className="text-gray-500 flex-shrink-0" />
                      <a href={`tel:${lab.phone}`} className="text-sm text-kisan-green-600 hover:underline font-semibold">
                        {lab.phone}
                      </a>
                    </div>
                    <div className="flex items-center space-x-3">
                      <AlertCircle size={16} className="text-orange-500 flex-shrink-0" />
                      <p className="text-sm text-gray-700"><span className="font-bold">Cost:</span> {lab.cost}</p>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Clock size={16} className="text-gray-500 flex-shrink-0" />
                      <p className="text-sm text-gray-700"><span className="font-bold">Result Time:</span> {lab.processingTime}</p>
                    </div>
                  </div>

                  <div className="mb-4">
                    <p className="text-xs font-bold text-gray-600 mb-2">TESTS AVAILABLE:</p>
                    <div className="flex flex-wrap gap-2">
                      {lab.services.map((service, idx) => (
                        <span key={idx} className="px-3 py-1 bg-kisan-green-100 text-kisan-green-700 rounded-full text-xs font-semibold">
                          {service}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <button className="flex-1 bg-kisan-orange-500 text-white py-2 rounded font-bold hover:bg-kisan-orange-600 transition">
                      Book Test
                    </button>
                    <button className="flex-1 border-2 border-kisan-orange-500 text-kisan-orange-600 py-2 rounded font-bold hover:bg-orange-50 transition">
                      Call
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Self Testing Guide Tab */}
        {activeTab === "guide" && (
          <div className="space-y-6">
            <div className="bg-kisan-green-50 border-l-4 border-kisan-green-600 p-6 rounded-lg">
              <div className="flex items-start space-x-3">
                <BookOpen className="text-kisan-green-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-gray-800 mb-1">Self Soil Testing Guide</h3>
                  <p className="text-sm text-gray-700">Learn how to collect and test soil samples at home using simple methods and kits available in agricultural shops.</p>
                </div>
              </div>
            </div>

            {soilTestingGuide.map((guide, idx) => (
              <div
                key={idx}
                className="bg-white rounded-lg shadow-md hover:shadow-lg transition overflow-hidden"
              >
                <button
                  onClick={() => setExpandedGuide(expandedGuide === idx ? -1 : idx)}
                  className="w-full p-6 flex justify-between items-center hover:bg-gray-50"
                >
                  <h3 className="text-lg font-bold text-gray-800 text-left">{guide.title}</h3>
                  <span className={`text-2xl transform transition ${expandedGuide === idx ? "rotate-180" : ""}`}>
                    ▼
                  </span>
                </button>

                {expandedGuide === idx && (
                  <div className="border-t border-gray-200 p-6 bg-gray-50">
                    <ol className="space-y-4">
                      {guide.steps.map((step, stepIdx) => (
                        <li key={stepIdx} className="flex items-start space-x-4">
                          <span className="flex-shrink-0 w-8 h-8 rounded-full bg-kisan-green-600 text-white flex items-center justify-center font-bold">
                            {stepIdx + 1}
                          </span>
                          <p className="text-gray-700 pt-1">{step}</p>
                        </li>
                      ))}
                    </ol>
                  </div>
                )}
              </div>
            ))}

            {/* Tips Card */}
            <div className="bg-blue-50 border-l-4 border-blue-600 p-6 rounded-lg">
              <h3 className="font-bold text-gray-800 mb-3">💡 Important Tips</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>✓ Take samples when soil is slightly moist, not waterlogged</li>
                <li>✓ Use clean tools to avoid contamination</li>
                <li>✓ Store samples in clean, labeled bags or containers</li>
                <li>✓ Send samples to lab within 1-2 days for best results</li>
                <li>✓ Get full report analysis for crop-specific recommendations</li>
              </ul>
            </div>
          </div>
        )}
      </div>

      {/* Map Placeholder */}
      <div className="bg-white border-t-2 border-gray-200 py-12 px-4 mt-12">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Service Locations Map</h2>
          <div className="w-full h-96 bg-gray-200 rounded-lg flex items-center justify-center border-2 border-gray-300">
            <div className="text-center">
              <MapPin size={48} className="text-gray-400 mx-auto mb-3" />
              <p className="text-gray-600 font-semibold">Interactive Map Coming Soon</p>
              <p className="text-gray-500 text-sm">Show all nearby services on a map</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NearMe;
