import React from 'react';
import { Code, Heart } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-gray-900 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="flex items-center space-x-2">
            <Code className="h-6 w-6 text-blue-400" />
            <span className="text-lg font-bold text-white">YashPortfolio</span>
          </div>

          <div className="flex items-center space-x-2 text-gray-400">
            <span>Made with</span>
            <Heart className="h-4 w-4 text-pink-400 fill-current" />
            <span>by Venkata Yaswanth</span>
          </div>

          <button
            onClick={scrollToTop}
            className="px-4 py-2 bg-gray-800 text-gray-300 rounded-lg hover:bg-gradient-to-r hover:from-blue-400 hover:to-pink-400 hover:text-black transition-all duration-200"
          >
            Back to Top
          </button>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-800 text-center">
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} Venkata Yaswanth. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;