import React, { useState } from 'react';
import { ArrowLeft, CheckCircle, Circle, AlertCircle, Zap } from 'lucide-react';

const RepairGuide = ({ fault, onBackToResults, onBackToCamera }) => {
  const [completedSteps, setCompletedSteps] = useState([]);
  const [currentStep, setCurrentStep] = useState(0);

  const toggleStepComplete = (stepIndex) => {
    setCompletedSteps(prev => 
      prev.includes(stepIndex) 
        ? prev.filter(i => i !== stepIndex)
        : [...prev, stepIndex]
    );
  };

  const nextStep = () => {
    if (currentStep < fault.repairSteps.length - 1) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center mb-6">
        <button
          onClick={onBackToResults}
          className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Results</span>
        </button>
      </div>

      <div className="bg-surface rounded-lg shadow-card p-6 mb-6">
        <div className="flex items-start justify-between mb-6">
          <div>
            <h2 className="text-2xl font-semibold mb-2">Repair Guide</h2>
            <h3 className="text-xl text-gray-700">{fault.type}</h3>
            <p className="text-gray-600">{fault.component}</p>
          </div>
          <div className="text-right">
            <div className="text-sm text-gray-600">Progress</div>
            <div className="text-lg font-semibold">
              {completedSteps.length} / {fault.repairSteps.length}
            </div>
          </div>
        </div>

        <div className="mb-6">
          <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
            <div className="flex items-start space-x-3">
              <AlertCircle className="w-5 h-5 text-orange-600 mt-0.5" />
              <div>
                <h4 className="font-medium text-orange-900">Safety First</h4>
                <p className="text-sm text-orange-700 mt-1">
                  Always power off the device and discharge capacitors before beginning repairs. 
                  Use appropriate ESD protection and ensure proper ventilation when soldering.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* AR Simulation View */}
        <div className="relative bg-gray-900 rounded-lg overflow-hidden aspect-video mb-6">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900 to-gray-900">
            <div className="relative w-full h-full flex items-center justify-center">
              <div className="bg-green-800 w-64 h-40 rounded-sm relative">
                <div
                  className="absolute ar-overlay"
                  style={{
                    left: `${fault.position.x}%`,
                    top: `${fault.position.y}%`,
                    width: '30px',
                    height: '30px',
                    transform: 'translate(-50%, -50%)'
                  }}
                >
                  <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 bg-primary text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                    Step {currentStep + 1}: Focus Here
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute top-4 left-4 bg-black/50 text-white px-3 py-2 rounded text-sm">
            AR Guided Repair Mode
          </div>
        </div>

        {/* Current Step Display */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-lg font-medium">Step {currentStep + 1} of {fault.repairSteps.length}</h4>
            <div className="flex space-x-2">
              <button
                onClick={prevStep}
                disabled={currentStep === 0}
                className="px-3 py-1 bg-gray-200 hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed rounded text-sm transition-colors"
              >
                Previous
              </button>
              <button
                onClick={nextStep}
                disabled={currentStep === fault.repairSteps.length - 1}
                className="px-3 py-1 bg-primary hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded text-sm transition-colors"
              >
                Next
              </button>
            </div>
          </div>
          <p className="text-gray-800 text-lg leading-relaxed">
            {fault.repairSteps[currentStep]}
          </p>
          <button
            onClick={() => toggleStepComplete(currentStep)}
            className={`mt-4 flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
              completedSteps.includes(currentStep)
                ? 'bg-success text-white'
                : 'bg-gray-200 hover:bg-gray-300 text-gray-700'
            }`}
          >
            {completedSteps.includes(currentStep) ? (
              <CheckCircle className="w-4 h-4" />
            ) : (
              <Circle className="w-4 h-4" />
            )}
            <span>
              {completedSteps.includes(currentStep) ? 'Step Completed' : 'Mark as Complete'}
            </span>
          </button>
        </div>
      </div>

      {/* All Steps Overview */}
      <div className="bg-surface rounded-lg shadow-card p-6 mb-6">
        <h4 className="text-lg font-medium mb-4">Complete Repair Steps</h4>
        <div className="space-y-3">
          {fault.repairSteps.map((step, index) => (
            <div key={index} className="flex items-start space-x-3">
              <button
                onClick={() => toggleStepComplete(index)}
                className="mt-1"
              >
                {completedSteps.includes(index) ? (
                  <CheckCircle className="w-5 h-5 text-success" />
                ) : (
                  <Circle className="w-5 h-5 text-gray-400" />
                )}
              </button>
              <div className="flex-1">
                <span className={`${completedSteps.includes(index) ? 'line-through text-gray-500' : 'text-gray-800'}`}>
                  {step}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Post-Repair Verification */}
      {completedSteps.length === fault.repairSteps.length && (
        <div className="bg-success/10 border border-success/20 rounded-lg p-6">
          <div className="flex items-center space-x-3 mb-4">
            <CheckCircle className="w-6 h-6 text-success" />
            <h4 className="text-lg font-medium text-success">Repair Complete!</h4>
          </div>
          <p className="text-gray-700 mb-4">
            Great job! You've completed all repair steps. Now it's time to verify your work.
          </p>
          <button
            onClick={onBackToCamera}
            className="bg-success hover:bg-green-600 text-white px-6 py-3 rounded-lg font-medium flex items-center space-x-2 transition-colors"
          >
            <Zap className="w-5 h-5" />
            <span>Run Verification Scan</span>
          </button>
        </div>
      )}
    </div>
  );
};

export default RepairGuide;