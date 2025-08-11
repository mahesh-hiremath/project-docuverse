import React from 'react';
import { motion } from 'framer-motion';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import Breadcrumb from '../../components/Breadcrumb';

const CloudLabs: React.FC = () => {
  return (
    <div className="bg-white dark:bg-gray-900 min-h-screen pt-20">
      <HeroSection />
      <ContentSection />
      <LabsSection />
      <PricingSection />
      <CTASection />
    </div>
  );
};

const HeroSection: React.FC = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-indigo-600 via-blue-600 to-cyan-700 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-black opacity-20"></div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumb 
          items={[
            { label: 'Home', href: '/' },
            { label: 'Services', href: '/#services' },
            { label: 'Cloud Labs' }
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
            <i className="fas fa-cloud text-4xl"></i>
          </motion.div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Cloud Labs
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto opacity-90">
            Virtual training environments with detailed VM specifications, flexible pricing, and easy booking process for hands-on learning.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white text-indigo-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-all duration-300 shadow-xl"
            onClick={() => document.getElementById('labs')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Explore Labs
            <i className="fas fa-desktop ml-2"></i>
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
              Hands-On Learning Environments
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
              Access enterprise-grade cloud infrastructure for training and development. Our virtual labs provide realistic environments for learning cutting-edge technologies without the overhead of physical hardware.
            </p>
            <div className="grid grid-cols-2 gap-6">
              {[
                { icon: 'fas fa-server', title: 'Enterprise Grade', desc: 'Production-level infrastructure' },
                { icon: 'fas fa-clock', title: '24/7 Access', desc: 'Available anytime, anywhere' },
                { icon: 'fas fa-sync-alt', title: 'Auto Reset', desc: 'Fresh environment each session' },
                { icon: 'fas fa-shield-alt', title: 'Secure Labs', desc: 'Isolated and protected' }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isVisible ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="text-center p-4 bg-gray-50 dark:bg-gray-800 rounded-lg"
                >
                  <div className="text-indigo-600 dark:text-indigo-400 text-2xl mb-2">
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
            className="bg-gradient-to-br from-indigo-50 to-blue-50 dark:from-gray-800 dark:to-gray-700 p-8 rounded-2xl"
          >
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Lab Features</h3>
            <div className="space-y-4">
              {[
                'Pre-configured virtual machines for various technologies',
                'Snapshot and restore capabilities for experimentation',
                'High-performance computing resources on demand',
                'Integration with popular learning platforms',
                'Real-time collaboration tools for team training',
                'Comprehensive logging and monitoring tools',
                'Custom lab environment configuration'
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -30 }}
                  animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="flex items-center space-x-3"
                >
                  <div className="w-2 h-2 bg-gradient-to-r from-indigo-600 to-blue-600 rounded-full"></div>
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

const LabsSection: React.FC = () => {
  const { ref, isVisible } = useScrollAnimation();

  const labCategories = [
    {
      title: 'Cloud Platforms',
      description: 'Hands-on experience with major cloud providers',
      icon: 'fas fa-cloud',
      color: 'from-blue-500 to-blue-600',
      labs: [
        { name: 'AWS Solution Architecture', specs: '4 vCPU, 16GB RAM, 100GB SSD', duration: '8 hours', price: '₹2,499' },
        { name: 'Azure DevOps Pipeline', specs: '2 vCPU, 8GB RAM, 50GB SSD', duration: '6 hours', price: '₹1,899' },
        { name: 'Google Cloud ML/AI', specs: '8 vCPU, 32GB RAM, 200GB SSD', duration: '12 hours', price: '₹3,999' },
        { name: 'Multi-Cloud Architecture', specs: '6 vCPU, 24GB RAM, 150GB SSD', duration: '10 hours', price: '₹3,499' }
      ]
    },
    {
      title: 'DevOps & Automation',
      description: 'CI/CD, containerization, and infrastructure as code',
      icon: 'fas fa-cogs',
      color: 'from-green-500 to-green-600',
      labs: [
        { name: 'Docker & Kubernetes', specs: '4 vCPU, 16GB RAM, 100GB SSD', duration: '8 hours', price: '₹2,299' },
        { name: 'Jenkins CI/CD Pipeline', specs: '2 vCPU, 8GB RAM, 50GB SSD', duration: '6 hours', price: '₹1,799' },
        { name: 'Terraform Infrastructure', specs: '4 vCPU, 12GB RAM, 75GB SSD', duration: '8 hours', price: '₹2,199' },
        { name: 'Ansible Configuration', specs: '2 vCPU, 8GB RAM, 40GB SSD', duration: '6 hours', price: '₹1,699' }
      ]
    },
    {
      title: 'Cybersecurity',
      description: 'Security testing, penetration testing, and forensics',
      icon: 'fas fa-shield-alt',
      color: 'from-red-500 to-red-600',
      labs: [
        { name: 'Penetration Testing', specs: '4 vCPU, 16GB RAM, 100GB SSD', duration: '10 hours', price: '₹2,899' },
        { name: 'Digital Forensics', specs: '8 vCPU, 32GB RAM, 500GB SSD', duration: '12 hours', price: '₹4,499' },
        { name: 'Network Security', specs: '6 vCPU, 20GB RAM, 150GB SSD', duration: '10 hours', price: '₹3,299' },
        { name: 'Web Application Security', specs: '4 vCPU, 12GB RAM, 75GB SSD', duration: '8 hours', price: '₹2,599' }
      ]
    },
    {
      title: 'Data Science & AI',
      description: 'Machine learning, data analytics, and AI model training',
      icon: 'fas fa-brain',
      color: 'from-purple-500 to-purple-600',
      labs: [
        { name: 'Python Machine Learning', specs: '8 vCPU, 32GB RAM, 200GB SSD', duration: '12 hours', price: '₹3,799' },
        { name: 'Deep Learning with TensorFlow', specs: '16 vCPU, 64GB RAM, 500GB SSD', duration: '16 hours', price: '₹6,999' },
        { name: 'Big Data Analytics', specs: '12 vCPU, 48GB RAM, 300GB SSD', duration: '14 hours', price: '₹5,499' },
        { name: 'AI Model Deployment', specs: '6 vCPU, 24GB RAM, 150GB SSD', duration: '10 hours', price: '₹3,299' }
      ]
    },
    {
      title: 'Programming & Development',
      description: 'Full-stack development environments and frameworks',
      icon: 'fas fa-code',
      color: 'from-yellow-500 to-orange-500',
      labs: [
        { name: 'MEAN Stack Development', specs: '4 vCPU, 16GB RAM, 100GB SSD', duration: '8 hours', price: '₹2,199' },
        { name: 'React & Node.js', specs: '4 vCPU, 12GB RAM, 75GB SSD', duration: '8 hours', price: '₹1,999' },
        { name: 'Python Django Framework', specs: '2 vCPU, 8GB RAM, 50GB SSD', duration: '6 hours', price: '₹1,699' },
        { name: 'Java Spring Boot', specs: '4 vCPU, 16GB RAM, 100GB SSD', duration: '8 hours', price: '₹2,099' }
      ]
    },
    {
      title: 'Database Administration',
      description: 'Database management, optimization, and administration',
      icon: 'fas fa-database',
      color: 'from-teal-500 to-teal-600',
      labs: [
        { name: 'MySQL Database Admin', specs: '4 vCPU, 16GB RAM, 200GB SSD', duration: '8 hours', price: '₹2,299' },
        { name: 'MongoDB Operations', specs: '4 vCPU, 12GB RAM, 150GB SSD', duration: '8 hours', price: '₹2,199' },
        { name: 'PostgreSQL Advanced', specs: '6 vCPU, 20GB RAM, 200GB SSD', duration: '10 hours', price: '₹2,799' },
        { name: 'Redis & Caching', specs: '2 vCPU, 8GB RAM, 50GB SSD', duration: '6 hours', price: '₹1,599' }
      ]
    }
  ];

  return (
    <section id="labs" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
            Comprehensive Lab Environment Catalog
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Choose from our extensive collection of pre-configured lab environments designed for various technology domains and skill levels.
          </p>
        </motion.div>

        <div className="space-y-12">
          {labCategories.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              initial={{ opacity: 0, y: 50 }}
              animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.8, delay: categoryIndex * 0.1 }}
              className="bg-white dark:bg-gray-700 rounded-xl p-8 shadow-lg"
            >
              <div className="flex items-center mb-6">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={isVisible ? { scale: 1 } : { scale: 0 }}
                  transition={{ duration: 0.6, delay: categoryIndex * 0.1 + 0.3 }}
                  className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r ${category.color} text-white rounded-lg mr-4`}
                >
                  <i className={`${category.icon} text-2xl`}></i>
                </motion.div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{category.title}</h3>
                  <p className="text-gray-600 dark:text-gray-300">{category.description}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {category.labs.map((lab, labIndex) => (
                  <motion.div
                    key={labIndex}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                    transition={{ duration: 0.4, delay: categoryIndex * 0.1 + labIndex * 0.05 + 0.5 }}
                    className="bg-gray-50 dark:bg-gray-600 rounded-lg p-6 hover:shadow-md transition-all duration-300"
                  >
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-3">{lab.name}</h4>
                    <div className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
                      <div className="flex items-center">
                        <i className="fas fa-server mr-2"></i>
                        <span>Specs: {lab.specs}</span>
                      </div>
                      <div className="flex items-center">
                        <i className="fas fa-clock mr-2"></i>
                        <span>Duration: {lab.duration}</span>
                      </div>
                      <div className="flex items-center justify-between mt-4">
                        <span className="font-bold text-lg text-indigo-600 dark:text-indigo-400">{lab.price}</span>
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-indigo-700 transition-colors"
                        >
                          Book Lab
                        </motion.button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const PricingSection: React.FC = () => {
  const { ref, isVisible } = useScrollAnimation();

  const pricingTiers = [
    {
      name: 'Basic',
      description: 'Perfect for individual learners',
      hourlyRate: '₹199',
      features: [
        'Standard VM configurations',
        'Up to 8 hours lab access',
        'Basic support via email',
        'Standard reset frequency',
        'Community forums access'
      ],
      popular: false
    },
    {
      name: 'Professional',
      description: 'Ideal for serious practitioners',
      hourlyRate: '₹299',
      features: [
        'High-performance configurations',
        'Up to 16 hours lab access',
        'Priority chat support',
        'Instant environment reset',
        'Lab session recordings',
        'Custom lab configurations',
        'Progress tracking'
      ],
      popular: true
    },
    {
      name: 'Enterprise',
      description: 'Complete solution for teams',
      hourlyRate: 'Custom',
      features: [
        'Dedicated cloud resources',
        'Unlimited lab access',
        'Dedicated technical support',
        'Custom lab environments',
        'Team management dashboard',
        'Advanced analytics',
        'SLA guarantees',
        'On-site training options'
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
            Flexible Pricing Models
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Pay only for what you use with our transparent hourly pricing. Scale up or down based on your learning needs.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pricingTiers.map((tier, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isVisible ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className={`relative bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg ${
                tier.popular ? 'ring-2 ring-indigo-500 transform scale-105' : ''
              }`}
            >
              {tier.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-gradient-to-r from-indigo-600 to-blue-600 text-white px-4 py-2 rounded-full text-sm font-semibold">
                    Most Popular
                  </span>
                </div>
              )}
              
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{tier.name}</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">{tier.description}</p>
                <div className="mb-4">
                  <span className="text-4xl font-bold text-gray-900 dark:text-white">{tier.hourlyRate}</span>
                  {tier.hourlyRate !== 'Custom' && <span className="text-gray-600 dark:text-gray-300 ml-1">/hour</span>}
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                {tier.features.map((feature, featureIndex) => (
                  <motion.li
                    key={featureIndex}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                    transition={{ duration: 0.4, delay: index * 0.1 + featureIndex * 0.05 + 0.3 }}
                    className="flex items-center space-x-3"
                  >
                    <i className="fas fa-check text-indigo-500"></i>
                    <span className="text-gray-700 dark:text-gray-300">{feature}</span>
                  </motion.li>
                ))}
              </ul>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`w-full py-4 rounded-lg font-semibold text-lg transition-all duration-300 ${
                  tier.popular
                    ? 'bg-gradient-to-r from-indigo-600 to-blue-600 text-white hover:shadow-xl'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-600'
                }`}
              >
                {index === 2 ? 'Contact Sales' : 'Get Started'}
              </motion.button>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-16 text-center bg-gray-50 dark:bg-gray-800 rounded-xl p-8"
        >
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Volume Discounts Available</h3>
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            Save more with our volume discount tiers. Perfect for educational institutions and corporate training programs.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { hours: '50-100 hours', discount: '10% OFF', color: 'text-green-600' },
              { hours: '100-500 hours', discount: '20% OFF', color: 'text-blue-600' },
              { hours: '500+ hours', discount: '30% OFF', color: 'text-purple-600' }
            ].map((tier, index) => (
              <div key={index} className="text-center">
                <div className={`text-2xl font-bold ${tier.color} dark:opacity-90`}>{tier.discount}</div>
                <div className="text-gray-600 dark:text-gray-300">{tier.hours}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const CTASection: React.FC = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="py-20 bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-600 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <h2 className="text-4xl font-bold mb-6">
            Start Your Hands-On Learning Journey
          </h2>
          <p className="text-xl mb-8 max-w-3xl mx-auto opacity-90">
            Experience the power of cloud-based learning environments. Book your first lab session and discover why thousands of professionals choose our platform.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-white text-indigo-600 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-all duration-300 shadow-xl"
            >
              Book Your First Lab
              <i className="fas fa-rocket ml-2"></i>
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 border-2 border-white text-white rounded-lg font-semibold text-lg hover:bg-white hover:text-indigo-600 transition-all duration-300"
            >
              Free Trial
              <i className="fas fa-play ml-2"></i>
            </motion.button>
          </div>
          
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {[
              { icon: 'fas fa-bolt', text: 'Instant Setup' },
              { icon: 'fas fa-sync-alt', text: 'Auto Reset' },
              { icon: 'fas fa-shield-alt', text: 'Secure Environment' },
              { icon: 'fas fa-headset', text: 'Technical Support' }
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

export default CloudLabs;