import React from 'react';
import { ArrowRight, Leaf, TrendingUp, Users, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import WeatherCard from '../components/WeatherCard';
import SchemeCard from '../components/SchemeCard';
import { schemes } from '../data/mockData';

const Home = ({ isLoggedIn }) => {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-kisan-green-600 to-kisan-green-700 text-white py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            {/* Left Content */}
            <div className="space-y-6">
              <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                नमस्ते
                <br />
                <span className="text-kisan-orange-400">Kisan Update</span>
              </h1>
              <p className="text-xl text-green-100">
                आपके खेती के सफर में आपका साथी। Real-time Market Rates, Government Schemes, और AI-Powered Farming Guidance।
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/schemes"
                  className="px-8 py-4 bg-kisan-orange-500 text-white font-bold rounded-lg hover:bg-kisan-orange-600 transition flex items-center justify-center"
                >
                  Explore Yojanas <ArrowRight className="ml-2" />
                </Link>
                <Link
                  to="/mandi-rates"
                  className="px-8 py-4 bg-white text-kisan-green-600 font-bold rounded-lg hover:bg-gray-100 transition flex items-center justify-center"
                >
                  Check Mandi Rates <ArrowRight className="ml-2" />
                </Link>
              </div>
            </div>

            {/* Right Image/Illustration */}
            <div className="flex justify-center">
              <div className="relative">
                <div className="w-64 h-64 bg-kisan-orange-400 rounded-full opacity-20 blur-3xl"></div>
                <div className="absolute inset-0 w-64 h-64 flex items-center justify-center">
                  <Leaf className="w-32 h-32 text-white opacity-80 fill-current" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Weather Section */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold text-gray-800 mb-8">Your Dashboard</h2>
        <WeatherCard />
      </section>

      {/* Features Section */}
      <section className="bg-gray-50 py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-800 mb-12 text-center">Why Kisan Update?</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: TrendingUp, title: "Real-time Rates", desc: "Latest Mandi prices at your fingertips" },
              { icon: Zap, title: "Instant Support", desc: "AI Bot for agricultural queries 24/7" },
              { icon: Users, title: "Government Schemes", desc: "All current schemes with eligibility" },
              { icon: Leaf, title: "Crop Guide", desc: "Season-wise farming guidance" }
            ].map((feature, idx) => (
              <div key={idx} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition">
                <feature.icon className="w-12 h-12 text-kisan-green-600 mb-4" />
                <h3 className="text-lg font-bold text-gray-800 mb-2">{feature.title}</h3>
                <p className="text-gray-600 text-sm">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Government Schemes Preview */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800">Popular Government Schemes</h2>
          <Link to="/schemes" className="text-kisan-green-600 font-semibold hover:underline">
            View All →
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {schemes.slice(0, 3).map((scheme) => (
            <SchemeCard
              key={scheme.id}
              scheme={scheme}
              onClick={() => {}}
            />
          ))}
        </div>
      </section>

      {/* Call to Action */}
      {!isLoggedIn && (
        <section className="bg-gradient-to-r from-kisan-orange-400 to-kisan-orange-500 text-white py-12 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to Transform Your Farming?</h2>
            <p className="text-xl mb-8 text-orange-100">
              Sign up today and get access to government schemes, market rates, and AI farming guidance.
            </p>
            <Link
              to="/login"
              className="inline-block px-8 py-4 bg-white text-kisan-orange-500 font-bold rounded-lg hover:bg-gray-100 transition"
            >
              Get Started Now
            </Link>
          </div>
        </section>
      )}

      {/* Stats Section */}
      <section className="bg-gray-800 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
          {[
            { number: "50+", label: "Government Schemes" },
            { number: "1000+", label: "Crops Tracked" },
            { number: "500+", label: "Markets Covered" },
            { number: "100K+", label: "Active Farmers" }
          ].map((stat, idx) => (
            <div key={idx}>
              <p className="text-4xl font-bold text-kisan-orange-400">{stat.number}</p>
              <p className="text-gray-400 mt-2">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
