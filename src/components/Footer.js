import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0a0f1e] border-t border-gray-800">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          {/* Copyright */}
          <p className="text-gray-400 text-sm">
            © {currentYear} Mohit Sharma. All rights reserved.
          </p>

          {/* Links */}
          <div className="flex gap-6">
            <a href="#home" className="text-gray-400 hover:text-white transition-colors text-sm">
              Home
            </a>
            <a href="#about" className="text-gray-400 hover:text-white transition-colors text-sm">
              About
            </a>
            <a href="#portfolio" className="text-gray-400 hover:text-white transition-colors text-sm">
              Projects
            </a>
            <a href="#contact" className="text-gray-400 hover:text-white transition-colors text-sm">
              Contact
            </a>
          </div>

          {/* Made with love */}

        </div>
      </div>
    </footer>
  );
};

export default Footer;
