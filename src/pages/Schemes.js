import React, { useState } from 'react';
import { ChevronDown, ChevronUp, BookOpen, CheckCircle, ClipboardList } from 'lucide-react';
import SchemeCard from '../components/SchemeCard';
import { schemes } from '../data/mockData';

const Schemes = () => {
  const [selectedScheme, setSelectedScheme] = useState(null);
  const [expandedSection, setExpandedSection] = useState(null);

  const toggleSection = (section) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-kisan-green-600 to-kisan-green-700 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold mb-2">Government Schemes (Yojana)</h1>
          <p className="text-green-100 text-lg">Explore all available government schemes for farmers</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {selectedScheme ? (
              <div className="bg-white rounded-lg shadow-lg p-8">
                {/* Back Button */}
                <button
                  onClick={() => setSelectedScheme(null)}
                  className="mb-6 text-kisan-green-600 font-semibold hover:underline flex items-center"
                >
                  ← Back to Schemes
                </button>

                {/* Scheme Details Header */}
                <div className="mb-8 pb-6 border-b-2 border-kisan-green-200">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <span className="text-4xl mr-3">{selectedScheme.image}</span>
                      <h1 className="text-3xl font-bold text-gray-800">{selectedScheme.name}</h1>
                      <p className="text-gray-500 mt-2">{selectedScheme.shortDesc}</p>
                    </div>
                  </div>
                  {selectedScheme.amount && (
                    <div className="inline-block bg-kisan-green-100 border-l-4 border-kisan-green-600 px-4 py-2 rounded">
                      <p className="text-kisan-green-700 font-bold">💰 Benefit: {selectedScheme.amount}</p>
                    </div>
                  )}
                </div>

                {/* Detailed Sections */}
                <div className="space-y-6">
                  {/* Deep Explanation */}
                  <div className="bg-blue-50 border-l-4 border-blue-600 p-6 rounded">
                    <div className="flex items-start space-x-3">
                      <BookOpen className="text-blue-600 flex-shrink-0 mt-1" />
                      <div>
                        <h3 className="text-xl font-bold text-gray-800 mb-3">Deep Explanation</h3>
                        <p className="text-gray-700 leading-relaxed">{selectedScheme.explanation}</p>
                      </div>
                    </div>
                  </div>

                  {/* Eligibility */}
                  <div className="bg-kisan-green-50 border-l-4 border-kisan-green-600 p-6 rounded">
                    <div className="flex items-start space-x-3">
                      <CheckCircle className="text-kisan-green-600 flex-shrink-0 mt-1" />
                      <div className="w-full">
                        <h3 className="text-xl font-bold text-gray-800 mb-3">Eligibility Criteria</h3>
                        <ul className="space-y-2">
                          {selectedScheme.eligibility.map((item, idx) => (
                            <li key={idx} className="flex items-start space-x-2 text-gray-700">
                              <span className="text-kisan-green-600 font-bold mt-1">✓</span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* How to Apply */}
                  <div className="bg-kisan-orange-50 border-l-4 border-kisan-orange-600 p-6 rounded">
                    <div className="flex items-start space-x-3">
                      <ClipboardList className="text-kisan-orange-600 flex-shrink-0 mt-1" />
                      <div className="w-full">
                        <h3 className="text-xl font-bold text-gray-800 mb-3">How to Apply</h3>
                        <ol className="space-y-2">
                          {selectedScheme.howToApply.map((step, idx) => (
                            <li key={idx} className="flex items-start space-x-3 text-gray-700">
                              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-kisan-orange-600 text-white flex items-center justify-center text-sm font-bold">
                                {idx + 1}
                              </span>
                              <span>{step}</span>
                            </li>
                          ))}
                        </ol>
                      </div>
                    </div>
                  </div>

                  {/* Apply Button */}
                  <a
                    href="#"
                    className="inline-block w-full text-center bg-gradient-to-r from-kisan-green-600 to-kisan-orange-500 text-white font-bold py-4 rounded-lg hover:shadow-lg transition mt-6"
                  >
                    Apply for this Scheme
                  </a>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                {schemes.map((scheme) => (
                  <SchemeCard
                    key={scheme.id}
                    scheme={scheme}
                    onClick={() => setSelectedScheme(scheme)}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Sidebar - FAQ & Quick Info */}
          <div className="space-y-6">
            {/* Quick Filter */}
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4">Filter by Type</h3>
              <div className="space-y-2">
                {["Income Support", "Insurance", "Credit", "Organic", "Irrigation"].map((type) => (
                  <button
                    key={type}
                    className="w-full text-left px-4 py-2 bg-kisan-green-50 hover:bg-kisan-green-100 text-kisan-green-700 rounded transition font-medium text-sm"
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            {/* Common Questions */}
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4">FAQ</h3>
              <div className="space-y-3">
                {[
                  {
                    q: "How to check if I'm eligible?",
                    a: "Check the Eligibility Criteria section for each scheme. Most schemes require valid land records and Aadhaar."
                  },
                  {
                    q: "How long does approval take?",
                    a: "Usually 30-45 days from application. Some schemes process faster if applied online."
                  },
                  {
                    q: "Can I apply for multiple schemes?",
                    a: "Yes! Most farmers qualify for multiple schemes. Check eligibility for each one."
                  }
                ].map((faq, idx) => (
                  <div key={idx} className="border-b border-gray-200 pb-3">
                    <button
                      onClick={() => toggleSection(idx)}
                      className="w-full flex justify-between items-start text-left hover:text-kisan-green-600 transition"
                    >
                      <span className="font-semibold text-gray-800">{faq.q}</span>
                      {expandedSection === idx ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                    </button>
                    {expandedSection === idx && (
                      <p className="text-gray-600 text-sm mt-3">{faq.a}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Contact Support */}
            <div className="bg-gradient-to-br from-kisan-green-600 to-kisan-green-700 text-white rounded-lg shadow p-6">
              <h3 className="text-lg font-bold mb-3">Need Help?</h3>
              <p className="text-sm text-green-100 mb-4">Contact your local agriculture department or our support team.</p>
              <button className="w-full bg-white text-kisan-green-600 font-bold py-2 rounded hover:bg-gray-100 transition">
                Contact Support
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Schemes;
