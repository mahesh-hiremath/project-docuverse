import React from 'react';
import { motion } from 'framer-motion';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import Breadcrumb from '../../components/Breadcrumb';

const ITExamVouchers: React.FC = () => {
  return (
    <div className="bg-white dark:bg-gray-900 min-h-screen pt-20">
      <HeroSection />
      <ContentSection />
      <VouchersSection />
      <PricingSection />
      <CTASection />
    </div>
  );
};

const HeroSection: React.FC = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-purple-600 via-indigo-600 to-blue-700 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-black opacity-20"></div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumb 
          items={[
            { label: 'Home', href: '/' },
            { label: 'Services', href: '/#services' },
            { label: 'IT Exam Vouchers' }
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
            <i className="fas fa-certificate text-4xl"></i>
          </motion.div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            IT Certification Vouchers
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto opacity-90">
            Microsoft Azure, AWS, CompTIA, Google Cloud, Cisco, and VMware certification vouchers with competitive pricing and instant delivery.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white text-purple-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-all duration-300 shadow-xl"
            onClick={() => document.getElementById('vouchers')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Browse Vouchers
            <i className="fas fa-ticket-alt ml-2"></i>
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
              Advance Your IT Career
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
              Boost your professional credentials with industry-recognized IT certifications. Our comprehensive voucher service covers all major technology vendors with competitive pricing and immediate delivery.
            </p>
            <div className="grid grid-cols-2 gap-6">
              {[
                { icon: 'fas fa-bolt', title: 'Instant Delivery', desc: 'Digital vouchers delivered immediately' },
                { icon: 'fas fa-percentage', title: 'Best Prices', desc: 'Up to 40% discount on exam fees' },
                { icon: 'fas fa-calendar-check', title: 'Valid for 1 Year', desc: 'Flexible scheduling options' },
                { icon: 'fas fa-users', title: 'Bulk Discounts', desc: 'Special rates for teams' }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isVisible ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="text-center p-4 bg-gray-50 dark:bg-gray-800 rounded-lg"
                >
                  <div className="text-purple-600 dark:text-purple-400 text-2xl mb-2">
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
            className="bg-gradient-to-br from-purple-50 to-indigo-50 dark:from-gray-800 dark:to-gray-700 p-8 rounded-2xl"
          >
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Why Choose Our Vouchers?</h3>
            <div className="space-y-4">
              {[
                'Authorized reseller for all major vendors',
                'Guaranteed authentic exam vouchers',
                'Immediate digital delivery via email',
                'Comprehensive exam preparation resources',
                'Dedicated technical support team',
                'Corporate training program partnerships',
                'Volume discounts for educational institutions'
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -30 }}
                  animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="flex items-center space-x-3"
                >
                  <div className="w-2 h-2 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-full"></div>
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

const VouchersSection: React.FC = () => {
  const { ref, isVisible } = useScrollAnimation();

  const vendors = [
    {
      name: 'Microsoft Azure',
      logo: 'fab fa-microsoft',
      color: 'from-blue-500 to-blue-600',
      exams: [
        { code: 'AZ-900', name: 'Azure Fundamentals', price: '₹3,299', originalPrice: '₹4,999' },
        { code: 'AZ-104', name: 'Azure Administrator', price: '₹8,999', originalPrice: '₹12,999' },
        { code: 'AZ-204', name: 'Azure Developer', price: '₹8,999', originalPrice: '₹12,999' },
        { code: 'AZ-303', name: 'Azure Architect', price: '₹12,999', originalPrice: '₹19,999' }
      ]
    },
    {
      name: 'Amazon AWS',
      logo: 'fab fa-aws',
      color: 'from-orange-500 to-orange-600',
      exams: [
        { code: 'CLF-C01', name: 'Cloud Practitioner', price: '₹6,999', originalPrice: '₹9,999' },
        { code: 'SAA-C03', name: 'Solutions Architect', price: '₹10,999', originalPrice: '₹15,999' },
        { code: 'DVA-C01', name: 'Developer Associate', price: '₹10,999', originalPrice: '₹15,999' },
        { code: 'SCS-C01', name: 'Security Specialist', price: '₹19,999', originalPrice: '₹25,999' }
      ]
    },
    {
      name: 'Google Cloud',
      logo: 'fab fa-google',
      color: 'from-green-500 to-green-600',
      exams: [
        { code: 'GCP-CDL', name: 'Cloud Digital Leader', price: '₹6,999', originalPrice: '₹9,999' },
        { code: 'ACE', name: 'Associate Cloud Engineer', price: '₹8,999', originalPrice: '₹12,999' },
        { code: 'PCA', name: 'Professional Cloud Architect', price: '₹13,999', originalPrice: '₹19,999' },
        { code: 'PDE', name: 'Professional Data Engineer', price: '₹13,999', originalPrice: '₹19,999' }
      ]
    },
    {
      name: 'CompTIA',
      logo: 'fas fa-shield-alt',
      color: 'from-red-500 to-red-600',
      exams: [
        { code: 'A+', name: 'Core 1 & Core 2', price: '₹17,999', originalPrice: '₹25,999' },
        { code: 'Network+', name: 'Networking', price: '₹21,999', originalPrice: '₹32,999' },
        { code: 'Security+', name: 'Security Fundamentals', price: '₹21,999', originalPrice: '₹32,999' },
        { code: 'CySA+', name: 'Cybersecurity Analyst', price: '₹22,999', originalPrice: '₹35,999' }
      ]
    },
    {
      name: 'Cisco',
      logo: 'fas fa-network-wired',
      color: 'from-blue-600 to-blue-700',
      exams: [
        { code: 'CCNA', name: 'Routing & Switching', price: '₹19,999', originalPrice: '₹29,999' },
        { code: 'CCNP', name: 'Professional Level', price: '₹25,999', originalPrice: '₹39,999' },
        { code: 'CCIE', name: 'Expert Level', price: '₹99,999', originalPrice: '₹150,000' },
        { code: 'DevNet', name: 'Network Programmability', price: '₹19,999', originalPrice: '₹29,999' }
      ]
    },
    {
      name: 'VMware',
      logo: 'fas fa-server',
      color: 'from-gray-500 to-gray-600',
      exams: [
        { code: 'VCP-DCV', name: 'Data Center Virtualization', price: '₹15,999', originalPrice: '₹24,999' },
        { code: 'VCAP', name: 'Advanced Professional', price: '₹29,999', originalPrice: '₹49,999' },
        { code: 'VCDX', name: 'Expert Level Design', price: '₹149,999', originalPrice: '₹200,000' },
        { code: 'VCP-CMA', name: 'Cloud Management', price: '₹15,999', originalPrice: '₹24,999' }
      ]
    }
  ];

  return (
    <section id="vouchers" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
            Popular Certification Vouchers
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Choose from our extensive collection of certification vouchers with guaranteed authenticity and best market prices.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {vendors.map((vendor, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="bg-white dark:bg-gray-700 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <div className="flex items-center mb-6">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={isVisible ? { scale: 1 } : { scale: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 + 0.3 }}
                  className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r ${vendor.color} text-white rounded-lg mr-4`}
                >
                  <i className={`${vendor.logo} text-2xl`}></i>
                </motion.div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{vendor.name}</h3>
                  <p className="text-gray-600 dark:text-gray-300">Certification Vouchers</p>
                </div>
              </div>

              <div className="space-y-4">
                {vendor.exams.map((exam, examIndex) => (
                  <motion.div
                    key={examIndex}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                    transition={{ duration: 0.4, delay: index * 0.1 + examIndex * 0.05 + 0.5 }}
                    className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-600 rounded-lg"
                  >
                    <div>
                      <div className="font-semibold text-gray-900 dark:text-white">{exam.code}</div>
                      <div className="text-sm text-gray-600 dark:text-gray-300">{exam.name}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-lg text-green-600 dark:text-green-400">{exam.price}</div>
                      <div className="text-sm text-gray-500 line-through">{exam.originalPrice}</div>
                    </div>
                  </motion.div>
                ))}
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full mt-6 bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-3 rounded-lg font-semibold hover:shadow-lg transition-all duration-300"
              >
                View All {vendor.name} Vouchers
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const PricingSection: React.FC = () => {
  const { ref, isVisible } = useScrollAnimation();

  const packages = [
    {
      name: 'Individual',
      description: 'Perfect for personal certification goals',
      features: [
        'Single exam voucher',
        'Instant digital delivery',
        'Email support',
        '1-year validity',
        'Exam scheduling assistance'
      ],
      highlight: false
    },
    {
      name: 'Professional Bundle',
      description: 'Best value for career advancement',
      features: [
        '3 exam vouchers (mix & match)',
        'Priority support',
        'Free exam retake voucher',
        'Study material access',
        'Certification roadmap consultation',
        '10% additional discount'
      ],
      highlight: true
    },
    {
      name: 'Corporate Training',
      description: 'Comprehensive solution for teams',
      features: [
        'Volume discounts (10+ vouchers)',
        'Dedicated account manager',
        'Custom billing & invoicing',
        'Training progress tracking',
        'Team performance analytics',
        'Priority customer support',
        'Custom certification paths'
      ],
      highlight: false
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
            Flexible Pricing Options
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Whether you're an individual professional or managing a team, we have the right package for your certification needs.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {packages.map((pkg, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isVisible ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className={`relative bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg ${
                pkg.highlight ? 'ring-2 ring-purple-500 transform scale-105' : ''
              }`}
            >
              {pkg.highlight && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-4 py-2 rounded-full text-sm font-semibold">
                    Most Popular
                  </span>
                </div>
              )}
              
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{pkg.name}</h3>
                <p className="text-gray-600 dark:text-gray-300">{pkg.description}</p>
              </div>

              <ul className="space-y-4 mb-8">
                {pkg.features.map((feature, featureIndex) => (
                  <motion.li
                    key={featureIndex}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                    transition={{ duration: 0.4, delay: index * 0.1 + featureIndex * 0.05 + 0.3 }}
                    className="flex items-center space-x-3"
                  >
                    <i className="fas fa-check text-purple-500"></i>
                    <span className="text-gray-700 dark:text-gray-300">{feature}</span>
                  </motion.li>
                ))}
              </ul>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`w-full py-4 rounded-lg font-semibold text-lg transition-all duration-300 ${
                  pkg.highlight
                    ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white hover:shadow-xl'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-600'
                }`}
              >
                {index === 2 ? 'Contact Sales' : 'Get Started'}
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
    <section className="py-20 bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <h2 className="text-4xl font-bold mb-6">
            Boost Your Career with IT Certifications
          </h2>
          <p className="text-xl mb-8 max-w-3xl mx-auto opacity-90">
            Don't let high exam costs hold you back. Get authentic certification vouchers at unbeatable prices and advance your IT career today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-white text-purple-600 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-all duration-300 shadow-xl"
            >
              Browse All Vouchers
              <i className="fas fa-certificate ml-2"></i>
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 border-2 border-white text-white rounded-lg font-semibold text-lg hover:bg-white hover:text-purple-600 transition-all duration-300"
            >
              Bulk Purchase
              <i className="fas fa-users ml-2"></i>
            </motion.button>
          </div>
          
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {[
              { icon: 'fas fa-bolt', text: 'Instant Delivery' },
              { icon: 'fas fa-shield-alt', text: 'Authorized Reseller' },
              { icon: 'fas fa-percentage', text: 'Best Prices' },
              { icon: 'fas fa-headset', text: '24/7 Support' }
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

export default ITExamVouchers;