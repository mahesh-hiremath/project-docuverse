import React from 'react';
import { motion } from 'framer-motion';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import Breadcrumb from '../../components/Breadcrumb';

const VisaTravel: React.FC = () => {
  return (
    <div className="bg-white dark:bg-gray-900 min-h-screen pt-20">
      <HeroSection />
      <ContentSection />
      <ServicesSection />
      <ProcessSection />
      <CTASection />
    </div>
  );
};

const HeroSection: React.FC = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-green-600 via-teal-600 to-blue-700 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-black opacity-20"></div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumb 
          items={[
            { label: 'Home', href: '/' },
            { label: 'Services', href: '/#services' },
            { label: 'Visa and Travel' }
          ]} 
        />
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="inline-flex items-center justify-center w-24 h-24 bg-white bg-opacity-20 rounded-full mb-8"
          >
            <i className="fas fa-plane text-4xl"></i>
          </motion.div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Visa & Travel Services
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto opacity-90">
            Complete e-Visa services, U.S. visa support, UK ETA, Schengen visas with secure payment processing and expert guidance.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white text-green-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-all duration-300 shadow-xl"
            onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Explore Visa Services
            <i className="fas fa-passport ml-2"></i>
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

const ContentSection: React.FC = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -50 }}
            animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
              Your Gateway to Global Travel
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
              Navigate the complexities of international travel with our comprehensive visa and travel services. From tourist visas to business permits, we handle all your travel documentation needs with precision and care.
            </p>
            <div className="grid grid-cols-2 gap-6">
              {[
                { icon: 'fas fa-globe-americas', title: '150+ Countries', desc: 'Visa services worldwide' },
                { icon: 'fas fa-clock', title: '24-48 Hours', desc: 'Fast processing times' },
                { icon: 'fas fa-shield-alt', title: '99.9% Success', desc: 'Approval rate' },
                { icon: 'fas fa-headset', title: '24/7 Support', desc: 'Expert assistance' }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isVisible ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="text-center p-4 bg-gray-50 dark:bg-gray-800 rounded-lg"
                >
                  <div className="text-green-600 dark:text-green-400 text-2xl mb-2">
                    <i className={item.icon}></i>
                  </div>
                  <div className="font-bold text-gray-900 dark:text-white">{item.title}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-300">{item.desc}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-gradient-to-br from-green-50 to-blue-50 dark:from-gray-800 dark:to-gray-700 p-8 rounded-2xl"
          >
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Why Choose Our Visa Services?</h3>
            <div className="space-y-4">
              {[
                'Expert visa consultants with years of experience',
                'Partnerships with embassies and consulates worldwide',
                'Real-time application tracking and updates',
                'Secure document handling and submission',
                'Visa/Mastercard secure payment processing',
                'Comprehensive travel insurance options',
                'Emergency travel document assistance'
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -30 }}
                  animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="flex items-center space-x-3"
                >
                  <div className="w-2 h-2 bg-gradient-to-r from-green-600 to-blue-600 rounded-full"></div>
                  <span className="text-gray-700 dark:text-gray-300">{item}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const ServicesSection: React.FC = () => {
  const { ref, isVisible } = useScrollAnimation();

  const visaServices = [
    {
      title: 'Tourist Visas',
      description: 'Leisure travel visas for over 150 countries with streamlined application processes.',
      countries: ['USA', 'UK', 'Canada', 'Australia', 'Schengen', 'Japan'],
      icon: 'fas fa-camera',
      color: 'from-blue-500 to-blue-600',
      processingTime: '3-7 days',
      price: 'Starting from ₹2,999'
    },
    {
      title: 'Business Visas',
      description: 'Professional travel documentation for meetings, conferences, and business activities.',
      countries: ['USA', 'UK', 'Singapore', 'UAE', 'Germany', 'China'],
      icon: 'fas fa-briefcase',
      color: 'from-purple-500 to-purple-600',
      processingTime: '5-10 days',
      price: 'Starting from ₹4,999'
    },
    {
      title: 'Student Visas',
      description: 'Educational travel permits for studies abroad with comprehensive support.',
      countries: ['USA', 'UK', 'Canada', 'Australia', 'Germany', 'France'],
      icon: 'fas fa-graduation-cap',
      color: 'from-indigo-500 to-indigo-600',
      processingTime: '10-15 days',
      price: 'Starting from ₹6,999'
    },
    {
      title: 'Transit Visas',
      description: 'Short-term transit permits for connecting flights and layovers.',
      countries: ['UK', 'USA', 'Schengen', 'Canada', 'UAE', 'Singapore'],
      icon: 'fas fa-exchange-alt',
      color: 'from-teal-500 to-teal-600',
      processingTime: '1-3 days',
      price: 'Starting from ₹1,999'
    },
    {
      title: 'Work Permits',
      description: 'Employment authorization for temporary and permanent work abroad.',
      countries: ['Canada', 'Australia', 'Germany', 'UAE', 'Singapore', 'New Zealand'],
      icon: 'fas fa-tools',
      color: 'from-orange-500 to-orange-600',
      processingTime: '15-30 days',
      price: 'Starting from ₹9,999'
    },
    {
      title: 'Emergency Visas',
      description: 'Expedited processing for urgent travel requirements and emergencies.',
      countries: ['All supported countries'],
      icon: 'fas fa-ambulance',
      color: 'from-red-500 to-red-600',
      processingTime: '24-48 hours',
      price: 'Premium pricing'
    }
  ];

  return (
    <section id="services" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
            Comprehensive Visa Solutions
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Whether you're traveling for business, pleasure, or study, we have the visa solution for you.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {visaServices.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="bg-white dark:bg-gray-700 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={isVisible ? { scale: 1 } : { scale: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 + 0.3 }}
                className={`inline-flex items-center justify-center w-14 h-14 bg-gradient-to-r ${service.color} text-white rounded-lg mb-4`}
              >
                <i className={`${service.icon} text-xl`}></i>
              </motion.div>
              
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                {service.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4 text-sm leading-relaxed">
                {service.description}
              </p>
              
              <div className="space-y-3 mb-4">
                <div>
                  <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">Popular Destinations:</span>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {service.countries.slice(0, 4).map((country, i) => (
                      <span key={i} className="px-2 py-1 bg-gray-100 dark:bg-gray-600 text-gray-700 dark:text-gray-300 rounded text-xs">
                        {country}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">Processing:</span>
                  <span className="font-semibold text-gray-900 dark:text-white">{service.processingTime}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">Price:</span>
                  <span className="font-semibold text-green-600 dark:text-green-400">{service.price}</span>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-gray-100 dark:bg-gray-600 text-gray-900 dark:text-white py-2 rounded-lg font-semibold hover:bg-gray-200 dark:hover:bg-gray-500 transition-colors"
              >
                Apply Now
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ProcessSection: React.FC = () => {
  const { ref, isVisible } = useScrollAnimation();

  const steps = [
    {
      step: '01',
      title: 'Document Review',
      description: 'Upload your documents and let our experts review them for completeness and accuracy.',
      icon: 'fas fa-file-alt'
    },
    {
      step: '02',
      title: 'Application Preparation',
      description: 'We prepare and submit your visa application with all required documentation.',
      icon: 'fas fa-edit'
    },
    {
      step: '03',
      title: 'Embassy Submission',
      description: 'Your application is submitted to the respective embassy or consulate.',
      icon: 'fas fa-building'
    },
    {
      step: '04',
      title: 'Tracking & Updates',
      description: 'Real-time updates on your application status with SMS and email notifications.',
      icon: 'fas fa-satellite-dish'
    },
    {
      step: '05',
      title: 'Visa Collection',
      description: 'Secure collection and delivery of your approved visa documents.',
      icon: 'fas fa-check-circle'
    }
  ];

  return (
    <section className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
            Simple 5-Step Process
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Our streamlined process ensures your visa application is handled efficiently and professionally.
          </p>
        </motion.div>

        <div className="relative">
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-green-400 to-blue-600 hidden lg:block"></div>
          
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className={`relative flex items-center mb-12 ${
                index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
              }`}
            >
              <div className={`w-full lg:w-5/12 ${index % 2 === 0 ? 'lg:pr-12' : 'lg:pl-12'}`}>
                <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg">
                  <div className="flex items-center mb-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-r from-green-500 to-blue-600 text-white rounded-full flex items-center justify-center mr-4">
                      <i className={step.icon}></i>
                    </div>
                    <div>
                      <span className="text-sm font-semibold text-green-600 dark:text-green-400">Step {step.step}</span>
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white">{step.title}</h3>
                    </div>
                  </div>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">{step.description}</p>
                </div>
              </div>
              
              <div className="absolute left-1/2 transform -translate-x-1/2 w-8 h-8 bg-gradient-to-r from-green-500 to-blue-600 text-white rounded-full flex items-center justify-center font-bold text-sm hidden lg:flex">
                {step.step}
              </div>
              
              <div className="w-full lg:w-5/12"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const CTASection: React.FC = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="py-20 bg-gradient-to-r from-green-600 via-teal-600 to-blue-600 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <h2 className="text-4xl font-bold mb-6">
            Start Your Visa Application Today
          </h2>
          <p className="text-xl mb-8 max-w-3xl mx-auto opacity-90">
            Don't let visa complications delay your travel plans. Our expert team is ready to guide you through every step of the process.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-white text-green-600 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-all duration-300 shadow-xl"
            >
              Apply for Visa
              <i className="fas fa-passport ml-2"></i>
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 border-2 border-white text-white rounded-lg font-semibold text-lg hover:bg-white hover:text-green-600 transition-all duration-300"
            >
              Free Consultation
              <i className="fas fa-phone ml-2"></i>
            </motion.button>
          </div>
          
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {[
              { icon: 'fab fa-cc-visa', text: 'Visa Accepted' },
              { icon: 'fab fa-cc-mastercard', text: 'Mastercard Accepted' },
              { icon: 'fas fa-shield-alt', text: 'Secure Payments' },
              { icon: 'fas fa-clock', text: 'Fast Processing' }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                className="text-center"
              >
                <div className="text-3xl mb-2 opacity-80">
                  <i className={item.icon}></i>
                </div>
                <p className="text-sm opacity-90">{item.text}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default VisaTravel;