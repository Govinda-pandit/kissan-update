import React from 'react';
import { BookOpen, CheckCircle, HelpCircle } from 'lucide-react';

const SchemeCard = ({ scheme, onClick }) => {
  return (
    <div
      onClick={onClick}
      className="bg-white rounded-lg shadow-md hover:shadow-xl transition cursor-pointer border-l-4 border-kisan-green-600 overflow-hidden group"
    >
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center space-x-3">
            <span className="text-4xl">{scheme.image}</span>
            <div>
              <h3 className="text-lg font-bold text-gray-800 group-hover:text-kisan-green-600 transition">
                {scheme.name}
              </h3>
              <p className="text-sm text-gray-500">{scheme.shortDesc}</p>
            </div>
          </div>
        </div>
        
        {scheme.amount && (
          <div className="mt-4 p-3 bg-kisan-green-50 rounded-lg border-l-2 border-kisan-green-600">
            <p className="text-sm text-kisan-green-700 font-semibold">
              💰 Benefit: {scheme.amount}
            </p>
          </div>
        )}
        
        <div className="mt-4 flex items-center text-kisan-orange-500 font-semibold text-sm group-hover:translate-x-2 transition">
          Click to learn more →
        </div>
      </div>
    </div>
  );
};

export default SchemeCard;
