import React, { useState } from 'react';
import { TrendingUp, TrendingDown, Filter, MapPin } from 'lucide-react';
import { mandiRates } from '../data/mockData';

const MandiRates = () => {
  const [selectedCrop, setSelectedCrop] = useState(null);
  const [filterType, setFilterType] = useState("all");

  const filteredRates = filterType === "all" ? mandiRates : mandiRates.filter(rate =>
    rate.quality === filterType
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-kisan-orange-500 to-kisan-orange-600 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold mb-2">Mandi Bhav (Market Rates)</h1>
          <p className="text-orange-100 text-lg">Real-time prices from nearby agricultural markets</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Filter Bar */}
        <div className="bg-white rounded-lg shadow p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
            <div className="flex items-center space-x-3">
              <MapPin className="text-kisan-orange-500" />
              <div>
                <p className="text-sm text-gray-600">Current Location</p>
                <p className="font-bold text-gray-800">Indore Region Mandis</p>
              </div>
            </div>
            
            <div className="flex gap-2 flex-wrap">
              {["all", "Good", "Premium", "Standard"].map((quality) => (
                <button
                  key={quality}
                  onClick={() => setFilterType(quality)}
                  className={`px-4 py-2 rounded-lg font-semibold transition ${
                    filterType === quality
                      ? "bg-kisan-orange-500 text-white"
                      : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                  }`}
                >
                  {quality === "all" ? "All Quality" : quality}
                </button>
              ))}
            </div>

            <button className="px-4 py-2 bg-kisan-green-600 text-white rounded-lg hover:bg-kisan-green-700 transition font-semibold flex items-center gap-2">
              <Filter size={18} />
              More Filters
            </button>
          </div>
        </div>

        {/* Main Rate Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {filteredRates.map((rate) => (
            <div
              key={rate.id}
              onClick={() => setSelectedCrop(rate)}
              className="bg-white rounded-lg shadow-md hover:shadow-xl transition cursor-pointer overflow-hidden border-t-4 border-kisan-orange-500 group"
            >
              {/* Card Header */}
              <div className="bg-gradient-to-r from-kisan-green-600 to-kisan-green-700 text-white p-4">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-2xl font-bold">{rate.crop}</h3>
                  <div className={`flex items-center space-x-1 font-bold text-lg ${rate.trend === "↑" ? "text-green-400" : "text-red-400"}`}>
                    {rate.trend === "↑" ? <TrendingUp size={20} /> : <TrendingDown size={20} />}
                    <span>{rate.trend}</span>
                  </div>
                </div>
                <p className="text-green-100 text-sm">Per {rate.unit}</p>
              </div>

              {/* Card Body */}
              <div className="p-4">
                <div className="mb-4">
                  <p className="text-sm text-gray-600">Current Price</p>
                  <p className="text-3xl font-bold text-kisan-orange-600">{rate.currentPrice}</p>
                  <p className="text-xs text-gray-500 mt-1">Previous: {rate.previousPrice}</p>
                </div>

                <div className="space-y-2 mb-4 pb-4 border-b border-gray-200">
                  <p className="text-sm text-gray-600">Mandi: <span className="font-semibold text-gray-800">{rate.mandi}</span></p>
                  <p className="text-sm text-gray-600">Quality: <span className={`font-semibold ${rate.quality === "Premium" ? "text-green-600" : "text-gray-800"}`}>{rate.quality}</span></p>
                  <p className="text-xs text-gray-500">Last Updated: {rate.lastUpdated}</p>
                </div>

                <button className="w-full py-2 bg-kisan-orange-100 text-kisan-orange-700 font-semibold rounded hover:bg-kisan-orange-200 transition text-sm">
                  View Details →
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Detailed View Modal Style */}
        {selectedCrop && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg max-w-2xl w-full max-h-screen overflow-y-auto">
              {/* Header */}
              <div className="bg-gradient-to-r from-kisan-orange-500 to-kisan-orange-600 text-white p-6 sticky top-0">
                <div className="flex justify-between items-start">
                  <h2 className="text-3xl font-bold">{selectedCrop.crop}</h2>
                  <button
                    onClick={() => setSelectedCrop(null)}
                    className="text-2xl hover:bg-orange-700 p-2 rounded transition"
                  >
                    ✕
                  </button>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 space-y-6">
                {/* Price Information */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-kisan-orange-50 p-4 rounded-lg">
                    <p className="text-sm text-gray-600 mb-1">Current Price</p>
                    <p className="text-3xl font-bold text-kisan-orange-600">{selectedCrop.currentPrice}</p>
                    <p className="text-xs text-gray-600 mt-2">Per {selectedCrop.unit}</p>
                  </div>
                  <div className="bg-gray-100 p-4 rounded-lg">
                    <p className="text-sm text-gray-600 mb-1">Previous Price</p>
                    <p className="text-2xl font-bold text-gray-800">{selectedCrop.previousPrice}</p>
                    <p className={`text-sm font-bold mt-2 ${selectedCrop.trend === "↑" ? "text-green-600" : "text-red-600"}`}>
                      {selectedCrop.trend === "↑" ? "↑ Price Increasing" : "↓ Price Decreasing"}
                    </p>
                  </div>
                </div>

                {/* Mandi Details */}
                <div className="bg-kisan-green-50 p-4 rounded-lg border-l-4 border-kisan-green-600">
                  <h3 className="font-bold text-gray-800 mb-2">Market Details</h3>
                  <p className="text-gray-700"><span className="font-semibold">Mandi:</span> {selectedCrop.mandi}</p>
                  <p className="text-gray-700"><span className="font-semibold">Quality:</span> {selectedCrop.quality}</p>
                  <p className="text-gray-600 text-sm"><span className="font-semibold">Last Updated:</span> {selectedCrop.lastUpdated}</p>
                </div>

                {/* Price Trend Analysis */}
                <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-600">
                  <h3 className="font-bold text-gray-800 mb-2">Market Insight</h3>
                  <p className="text-gray-700 text-sm">
                    {selectedCrop.trend === "↑"
                      ? `The price of ${selectedCrop.crop} is showing an upward trend. This is a good time to sell if you have stock ready.`
                      : `The price of ${selectedCrop.crop} is declining. Consider planning your sales strategy accordingly.`}
                  </p>
                </div>

                {/* Mandi Tips */}
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="font-bold text-gray-800 mb-2">Tips for Best Price</h3>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li>✓ Sell during peak market hours (morning 6-10 AM)</li>
                    <li>✓ Check multiple mandi rates before selling</li>
                    <li>✓ Ensure proper quality grading for better prices</li>
                    <li>✓ Use licensed commission agents for fair dealing</li>
                  </ul>
                </div>

                {/* Close Button */}
                <button
                  onClick={() => setSelectedCrop(null)}
                  className="w-full py-3 bg-kisan-orange-500 text-white font-bold rounded-lg hover:bg-kisan-orange-600 transition"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Additional Info Section */}
        <div className="bg-white rounded-lg shadow p-8 mt-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">About Mandi Bhav</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <h3 className="font-bold text-kisan-orange-600 mb-2">📊 Real-time Tracking</h3>
              <p className="text-gray-700 text-sm">Get updated market prices every hour from major mandis across your region.</p>
            </div>
            <div>
              <h3 className="font-bold text-kisan-orange-600 mb-2">📍 Multiple Mandis</h3>
              <p className="text-gray-700 text-sm">Compare prices across different markets to find the best rates for your produce.</p>
            </div>
            <div>
              <h3 className="font-bold text-kisan-orange-600 mb-2">💡 Smart Alerts</h3>
              <p className="text-gray-700 text-sm">Set price alerts and get notified when your crop reaches your target price.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MandiRates;
