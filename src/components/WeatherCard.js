import React from 'react';
import { Cloud, Droplets, Wind, MapPin } from 'lucide-react';
import { weatherData } from '../data/mockData';

const WeatherCard = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
      {/* Location Card */}
      <div className="bg-gradient-to-br from-kisan-green-500 to-kisan-green-600 rounded-lg shadow-lg p-6 text-white">
        <div className="flex items-center space-x-2 mb-4">
          <MapPin size={24} className="fill-current" />
          <h3 className="text-xl font-bold">Your Location</h3>
        </div>
        <p className="text-3xl font-bold">{weatherData.currentLocation}</p>
        <p className="text-green-100 mt-2 text-sm">Based on your geolocation</p>
      </div>

      {/* Weather Card */}
      <div className="bg-gradient-to-br from-kisan-orange-400 to-kisan-orange-500 rounded-lg shadow-lg p-6 text-white">
        <div className="flex items-center space-x-2 mb-4">
          <Cloud size={24} className="fill-current" />
          <h3 className="text-xl font-bold">Current Weather</h3>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-4xl font-bold">{weatherData.temperature}</p>
            <p className="text-orange-100 text-sm mt-1">{weatherData.condition}</p>
          </div>
          
          <div className="space-y-2 text-sm text-orange-100">
            <div className="flex items-center space-x-2">
              <Droplets size={16} />
              <span>Humidity: {weatherData.humidity}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Wind size={16} />
              <span>Wind: {weatherData.windSpeed}</span>
            </div>
            <div>Rain: {weatherData.rainfall}</div>
          </div>
        </div>

        {/* Forecast */}
        <div className="mt-4 pt-4 border-t border-orange-300">
          <p className="text-sm font-bold mb-2">3-Day Forecast</p>
          <div className="space-y-1 text-xs text-orange-100">
            {weatherData.forecast.map((day, idx) => (
              <div key={idx} className="flex justify-between">
                <span>{day.day}:</span>
                <span>{day.high} / {day.low} - {day.condition}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;
