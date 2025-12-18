import React from 'react';
import { Heart, MapPin, Facebook, Twitter, Linkedin } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 py-12">
          {/* About */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-kisan-orange-400">About Kisan Update</h3>
            <p className="text-gray-400 text-sm">
              Empowering Indian farmers with technology, knowledge, and real-time market insights.
            </p>
            <p className="text-gray-500 text-xs mt-3">Tech se Tarakki - Technology for Progress</p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-kisan-orange-400">Quick Links</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="/" className="hover:text-kisan-green-400 transition">Home</a></li>
              <li><a href="/schemes" className="hover:text-kisan-green-400 transition">Government Schemes</a></li>
              <li><a href="/mandi-rates" className="hover:text-kisan-green-400 transition">Mandi Rates</a></li>
              <li><a href="/crop-guide" className="hover:text-kisan-green-400 transition">Crop Guide</a></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-kisan-orange-400">Resources</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-kisan-green-400 transition">Soil Testing</a></li>
              <li><a href="#" className="hover:text-kisan-green-400 transition">Pest Management</a></li>
              <li><a href="#" className="hover:text-kisan-green-400 transition">Fertilizer Guide</a></li>
              <li><a href="#" className="hover:text-kisan-green-400 transition">Contact Support</a></li>
            </ul>
          </div>

          {/* Contact & Social */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-kisan-orange-400">Connect With Us</h3>
            <div className="flex space-x-4 mb-4">
              <a href="#" className="text-gray-400 hover:text-kisan-green-400 transition">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-kisan-green-400 transition">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-kisan-green-400 transition">
                <Linkedin size={20} />
              </a>
            </div>
            <p className="text-sm text-gray-400">
              <MapPin className="inline-block mr-2" size={16} />
              Across India
            </p>
          </div>
        </div>

        {/* Divider */}
        <hr className="border-gray-700" />

        {/* Bottom Footer */}
        <div className="py-6 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm flex items-center">
            Made with <Heart size={16} className="text-red-500 mx-1" /> for Indian Farmers
          </p>
          <p className="text-gray-400 text-sm mt-4 md:mt-0">
            © {currentYear} Kisan Update. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
