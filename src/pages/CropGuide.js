import React, { useState } from 'react';
import { ChevronRight, Leaf, Droplets, Bug, Zap, CheckCircle } from 'lucide-react';
import { cropCycleStages } from '../data/mockData';

const CropGuide = () => {
  const [selectedStage, setSelectedStage] = useState(cropCycleStages[0]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-kisan-green-600 to-kisan-green-700 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold mb-2">Fasal Seva (Crop Support)</h1>
          <p className="text-green-100 text-lg">Complete crop cycle guide from sowing to harvesting</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Timeline View */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Crop Life Cycle Timeline</h2>
          
          <div className="space-y-0">
            {cropCycleStages.map((stage, idx) => (
              <div key={stage.id} className="relative">
                {/* Vertical Line */}
                {idx !== cropCycleStages.length - 1 && (
                  <div className="absolute left-6 top-20 h-20 w-1 bg-kisan-green-300"></div>
                )}

                {/* Stage Card */}
                <button
                  onClick={() => setSelectedStage(stage)}
                  className={`w-full text-left p-6 rounded-lg transition mb-2 flex items-center space-x-4 ${
                    selectedStage.id === stage.id
                      ? "bg-kisan-green-100 border-l-4 border-kisan-green-600 shadow-md"
                      : "bg-white border-l-4 border-gray-300 hover:bg-gray-50"
                  }`}
                >
                  {/* Timeline Dot */}
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 font-bold text-white ${
                    selectedStage.id === stage.id
                      ? "bg-kisan-green-600"
                      : "bg-gray-400"
                  }`}>
                    {idx + 1}
                  </div>

                  {/* Stage Info */}
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-gray-800">{stage.stageName}</h3>
                    <p className="text-sm text-gray-600">{stage.duration}</p>
                  </div>

                  {/* Arrow Icon */}
                  <ChevronRight className={`text-gray-600 transition ${selectedStage.id === stage.id ? "text-kisan-green-600" : ""}`} />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Detailed Stage Information */}
        {selectedStage && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Overview */}
              <div className="bg-white rounded-lg shadow-lg p-8 border-l-4 border-kisan-green-600">
                <h2 className="text-3xl font-bold text-gray-800 mb-4">{selectedStage.stageName}</h2>
                <p className="text-gray-700 leading-relaxed mb-4">{selectedStage.description}</p>
                <p className="text-sm text-gray-600">
                  <span className="font-bold">Duration:</span> {selectedStage.duration}
                </p>
              </div>

              {/* Tips */}
              <div className="bg-blue-50 rounded-lg shadow p-6 border-l-4 border-blue-600">
                <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center space-x-2">
                  <Leaf size={24} className="text-blue-600" />
                  <span>Key Tips for This Stage</span>
                </h3>
                <ul className="space-y-3">
                  {selectedStage.tips.map((tip, idx) => (
                    <li key={idx} className="flex items-start space-x-3 text-gray-700">
                      <CheckCircle className="text-blue-600 flex-shrink-0 mt-1" />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Fertilizers */}
              <div className="bg-kisan-green-50 rounded-lg shadow p-6 border-l-4 border-kisan-green-600">
                <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center space-x-2">
                  <Zap size={24} className="text-kisan-green-600" />
                  <span>Recommended Fertilizers</span>
                </h3>
                <ul className="space-y-3">
                  {selectedStage.fertilizers.map((fert, idx) => (
                    <li key={idx} className="flex items-start space-x-3 bg-white p-3 rounded border-l-3 border-kisan-green-600">
                      <span className="text-kisan-green-600 font-bold">✓</span>
                      <span className="text-gray-800">{fert}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Medicines/Pesticides */}
              <div className="bg-orange-50 rounded-lg shadow p-6 border-l-4 border-orange-600">
                <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center space-x-2">
                  <Bug size={24} className="text-orange-600" />
                  <span>Pest Management & Medicines</span>
                </h3>
                <ul className="space-y-3">
                  {selectedStage.medicines.map((med, idx) => (
                    <li key={idx} className="flex items-start space-x-3 bg-white p-3 rounded border-l-3 border-orange-600">
                      <span className="text-orange-600 font-bold">✓</span>
                      <span className="text-gray-800">{med}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Sidebar - Similar Crops & Resources */}
            <div className="space-y-6">
              {/* Progress Card */}
              <div className="bg-gradient-to-br from-kisan-green-600 to-kisan-green-700 text-white rounded-lg shadow-lg p-6">
                <h3 className="font-bold text-lg mb-4">Your Progress</h3>
                <div className="w-full bg-green-900 rounded-full h-3 mb-2">
                  <div 
                    className="bg-kisan-orange-400 h-3 rounded-full" 
                    style={{ width: `${(selectedStage.id / cropCycleStages.length) * 100}%` }}
                  ></div>
                </div>
                <p className="text-sm text-green-100">
                  Stage {selectedStage.id} of {cropCycleStages.length}
                </p>
              </div>

              {/* Best Crops for Season */}
              <div className="bg-white rounded-lg shadow p-6">
                <h3 className="font-bold text-gray-800 mb-4">Suggested Crops</h3>
                <div className="space-y-2">
                  {["Wheat", "Rice", "Maize", "Cotton"].map((crop, idx) => (
                    <button
                      key={idx}
                      className="w-full text-left px-4 py-2 bg-kisan-green-50 hover:bg-kisan-green-100 text-kisan-green-700 rounded transition font-medium text-sm"
                    >
                      {crop}
                    </button>
                  ))}
                </div>
              </div>

              {/* Fertilizer Calculator */}
              <div className="bg-white rounded-lg shadow p-6">
                <h3 className="font-bold text-gray-800 mb-4">Quick Calculator</h3>
                <div className="space-y-3">
                  <div>
                    <label className="text-sm text-gray-600 font-semibold">Your Field Size (Hectares)</label>
                    <input
                      type="number"
                      placeholder="e.g., 2"
                      className="w-full mt-2 px-3 py-2 border border-gray-300 rounded focus:border-kisan-green-500 outline-none"
                    />
                  </div>
                  <button className="w-full bg-kisan-orange-500 text-white font-bold py-2 rounded hover:bg-kisan-orange-600 transition">
                    Calculate Needs
                  </button>
                </div>
              </div>

              {/* Next Stage Preview */}
              {selectedStage.id < cropCycleStages.length && (
                <div className="bg-gradient-to-br from-kisan-orange-400 to-kisan-orange-500 text-white rounded-lg shadow-lg p-6">
                  <h3 className="font-bold text-lg mb-3">Next Stage Preview</h3>
                  <p className="text-sm text-orange-100 mb-3">
                    {cropCycleStages[selectedStage.id].stageName}
                  </p>
                  <p className="text-xs text-orange-100">
                    Duration: {cropCycleStages[selectedStage.id].duration}
                  </p>
                  <button
                    onClick={() => setSelectedStage(cropCycleStages[selectedStage.id])}
                    className="w-full mt-4 bg-white text-kisan-orange-600 font-bold py-2 rounded hover:bg-gray-100 transition"
                  >
                    View Details →
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Comparison Table */}
        <div className="mt-12 bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Crop Cycle Comparison</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-kisan-green-100">
                <tr>
                  <th className="px-4 py-3 text-left font-bold text-gray-800">Stage</th>
                  <th className="px-4 py-3 text-left font-bold text-gray-800">Duration</th>
                  <th className="px-4 py-3 text-left font-bold text-gray-800">Key Focus</th>
                  <th className="px-4 py-3 text-left font-bold text-gray-800">Cost Range</th>
                </tr>
              </thead>
              <tbody>
                {cropCycleStages.map((stage) => (
                  <tr key={stage.id} className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="px-4 py-3 font-semibold text-gray-800">{stage.stageName}</td>
                    <td className="px-4 py-3 text-gray-600">{stage.duration}</td>
                    <td className="px-4 py-3 text-gray-600">{stage.tips[0]?.substring(0, 30)}...</td>
                    <td className="px-4 py-3 text-kisan-green-600 font-bold">₹1000-5000</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CropGuide;
