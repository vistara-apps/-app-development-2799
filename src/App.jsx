import React, { useState } from 'react';
import Header from './components/Header';
import CameraView from './components/CameraView';
import ScanResults from './components/ScanResults';
import RepairGuide from './components/RepairGuide';
import PaymentPrompt from './components/PaymentPrompt';
import { usePaymentContext } from './hooks/usePaymentContext';

function App() {
  const [currentView, setCurrentView] = useState('camera'); // camera, results, repair, payment
  const [scanData, setScanData] = useState(null);
  const [selectedFault, setSelectedFault] = useState(null);
  const [userCredits, setUserCredits] = useState(0);
  const [hasPaidForScan, setHasPaidForScan] = useState(false);

  const { createSession } = usePaymentContext();

  const handleScanComplete = (data) => {
    setScanData(data);
    setCurrentView('results');
  };

  const handleFaultSelect = (fault) => {
    setSelectedFault(fault);
    if (userCredits > 0 || hasPaidForScan) {
      setCurrentView('repair');
    } else {
      setCurrentView('payment');
    }
  };

  const handlePaymentComplete = async () => {
    try {
      await createSession();
      setHasPaidForScan(true);
      setUserCredits(prev => prev + 1);
      setCurrentView('repair');
    } catch (error) {
      console.error('Payment failed:', error);
    }
  };

  const handleBackToCamera = () => {
    setCurrentView('camera');
    setScanData(null);
    setSelectedFault(null);
  };

  const handleBackToResults = () => {
    setCurrentView('results');
    setSelectedFault(null);
  };

  return (
    <div className="min-h-screen bg-bg">
      <Header userCredits={userCredits} />
      
      <main className="container mx-auto px-4 sm:px-6 pb-6">
        {currentView === 'camera' && (
          <CameraView onScanComplete={handleScanComplete} />
        )}
        
        {currentView === 'results' && scanData && (
          <ScanResults 
            scanData={scanData}
            onFaultSelect={handleFaultSelect}
            onBackToCamera={handleBackToCamera}
          />
        )}
        
        {currentView === 'repair' && selectedFault && (
          <RepairGuide 
            fault={selectedFault}
            onBackToResults={handleBackToResults}
            onBackToCamera={handleBackToCamera}
          />
        )}
        
        {currentView === 'payment' && selectedFault && (
          <PaymentPrompt 
            fault={selectedFault}
            onPaymentComplete={handlePaymentComplete}
            onCancel={handleBackToResults}
          />
        )}
      </main>
    </div>
  );
}

export default App;