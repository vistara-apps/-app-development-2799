import React from 'react';
import { AlertTriangle, CheckCircle, ArrowLeft, Eye, Zap } from 'lucide-react';

const ScanResults = ({ scanData, onFaultSelect, onBackToCamera }) => {
  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'Critical': return 'text-red-600 bg-red-50 border-red-200';
      case 'High': return 'text-orange-600 bg-orange-50 border-orange-200';
      case 'Medium': return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      default: return 'text-blue-600 bg-blue-50 border-blue-200';
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center mb-6">
        <button
          onClick={onBackToCamera}
          className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>New Scan</span>
        </button>
      </div>

      <div className="bg-surface rounded-lg shadow-card p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-semibold">Scan Results</h2>
          <div className="flex items-center space-x-2">
            <CheckCircle className="w-5 h-5 text-success" />
            <span className="text-sm text-gray-600">Analysis Complete</span>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <div className="text-2xl font-bold text-primary">{scanData.confidence}%</div>
            <div className="text-sm text-gray-600">Confidence</div>
          </div>
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <div className="text-2xl font-bold text-orange-600">{scanData.faultsDetected}</div>
            <div className="text-sm text-gray-600">Faults Found</div>
          </div>
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <div className="text-2xl font-bold text-accent">{scanData.analysisTime}</div>
            <div className="text-sm text-gray-600">Analysis Time</div>
          </div>
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <div className="text-sm font-medium text-gray-900">{scanData.boardType}</div>
            <div className="text-sm text-gray-600">Board Type</div>
          </div>
        </div>

        <div className="relative bg-gray-900 rounded-lg overflow-hidden aspect-video mb-6">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900 to-gray-900">
            <div className="relative w-full h-full">
              {/* Simulated circuit board with AR overlays */}
              <div className="absolute inset-4 bg-green-800 rounded-sm">
                {scanData.faults.map((fault) => (
                  <div
                    key={fault.id}
                    className="absolute fault-marker cursor-pointer"
                    style={{
                      left: `${fault.position.x}%`,
                      top: `${fault.position.y}%`,
                      width: '20px',
                      height: '20px',
                      transform: 'translate(-50%, -50%)'
                    }}
                    onClick={() => onFaultSelect(fault)}
                  >
                    <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-error text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                      {fault.type}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="absolute top-4 left-4 bg-black/50 text-white px-3 py-2 rounded text-sm">
            AR Overlay Active - Click markers for details
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-xl font-semibold">Detected Issues</h3>
        {scanData.faults.map((fault) => (
          <div key={fault.id} className="bg-surface rounded-lg shadow-card p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-start space-x-3">
                <AlertTriangle className="w-6 h-6 text-orange-500 mt-1" />
                <div>
                  <h4 className="text-lg font-medium">{fault.type}</h4>
                  <p className="text-gray-600">{fault.component}</p>
                </div>
              </div>
              <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getSeverityColor(fault.severity)}`}>
                {fault.severity}
              </span>
            </div>

            <p className="text-gray-700 mb-4">{fault.description}</p>

            <div className="mb-4">
              <h5 className="font-medium mb-2">Common Symptoms:</h5>
              <ul className="list-disc list-inside space-y-1 text-sm text-gray-600">
                {fault.symptoms.map((symptom, index) => (
                  <li key={index}>{symptom}</li>
                ))}
              </ul>
            </div>

            <button
              onClick={() => onFaultSelect(fault)}
              className="bg-primary hover:bg-blue-600 text-white px-6 py-2 rounded-lg font-medium flex items-center space-x-2 transition-colors"
            >
              <Eye className="w-4 h-4" />
              <span>View Repair Guide</span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ScanResults;