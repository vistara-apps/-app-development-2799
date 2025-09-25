import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Camera, Zap } from 'lucide-react';

const Header = ({ userCredits }) => {
  return (
    <header className="bg-surface shadow-sm border-b border-gray-200 sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-primary rounded-lg p-2">
              <Camera className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-semibold text-gray-900">Circuit Sight AR</h1>
              <p className="text-sm text-gray-600 hidden sm:block">Scan, Diagnose, Repair</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 bg-accent/10 px-3 py-2 rounded-lg">
              <Zap className="w-4 h-4 text-accent" />
              <span className="text-sm font-medium text-gray-700">{userCredits} Credits</span>
            </div>
            <ConnectButton />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;