import React, { useState, useRef } from 'react';
import { Camera, Upload, Scan, Loader2 } from 'lucide-react';

const CameraView = ({ onScanComplete }) => {
  const [isScanning, setIsScanning] = useState(false);
  const [previewImage, setPreviewImage] = useState(null);
  const fileInputRef = useRef(null);

  const mockAnalyzeBoard = (imageData) => {
    // Simulate ML analysis with realistic results
    return new Promise((resolve) => {
      setTimeout(() => {
        const faults = [
          {
            id: 1,
            type: 'Faulty Capacitor',
            component: 'C47 (100µF Electrolytic)',
            severity: 'High',
            position: { x: 35, y: 45 },
            description: 'Electrolytic capacitor showing signs of bulging and potential leakage',
            symptoms: ['Device not powering on', 'Intermittent operation'],
            repairSteps: [
              'Power off and disconnect the device',
              'Locate capacitor C47 on the board',
              'Desolder the faulty capacitor carefully',
              'Clean the PCB pads with isopropyl alcohol',
              'Install new 100µF capacitor with correct polarity',
              'Solder the new component securely'
            ]
          },
          {
            id: 2,
            type: 'Short Circuit',
            component: 'Power Rail (5V)',
            severity: 'Critical',
            position: { x: 60, y: 30 },
            description: 'Short circuit detected on 5V power rail, likely caused by damaged trace',
            symptoms: ['Immediate power shutdown', 'Excessive heat generation'],
            repairSteps: [
              'Disconnect power immediately',
              'Use multimeter to trace the short',
              'Inspect for damaged components or traces',
              'Remove any damaged components',
              'Repair or bridge damaged traces',
              'Test with current-limited power supply'
            ]
          },
          {
            id: 3,
            type: 'Damaged Resistor',
            component: 'R23 (10kΩ)',
            severity: 'Medium',
            position: { x: 75, y: 65 },
            description: 'Pull-up resistor shows signs of overheating and discoloration',
            symptoms: ['Erratic signal behavior', 'Logic level issues'],
            repairSteps: [
              'Identify the resistor value and tolerance',
              'Desolder the damaged resistor',
              'Clean the pads thoroughly',
              'Install replacement 10kΩ resistor',
              'Verify proper resistance with multimeter'
            ]
          }
        ];

        resolve({
          boardType: 'Arduino Uno Compatible',
          faultsDetected: faults.length,
          faults: faults,
          confidence: 94,
          analysisTime: '2.3s'
        });
      }, 2500);
    });
  };

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setPreviewImage(e.target.result);
        handleScan(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleScan = async (imageData) => {
    setIsScanning(true);
    try {
      const results = await mockAnalyzeBoard(imageData);
      onScanComplete(results);
    } catch (error) {
      console.error('Scan failed:', error);
    } finally {
      setIsScanning(false);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-surface rounded-lg shadow-card p-6 mb-6">
        <h2 className="text-2xl font-semibold mb-4 text-center">Circuit Board Scanner</h2>
        
        <div className="relative bg-gray-900 rounded-lg overflow-hidden aspect-video mb-6">
          {previewImage ? (
            <img 
              src={previewImage} 
              alt="Circuit board preview" 
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="flex items-center justify-center h-full text-gray-400">
              <div className="text-center">
                <Camera className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <p className="text-lg mb-2">Camera Preview</p>
                <p className="text-sm">Upload a circuit board image to begin analysis</p>
              </div>
            </div>
          )}
          
          {isScanning && (
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
              <div className="bg-surface rounded-lg p-6 text-center">
                <Loader2 className="w-8 h-8 animate-spin mx-auto mb-3 text-primary" />
                <p className="text-lg font-medium mb-2">Analyzing Circuit Board...</p>
                <p className="text-sm text-gray-600">AI is detecting components and faults</p>
              </div>
            </div>
          )}
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileUpload}
          className="hidden"
        />

        <div className="space-y-4">
          <button
            onClick={triggerFileInput}
            disabled={isScanning}
            className="w-full bg-primary hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed text-white py-3 px-6 rounded-lg font-medium flex items-center justify-center space-x-2 transition-colors"
          >
            <Upload className="w-5 h-5" />
            <span>Upload Circuit Board Image</span>
          </button>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-gray-600">
            <div className="flex items-center space-x-2">
              <Scan className="w-4 h-4 text-accent" />
              <span>AI-powered component detection</span>
            </div>
            <div className="flex items-center space-x-2">
              <Zap className="w-4 h-4 text-accent" />
              <span>Real-time fault analysis</span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-surface rounded-lg shadow-card p-6">
        <h3 className="text-lg font-medium mb-4">How to Get the Best Results</h3>
        <ul className="space-y-2 text-sm text-gray-600">
          <li>• Ensure good lighting on the circuit board</li>
          <li>• Take photos perpendicular to the board surface</li>
          <li>• Include component labels and part numbers when possible</li>
          <li>• Clean the board surface for better component visibility</li>
        </ul>
      </div>
    </div>
  );
};

export default CameraView;