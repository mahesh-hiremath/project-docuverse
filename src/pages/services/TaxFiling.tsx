import React from 'react';
import { motion } from 'framer-motion';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import Breadcrumb from '../../components/Breadcrumb';

const TaxFiling: React.FC = () => {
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
    <section className="py-20 bg-gradient-to-br from-red-600 via-pink-600 to-purple-700 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-black opacity-20"></div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumb 
          items={[
            { label: 'Home', href: '/' },
            { label: 'Services', href: '/#services' },
            { label: 'Tax Filing' }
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
            <i className="fas fa-calculator text-4xl"></i>
          </motion.div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Tax Filing Services
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto opacity-90">
            ITR, GST, TDS returns with ClearTax integration and expert support for accurate tax compliance and maximum refunds.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white text-red-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-all duration-300 shadow-xl"
            onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
          >
            File Your Taxes
            <i className="fas fa-file-invoice ml-2"></i>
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
              Stress-Free Tax Management
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
              Navigate complex tax regulations with confidence. Our comprehensive tax filing services ensure accurate returns, maximum refunds, and full compliance with Indian tax laws for individuals and businesses.
            </p>
            <div className="grid grid-cols-2 gap-6">
              {[
                { icon: 'fas fa-calculator', title: 'Max Refunds', desc: 'Optimize your tax savings' },
                { icon: 'fas fa-shield-alt', title: 'Error-Free', desc: 'Accurate filing guaranteed' },
                { icon: 'fas fa-clock', title: 'Fast Process', desc: 'Quick turnaround time' },
                { icon: 'fas fa-user-tie', title: 'Expert Support', desc: 'CA-assisted filing' }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isVisible ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="text-center p-4 bg-gray-50 dark:bg-gray-800 rounded-lg"
                >
                  <div className="text-red-600 dark:text-red-400 text-2xl mb-2">
                    <i className={item.icon}></i>
                  </div>
                  <div className="font-bold text-gray-900 dark:text-white text-sm">{item.title}</div>
                  <div className="text-xs text-gray-600 dark:text-gray-300">{item.desc}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-gradient-to-br from-red-50 to-pink-50 dark:from-gray-800 dark:to-gray-700 p-8 rounded-2xl"
          >
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Why Choose Our Tax Services?</h3>
            <div className="space-y-4">
              {[
                'Certified Chartered Accountants on staff',
                'ClearTax platform integration for seamless filing',
                'Maximum deduction identification and optimization',
                'Real-time status tracking and updates',
                'Complete audit trail and documentation',
                'Multi-year tax planning and advice',
                'E-filing with digital signature facility'
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -30 }}
                  animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="flex items-center space-x-3"
                >
                  <div className="w-2 h-2 bg-gradient-to-r from-red-600 to-pink-600 rounded-full"></div>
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

  const taxServices = [
    {
      title: 'Income Tax Returns (ITR)',
      description: 'Complete ITR filing for individuals and businesses with maximum refund optimization.',
      icon: 'fas fa-file-invoice',
      color: 'from-red-500 to-red-600',
      features: [
        'ITR-1 to ITR-7 all forms supported',
        'Salary, business, and capital gains',
        'Maximum deduction calculations',
        'E-verification and e-filing',
        'Refund status tracking'
      ],
      pricing: 'Starting from ₹499'
    },
    {
      title: 'GST Returns',
      description: 'Monthly, quarterly, and annual GST return filing with compliance management.',
      icon: 'fas fa-percent',
      color: 'from-blue-500 to-blue-600',
      features: [
        'GSTR-1, GSTR-3B, GSTR-9 filing',
        'Input tax credit optimization',
        'E-way bill management',
        'GST reconciliation services',
        'Penalty avoidance strategies'
      ],
      pricing: 'Starting from ₹999'
    },
    {
      title: 'TDS Returns',
      description: 'TDS return preparation and filing with compliance verification.',
      icon: 'fas fa-cut',
      color: 'from-green-500 to-green-600',
      features: [
        'TDS return forms 24Q, 26Q, 27Q',
        'TDS certificate generation',
        'Correction and revision services',
        'Challan verification',
        'Compliance reporting'
      ],
      pricing: 'Starting from ₹799'
    },
    {
      title: 'Business Tax Services',
      description: 'Comprehensive tax solutions for businesses including partnerships and corporations.',
      icon: 'fas fa-building',
      color: 'from-purple-500 to-purple-600',
      features: [
        'Corporate tax return filing',
        'Partnership and LLP returns',
        'Transfer pricing documentation',
        'Tax audit and assessments',
        'Appeal and litigation support'
      ],
      pricing: 'Starting from ₹2,999'
    },
    {
      title: 'Tax Planning',
      description: 'Strategic tax planning to minimize liability and maximize savings.',
      icon: 'fas fa-chart-line',
      color: 'from-yellow-500 to-orange-500',
      features: [
        'Annual tax planning consultation',
        'Investment advisory for tax savings',
        'Retirement planning strategies',
        'Estate and succession planning',
        'Multi-year tax optimization'
      ],
      pricing: 'Starting from ₹1,999'
    },
    {
      title: 'Tax Consultation',
      description: 'Expert advice on complex tax matters and compliance requirements.',
      icon: 'fas fa-comments',
      color: 'from-teal-500 to-teal-600',
      features: [
        'One-on-one CA consultation',
        'Tax notice response assistance',
        'Compliance review and audit',
        'International tax advisory',
        'Tax structure optimization'
      ],
      pricing: 'Starting from ₹1,499'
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
            Comprehensive Tax Solutions
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            From individual tax returns to complex business filings, we provide end-to-end tax services with expert guidance.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {taxServices.map((service, index) => (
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
                className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r ${service.color} text-white rounded-lg mb-6`}
              >
                <i className={`${service.icon} text-2xl`}></i>
              </motion.div>
              
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                {service.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4 text-sm leading-relaxed">
                {service.description}
              </p>
              
              <ul className="space-y-2 mb-6">
                {service.features.map((feature, featureIndex) => (
                  <motion.li
                    key={featureIndex}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                    transition={{ duration: 0.4, delay: index * 0.1 + featureIndex * 0.05 + 0.5 }}
                    className="flex items-center space-x-3 text-sm"
                  >
                    <i className="fas fa-check text-green-500 text-xs"></i>
                    <span className="text-gray-700 dark:text-gray-300">{feature}</span>
                  </motion.li>
                ))}
              </ul>

              <div className="border-t border-gray-200 dark:border-gray-600 pt-4">
                <div className="flex justify-between items-center mb-4">
                  <span className="font-bold text-lg text-red-600 dark:text-red-400">{service.pricing}</span>
                </div>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-gray-100 dark:bg-gray-600 text-gray-900 dark:text-white py-2 rounded-lg font-semibold hover:bg-gray-200 dark:hover:bg-gray-500 transition-colors"
                >
                  Get Started
                </motion.button>
              </div>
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
      title: 'Document Collection',
      description: 'Upload your tax documents through our secure portal or provide them during consultation.',
      icon: 'fas fa-folder-open'
    },
    {
      step: '02',
      title: 'Expert Review',
      description: 'Our certified CAs review your documents and identify all applicable deductions and exemptions.',
      icon: 'fas fa-user-tie'
    },
    {
      step: '03',
      title: 'Return Preparation',
      description: 'We prepare your tax returns with maximum accuracy and optimization for refunds.',
      icon: 'fas fa-edit'
    },
    {
      step: '04',
      title: 'Client Approval',
      description: 'Review the prepared returns and approve them before filing with tax authorities.',
      icon: 'fas fa-check-circle'
    },
    {
      step: '05',
      title: 'E-Filing & Tracking',
      description: 'Electronic filing with real-time status updates and refund tracking throughout the process.',
      icon: 'fas fa-paper-plane'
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
            Our streamlined process ensures accurate tax filing with maximum refunds and complete compliance.
          </p>
        </motion.div>

        <div className="relative">
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-red-400 to-pink-600 hidden lg:block"></div>
          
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
                    <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-r from-red-500 to-pink-600 text-white rounded-full flex items-center justify-center mr-4">
                      <i className={step.icon}></i>
                    </div>
                    <div>
                      <span className="text-sm font-semibold text-red-600 dark:text-red-400">Step {step.step}</span>
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white">{step.title}</h3>
                    </div>
                  </div>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">{step.description}</p>
                </div>
              </div>
              
              <div className="absolute left-1/2 transform -translate-x-1/2 w-8 h-8 bg-gradient-to-r from-red-500 to-pink-600 text-white rounded-full flex items-center justify-center font-bold text-sm hidden lg:flex">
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
    <section className="py-20 bg-gradient-to-r from-red-600 via-pink-600 to-purple-600 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <h2 className="text-4xl font-bold mb-6">
            File Your Taxes with Confidence
          </h2>
          <p className="text-xl mb-8 max-w-3xl mx-auto opacity-90">
            Don't stress about tax deadlines. Let our certified professionals handle your tax filing while you focus on what matters most to you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-white text-red-600 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-all duration-300 shadow-xl"
            >
              Start Tax Filing
              <i className="fas fa-calculator ml-2"></i>
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 border-2 border-white text-white rounded-lg font-semibold text-lg hover:bg-white hover:text-red-600 transition-all duration-300"
            >
              Free Consultation
              <i className="fas fa-phone ml-2"></i>
            </motion.button>
          </div>
          
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {[
              { icon: 'fas fa-user-tie', text: 'CA Assisted' },
              { icon: 'fas fa-shield-alt', text: 'Error-Free Filing' },
              { icon: 'fas fa-money-bill-wave', text: 'Max Refunds' },
              { icon: 'fas fa-clock', text: 'Quick Processing' }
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

export default TaxFiling;