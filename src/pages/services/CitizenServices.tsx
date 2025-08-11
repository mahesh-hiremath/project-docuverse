import React from 'react';
import { motion } from 'framer-motion';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import Breadcrumb from '../../components/Breadcrumb';

const CitizenServices: React.FC = () => {
  return (
    <div className="bg-white dark:bg-gray-900 min-h-screen pt-20">
      <HeroSection />
      <ContentSection />
      <FeaturesSection />
      <PricingSection />
      <CTASection />
    </div>
  );
};

const HeroSection: React.FC = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-blue-600 via-blue-700 to-purple-800 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-black opacity-20"></div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumb 
          items={[
            { label: 'Home', href: '/' },
            { label: 'Services', href: '/#services' },
            { label: 'Citizen Services' }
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
            <i className="fas fa-id-card text-4xl"></i>
          </motion.div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Citizen Services
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto opacity-90">
            Comprehensive Aadhaar, PAN, utility payments, certificates, and Digital Seva integration for seamless government service access.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-all duration-300 shadow-xl"
            onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Explore Services
            <i className="fas fa-arrow-down ml-2"></i>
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
              Streamlined Government Services
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
              Access all essential government services through our unified platform. From Aadhaar updates to PAN card services, utility bill payments, and certificate applications - everything you need in one secure location.
            </p>
            <div className="space-y-4">
              {[
                'Aadhaar card services and updates',
                'PAN card application and corrections',
                'Utility bill payments (electricity, water, gas)',
                'Birth, death, and marriage certificates',
                'Digital Seva Kendra integration',
                'Passport application assistance',
                'Driving license services',
                'Property registration support'
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -30 }}
                  animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="flex items-center space-x-3"
                >
                  <div className="w-2 h-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full"></div>
                  <span className="text-gray-700 dark:text-gray-300">{item}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-700 p-8 rounded-2xl"
          >
            <div className="space-y-6">
              {[
                { icon: 'fas fa-clock', title: 'Fast Processing', desc: 'Most services completed within 24-48 hours' },
                { icon: 'fas fa-shield-alt', title: 'Secure Platform', desc: 'Government-grade security for all transactions' },
                { icon: 'fas fa-mobile-alt', title: 'Mobile Friendly', desc: 'Access services from any device, anywhere' },
                { icon: 'fas fa-headset', title: 'Expert Support', desc: '24/7 assistance for all government services' }
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isVisible ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                  className="flex items-center space-x-4"
                >
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg flex items-center justify-center">
                    <i className={feature.icon}></i>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">{feature.title}</h4>
                    <p className="text-gray-600 dark:text-gray-300 text-sm">{feature.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const FeaturesSection: React.FC = () => {
  const { ref, isVisible } = useScrollAnimation();

  const features = [
    {
      icon: 'fas fa-id-card',
      title: 'Aadhaar Services',
      description: 'Complete Aadhaar card services including new applications, updates, and corrections with real-time status tracking.',
      items: ['New Aadhaar enrollment', 'Demographic updates', 'Biometric updates', 'Aadhaar download']
    },
    {
      icon: 'fas fa-credit-card',
      title: 'PAN Card Services',
      description: 'Hassle-free PAN card applications and modifications with quick processing and home delivery options.',
      items: ['New PAN application', 'PAN corrections', 'Duplicate PAN card', 'PAN status tracking']
    },
    {
      icon: 'fas fa-receipt',
      title: 'Utility Payments',
      description: 'Pay all your utility bills in one place with instant confirmation and digital receipts.',
      items: ['Electricity bills', 'Water bills', 'Gas connections', 'Telecom services']
    },
    {
      icon: 'fas fa-certificate',
      title: 'Certificates',
      description: 'Apply for essential certificates with minimal documentation and fast processing times.',
      items: ['Birth certificates', 'Death certificates', 'Marriage certificates', 'Income certificates']
    },
    {
      icon: 'fas fa-passport',
      title: 'Travel Documents',
      description: 'Complete passport application assistance with appointment booking and document verification.',
      items: ['Passport applications', 'Passport renewal', 'Police verification', 'Status tracking']
    },
    {
      icon: 'fas fa-car',
      title: 'Vehicle Services',
      description: 'Comprehensive vehicle-related services from license applications to registration transfers.',
      items: ['Driving license', 'Vehicle registration', 'RC transfer', 'Fitness certificates']
    }
  ];

  return (
    <section id="features" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
            Complete Citizen Service Portfolio
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Everything you need for government services, all in one secure and efficient platform.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="bg-white dark:bg-gray-700 rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={isVisible ? { scale: 1 } : { scale: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 + 0.3 }}
                className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg mb-6"
              >
                <i className={`${feature.icon} text-2xl`}></i>
              </motion.div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                {feature.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                {feature.description}
              </p>
              <ul className="space-y-2">
                {feature.items.map((item, itemIndex) => (
                  <motion.li
                    key={itemIndex}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                    transition={{ duration: 0.4, delay: index * 0.1 + itemIndex * 0.05 + 0.5 }}
                    className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-300"
                  >
                    <i className="fas fa-check text-green-500 text-xs"></i>
                    <span>{item}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const PricingSection: React.FC = () => {
  const { ref, isVisible } = useScrollAnimation();

  const pricingPlans = [
    {
      name: 'Individual',
      price: '₹99',
      period: 'per service',
      description: 'Perfect for personal document needs',
      features: [
        'Single service access',
        'Standard processing time',
        'Email support',
        'Document tracking',
        'Mobile app access'
      ],
      popular: false
    },
    {
      name: 'Family Pack',
      price: '₹499',
      period: 'per month',
      description: 'Ideal for family document management',
      features: [
        'Unlimited services',
        'Priority processing',
        'Phone & chat support',
        'Family member management',
        'Document storage',
        'Reminder notifications'
      ],
      popular: true
    },
    {
      name: 'Business',
      price: '₹2,999',
      period: 'per month',
      description: 'Comprehensive solution for businesses',
      features: [
        'Bulk processing',
        'Dedicated account manager',
        '24/7 priority support',
        'API integration',
        'Custom reporting',
        'Compliance management',
        'Multi-user access'
      ],
      popular: false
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
            Transparent Pricing
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Choose the plan that best fits your citizen service needs. No hidden fees, no surprises.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pricingPlans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isVisible ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className={`relative bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg ${
                plan.popular ? 'ring-2 ring-blue-500 transform scale-105' : ''
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-full text-sm font-semibold">
                    Most Popular
                  </span>
                </div>
              )}
              
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{plan.name}</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">{plan.description}</p>
                <div className="mb-4">
                  <span className="text-4xl font-bold text-gray-900 dark:text-white">{plan.price}</span>
                  <span className="text-gray-600 dark:text-gray-300 ml-1">/{plan.period}</span>
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <motion.li
                    key={featureIndex}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                    transition={{ duration: 0.4, delay: index * 0.1 + featureIndex * 0.05 + 0.3 }}
                    className="flex items-center space-x-3"
                  >
                    <i className="fas fa-check text-green-500"></i>
                    <span className="text-gray-700 dark:text-gray-300">{feature}</span>
                  </motion.li>
                ))}
              </ul>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`w-full py-4 rounded-lg font-semibold text-lg transition-all duration-300 ${
                  plan.popular
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:shadow-xl'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-600'
                }`}
              >
                Get Started
              </motion.button>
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
    <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <h2 className="text-4xl font-bold mb-6">
            Ready to Simplify Your Government Services?
          </h2>
          <p className="text-xl mb-8 max-w-3xl mx-auto opacity-90">
            Join thousands of satisfied customers who trust DocuVerse for their citizen service needs. Get started today and experience the convenience of digital government services.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-white text-blue-600 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-all duration-300 shadow-xl"
            >
              Start Your Application
              <i className="fas fa-arrow-right ml-2"></i>
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 border-2 border-white text-white rounded-lg font-semibold text-lg hover:bg-white hover:text-blue-600 transition-all duration-300"
            >
              Schedule Consultation
              <i className="fas fa-calendar ml-2"></i>
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CitizenServices;