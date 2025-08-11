import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const Footer: React.FC = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <motion.footer
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.8 }}
      className="bg-gray-900 dark:bg-gray-950 text-white py-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg p-2">
                <span className="font-bold text-xl">DV</span>
              </div>
              <span className="font-bold text-2xl">DocuVerse</span>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              Secure, cloud-based identity documentation and compliance services for individuals and businesses.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
                <i className="fab fa-twitter"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
                <i className="fab fa-linkedin-in"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
                <i className="fab fa-instagram"></i>
              </a>
            </div>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Services</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/services/citizen-services" className="text-gray-300 hover:text-blue-400 transition-colors">Citizen Services</Link></li>
              <li><Link to="/services/visa-travel" className="text-gray-300 hover:text-blue-400 transition-colors">Visa and Travel</Link></li>
              <li><Link to="/services/it-exam-vouchers" className="text-gray-300 hover:text-blue-400 transition-colors">IT Exam Vouchers</Link></li>
              <li><Link to="/services/cloud-labs" className="text-gray-300 hover:text-blue-400 transition-colors">Cloud Labs</Link></li>
              <li><Link to="/services/software-licensing" className="text-gray-300 hover:text-blue-400 transition-colors">Software Licensing</Link></li>
              <li><Link to="/services/tax-filing" className="text-gray-300 hover:text-blue-400 transition-colors">Tax Filing</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Support</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-gray-300 hover:text-blue-400 transition-colors">Help Center</a></li>
              <li><a href="#" className="text-gray-300 hover:text-blue-400 transition-colors">Documentation</a></li>
              <li><a href="#" className="text-gray-300 hover:text-blue-400 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-gray-300 hover:text-blue-400 transition-colors">Terms of Service</a></li>
              <li><a href="#" className="text-gray-300 hover:text-blue-400 transition-colors">Contact Support</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Contact</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-center space-x-3">
                <i className="fas fa-envelope text-blue-400"></i>
                <span className="text-gray-300">support@docuverse.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <i className="fas fa-phone text-blue-400"></i>
                <span className="text-gray-300">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-3">
                <i className="fas fa-map-marker-alt text-blue-400"></i>
                <span className="text-gray-300">123 Tech Street, Digital City</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 dark:border-gray-700 mt-12 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            © 2025 DocuVerse. All rights reserved. Powered by secure cloud technology.
          </p>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;