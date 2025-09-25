import React, { useState } from 'react';
import { CreditCard, ArrowLeft, Zap, CheckCircle } from 'lucide-react';

const PaymentPrompt = ({ fault, onPaymentComplete, onCancel }) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState('single');

  const packages = [
    {
      id: 'single',
      name: 'Single Repair Guide',
      price: '$0.001',
      credits: 1,
      description: 'Access to one complete repair guide with AR assistance',
      popular: false
    },
    {
      id: 'pack5',
      name: '5 Repair Credits',
      price: '$0.004',
      credits: 5,
      description: '5 repair guides with AR assistance - Save 20%',
      popular: true
    },
    {
      id: 'pack10',
      name: '10 Repair Credits',
      price: '$0.007',
      credits: 10,
      description: '10 repair guides with AR assistance - Save 30%',
      popular: false
    }
  ];

  const handlePayment = async () => {
    setIsProcessing(true);
    try {
      await onPaymentComplete();
    } catch (error) {
      console.error('Payment failed:', error);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex items-center mb-6">
        <button
          onClick={onCancel}
          className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Results</span>
        </button>
      </div>

      <div className="bg-surface rounded-lg shadow-card p-6 mb-6">
        <div className="text-center mb-6">
          <div className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
            <CreditCard className="w-8 h-8 text-primary" />
          </div>
          <h2 className="text-2xl font-semibold mb-2">Unlock Repair Guide</h2>
          <p className="text-gray-600">
            Get step-by-step AR-guided instructions to fix your circuit board
          </p>
        </div>

        <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 mb-6">
          <div className="flex items-start space-x-3">
            <Zap className="w-5 h-5 text-orange-600 mt-0.5" />
            <div>
              <h4 className="font-medium text-orange-900">Selected Issue</h4>
              <p className="text-sm text-orange-700 mt-1">
                <strong>{fault.type}</strong> - {fault.component}
              </p>
              <p className="text-sm text-orange-700">
                {fault.description}
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-4 mb-6">
          <h3 className="text-lg font-medium">Choose Your Package</h3>
          {packages.map((pkg) => (
            <div
              key={pkg.id}
              className={`border rounded-lg p-4 cursor-pointer transition-all ${
                selectedPackage === pkg.id
                  ? 'border-primary bg-primary/5'
                  : 'border-gray-200 hover:border-gray-300'
              } ${pkg.popular ? 'ring-2 ring-accent ring-opacity-20' : ''}`}
              onClick={() => setSelectedPackage(pkg.id)}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`w-4 h-4 rounded-full border-2 ${
                    selectedPackage === pkg.id
                      ? 'border-primary bg-primary'
                      : 'border-gray-300'
                  }`}>
                    {selectedPackage === pkg.id && (
                      <div className="w-full h-full rounded-full bg-primary flex items-center justify-center">
                        <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                      </div>
                    )}
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <h4 className="font-medium">{pkg.name}</h4>
                      {pkg.popular && (
                        <span className="bg-accent text-white text-xs px-2 py-0.5 rounded-full">
                          Popular
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-gray-600">{pkg.description}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-semibold">{pkg.price}</div>
                  <div className="text-sm text-gray-600">{pkg.credits} credits</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="border-t pt-6">
          <div className="mb-4">
            <h4 className="font-medium mb-2">What You Get:</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4 text-success" />
                <span>Step-by-step repair instructions</span>
              </li>
              <li className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4 text-success" />
                <span>AR-guided component highlighting</span>
              </li>
              <li className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4 text-success" />
                <span>Safety tips and best practices</span>
              </li>
              <li className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4 text-success" />
                <span>Post-repair verification guidance</span>
              </li>
            </ul>
          </div>

          <button
            onClick={handlePayment}
            disabled={isProcessing}
            className="w-full bg-primary hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed text-white py-3 px-6 rounded-lg font-medium flex items-center justify-center space-x-2 transition-colors"
          >
            {isProcessing ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                <span>Processing Payment...</span>
              </>
            ) : (
              <>
                <CreditCard className="w-5 h-5" />
                <span>Purchase with Crypto</span>
              </>
            )}
          </button>

          <p className="text-xs text-gray-500 text-center mt-3">
            Secure payment powered by blockchain technology
          </p>
        </div>
      </div>
    </div>
  );
};

export default PaymentPrompt;