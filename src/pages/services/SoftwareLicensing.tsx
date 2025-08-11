import React from 'react';
import { motion } from 'framer-motion';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import Breadcrumb from '../../components/Breadcrumb';

const SoftwareLicensing: React.FC = () => {
  return (
    <div className="bg-white dark:bg-gray-900 min-h-screen pt-20">
      <HeroSection />
      <ContentSection />
      <ProductsSection />
      <ComplianceSection />
      <CTASection />
    </div>
  );
};

const HeroSection: React.FC = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-orange-600 via-red-600 to-pink-700 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-black opacity-20"></div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumb 
          items={[
            { label: 'Home', href: '/' },
            { label: 'Services', href: '/#services' },
            { label: 'Software Licensing' }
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
            <i className="fas fa-key text-4xl"></i>
          </motion.div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Software Licensing
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto opacity-90">
            Microsoft, Adobe, VMware, Autodesk, Salesforce licensing with full compliance assurance and dedicated support.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white text-orange-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-all duration-300 shadow-xl"
            onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Browse Licenses
            <i className="fas fa-search ml-2"></i>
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
              Enterprise Software Solutions
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
              Streamline your software procurement with our comprehensive licensing solutions. We provide authentic software licenses from leading vendors with full compliance assurance and ongoing support.
            </p>
            <div className="grid grid-cols-2 gap-6">
              {[
                { icon: 'fas fa-certificate', title: 'Authentic', desc: 'Genuine licenses only' },
                { icon: 'fas fa-gavel', title: 'Compliant', desc: 'Full legal compliance' },
                { icon: 'fas fa-users', title: 'Volume Pricing', desc: 'Better rates for bulk' },
                { icon: 'fas fa-headset', title: 'Support', desc: 'Dedicated assistance' }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isVisible ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="text-center p-4 bg-gray-50 dark:bg-gray-800 rounded-lg"
                >
                  <div className="text-orange-600 dark:text-orange-400 text-2xl mb-2">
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
            className="bg-gradient-to-br from-orange-50 to-red-50 dark:from-gray-800 dark:to-gray-700 p-8 rounded-2xl"
          >
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Why Choose Our Licensing Services?</h3>
            <div className="space-y-4">
              {[
                'Authorized partner of major software vendors',
                'Competitive pricing with volume discounts',
                'Complete license compliance management',
                'Fast procurement and delivery process',
                'Dedicated account management support',
                'Software asset management consultation',
                'License optimization and cost reduction'
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -30 }}
                  animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="flex items-center space-x-3"
                >
                  <div className="w-2 h-2 bg-gradient-to-r from-orange-600 to-red-600 rounded-full"></div>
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

const ProductsSection: React.FC = () => {
  const { ref, isVisible } = useScrollAnimation();

  const vendors = [
    {
      name: 'Microsoft',
      logo: 'fab fa-microsoft',
      color: 'from-blue-500 to-blue-600',
      description: 'Complete Microsoft ecosystem solutions',
      products: [
        { name: 'Office 365 Business', description: 'Complete productivity suite', price: 'Starting from ₹399/user/month' },
        { name: 'Windows Server CAL', description: 'Client access licenses', price: 'Starting from ₹2,999/CAL' },
        { name: 'SQL Server Standard', description: 'Database management system', price: 'Starting from ₹1,99,999/core' },
        { name: 'Azure Credits', description: 'Cloud computing credits', price: 'Custom pricing available' }
      ]
    },
    {
      name: 'Adobe Creative Suite',
      logo: 'fab fa-adobe',
      color: 'from-red-500 to-pink-500',
      description: 'Creative and design software solutions',
      products: [
        { name: 'Creative Cloud All Apps', description: 'Complete creative suite', price: 'Starting from ₹1,699/month' },
        { name: 'Photoshop & Lightroom', description: 'Photography bundle', price: 'Starting from ₹999/month' },
        { name: 'Acrobat Pro DC', description: 'PDF creation and editing', price: 'Starting from ₹1,299/month' },
        { name: 'Creative Cloud Teams', description: 'Team collaboration tools', price: 'Starting from ₹2,499/user/month' }
      ]
    },
    {
      name: 'VMware',
      logo: 'fas fa-server',
      color: 'from-gray-500 to-gray-600',
      description: 'Virtualization and cloud infrastructure',
      products: [
        { name: 'vSphere Essentials', description: 'Virtualization platform', price: 'Starting from ₹4,99,999' },
        { name: 'Workstation Pro', description: 'Desktop virtualization', price: 'Starting from ₹19,999' },
        { name: 'vCenter Server', description: 'Centralized management', price: 'Starting from ₹9,99,999' },
        { name: 'Horizon VDI', description: 'Virtual desktop infrastructure', price: 'Custom pricing available' }
      ]
    },
    {
      name: 'Autodesk',
      logo: 'fas fa-drafting-compass',
      color: 'from-yellow-500 to-orange-500',
      description: 'Design and engineering software',
      products: [
        { name: 'AutoCAD', description: '2D and 3D CAD software', price: 'Starting from ₹1,59,999/year' },
        { name: 'Maya', description: '3D animation software', price: 'Starting from ₹1,59,999/year' },
        { name: 'Inventor', description: '3D mechanical design', price: 'Starting from ₹2,29,999/year' },
        { name: 'Fusion 360', description: 'Cloud-based 3D CAD/CAM', price: 'Starting from ₹49,999/year' }
      ]
    },
    {
      name: 'Salesforce',
      logo: 'fab fa-salesforce',
      color: 'from-blue-400 to-blue-600',
      description: 'Customer relationship management',
      products: [
        { name: 'Sales Cloud', description: 'Sales automation platform', price: 'Starting from ₹1,999/user/month' },
        { name: 'Service Cloud', description: 'Customer service platform', price: 'Starting from ₹2,499/user/month' },
        { name: 'Marketing Cloud', description: 'Digital marketing automation', price: 'Starting from ₹9,999/month' },
        { name: 'Commerce Cloud', description: 'E-commerce platform', price: 'Custom pricing available' }
      ]
    },
    {
      name: 'Atlassian',
      logo: 'fab fa-atlassian',
      color: 'from-blue-600 to-blue-700',
      description: 'Team collaboration and productivity',
      products: [
        { name: 'Jira Software', description: 'Project and issue tracking', price: 'Starting from ₹699/user/month' },
        { name: 'Confluence', description: 'Team workspace', price: 'Starting from ₹499/user/month' },
        { name: 'Bitbucket', description: 'Git code management', price: 'Starting from ₹299/user/month' },
        { name: 'Trello', description: 'Visual project management', price: 'Starting from ₹399/user/month' }
      ]
    }
  ];

  return (
    <section id="products" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
            Enterprise Software Catalog
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Browse our comprehensive collection of software licenses from industry-leading vendors with competitive pricing and full compliance support.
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
                  <p className="text-gray-600 dark:text-gray-300">{vendor.description}</p>
                </div>
              </div>

              <div className="space-y-4">
                {vendor.products.map((product, productIndex) => (
                  <motion.div
                    key={productIndex}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                    transition={{ duration: 0.4, delay: index * 0.1 + productIndex * 0.05 + 0.5 }}
                    className="border-l-4 border-gray-200 dark:border-gray-600 pl-4 hover:border-orange-500 dark:hover:border-orange-400 transition-colors"
                  >
                    <h4 className="font-semibold text-gray-900 dark:text-white">{product.name}</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">{product.description}</p>
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-orange-600 dark:text-orange-400">{product.price}</span>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="bg-gray-100 dark:bg-gray-600 text-gray-900 dark:text-white px-3 py-1 rounded text-sm font-semibold hover:bg-gray-200 dark:hover:bg-gray-500 transition-colors"
                      >
                        Quote
                      </motion.button>
                    </div>
                  </motion.div>
                ))}
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full mt-6 bg-gradient-to-r from-orange-600 to-red-600 text-white py-3 rounded-lg font-semibold hover:shadow-lg transition-all duration-300"
              >
                View All {vendor.name} Products
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ComplianceSection: React.FC = () => {
  const { ref, isVisible } = useScrollAnimation();

  const complianceFeatures = [
    {
      icon: 'fas fa-shield-alt',
      title: 'License Compliance',
      description: 'Ensure 100% compliance with software licensing terms and avoid costly penalties.',
      features: ['Regular compliance audits', 'License usage tracking', 'Violation prevention', 'Documentation management']
    },
    {
      icon: 'fas fa-chart-line',
      title: 'Asset Management',
      description: 'Track and optimize your software assets for maximum ROI and cost efficiency.',
      features: ['Software inventory tracking', 'Usage analytics', 'Renewal management', 'Cost optimization']
    },
    {
      icon: 'fas fa-cogs',
      title: 'Automation Tools',
      description: 'Streamline license management with automated tracking and reporting systems.',
      features: ['Automated discovery', 'Real-time monitoring', 'Alert notifications', 'Report generation']
    },
    {
      icon: 'fas fa-users',
      title: 'Expert Support',
      description: 'Get dedicated support from our software licensing experts and account managers.',
      features: ['Dedicated account manager', 'Expert consultation', 'Training and education', '24/7 technical support']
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
            Complete Compliance Management
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Beyond just providing licenses, we offer comprehensive compliance management to protect your organization from legal risks and optimize costs.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {complianceFeatures.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="bg-gray-50 dark:bg-gray-800 rounded-xl p-8 hover:shadow-lg transition-all duration-300"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={isVisible ? { scale: 1 } : { scale: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 + 0.3 }}
                className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-lg mb-6"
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
                {feature.features.map((item, itemIndex) => (
                  <motion.li
                    key={itemIndex}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                    transition={{ duration: 0.4, delay: index * 0.2 + itemIndex * 0.05 + 0.5 }}
                    className="flex items-center space-x-3"
                  >
                    <i className="fas fa-check text-orange-500 text-sm"></i>
                    <span className="text-gray-700 dark:text-gray-300 text-sm">{item}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-16 text-center bg-gradient-to-r from-orange-600 to-red-600 text-white rounded-xl p-8"
        >
          <h3 className="text-2xl font-bold mb-4">Free Compliance Audit</h3>
          <p className="text-lg mb-6 opacity-90">
            Get a comprehensive assessment of your current software licensing status and identify potential compliance risks.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white text-orange-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-all duration-300 shadow-lg"
          >
            Schedule Free Audit
            <i className="fas fa-calendar-check ml-2"></i>
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

const CTASection: React.FC = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="py-20 bg-gradient-to-r from-orange-600 via-red-600 to-pink-600 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <h2 className="text-4xl font-bold mb-6">
            Streamline Your Software Procurement
          </h2>
          <p className="text-xl mb-8 max-w-3xl mx-auto opacity-90">
            Stop worrying about software licensing complexities. Let our experts handle your software procurement and compliance needs while you focus on growing your business.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-white text-orange-600 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-all duration-300 shadow-xl"
            >
              Get Quote
              <i className="fas fa-calculator ml-2"></i>
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 border-2 border-white text-white rounded-lg font-semibold text-lg hover:bg-white hover:text-orange-600 transition-all duration-300"
            >
              Speak to Expert
              <i className="fas fa-phone ml-2"></i>
            </motion.button>
          </div>
          
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {[
              { icon: 'fas fa-certificate', text: 'Authorized Partner' },
              { icon: 'fas fa-shield-alt', text: 'Compliance Assured' },
              { icon: 'fas fa-percentage', text: 'Volume Discounts' },
              { icon: 'fas fa-headset', text: 'Expert Support' }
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

export default SoftwareLicensing;