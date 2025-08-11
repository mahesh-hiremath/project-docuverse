import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import Home from './pages/Home';
import CitizenServices from './pages/services/CitizenServices';
import VisaTravel from './pages/services/VisaTravel';
import ITExamVouchers from './pages/services/ITExamVouchers';
import CloudLabs from './pages/services/CloudLabs';
import SoftwareLicensing from './pages/services/SoftwareLicensing';
import TaxFiling from './pages/services/TaxFiling';

function App() {
  return (
    <ThemeProvider>
      <Router>
        <div className="font-['Poppins',sans-serif] bg-white dark:bg-gray-900 transition-colors duration-300 min-h-screen">
          <Navigation />
          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/services/citizen-services" element={<CitizenServices />} />
              <Route path="/services/visa-travel" element={<VisaTravel />} />
              <Route path="/services/it-exam-vouchers" element={<ITExamVouchers />} />
              <Route path="/services/cloud-labs" element={<CloudLabs />} />
              <Route path="/services/software-licensing" element={<SoftwareLicensing />} />
              <Route path="/services/tax-filing" element={<TaxFiling />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;