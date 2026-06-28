import React from 'react';
import { Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-200 mt-auto">
      <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          
          {/* Copyright Section */}
          <div className="text-gray-500 text-sm">
            © {new Date().getFullYear()} PadhAI (StudyOS). All rights reserved.
          </div>
          
          {/* Made with Love Section */}
          <div className="flex items-center text-sm text-gray-500">
            Made with <Heart className="h-4 w-4 text-red-500 mx-1 fill-current" /> for Students
          </div>
          
          {/* Links Section */}
          <div className="flex space-x-6 text-sm">
            <a href="#" className="text-gray-500 hover:text-indigo-600 transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-gray-500 hover:text-indigo-600 transition-colors">
              Terms of Service
            </a>
            <a href="#" className="text-gray-500 hover:text-indigo-600 transition-colors">
              Contact
            </a>
          </div>
          
        </div>
      </div>
    </footer>
  );
};

export default Footer;