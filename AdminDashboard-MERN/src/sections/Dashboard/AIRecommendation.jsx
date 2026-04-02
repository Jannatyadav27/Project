import React from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';

const AIRecommendation = () => {
  const statusItems = [
    { label: 'Testing check', status: true },
    { label: 'Experience', status: true },
    { label: 'Company Matching', status: true },
    { label: 'Credibility building', status: false },
  ];

  const CircularProgress = ({ percentage }) => (
    <div className="relative w-20 h-20 rounded-full p-2 bg-bg1">
      <svg className="w-full h-full transform -rotate-90">
        <circle
          cx="32"
          cy="32"
          r="28"
          stroke="#1a1a1a"
          strokeWidth="4"
          fill="none"
          className="opacity-20"
        />
        <circle
          cx="32"
          cy="32"
          r="28"
          stroke="#10B981"
          strokeWidth="4"
          fill="none"
          strokeLinecap="round"
          strokeDasharray={`${percentage * 1.76} 176`}
          className="transition-all duration-1000 ease-out"
        />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center text-lg font-semibold text-emerald-500">
        {percentage}%
      </span>
    </div>
  );

  return (
    <div className="p-6 bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl col-span-1 lg:col-span-2">

      <div className="grid grid-cols-1 md:grid-cols-5 gap-6 text-text2">
        {/* Left Column */}
        <div className="space-y-6 col-span-3">
          <h1 className="text-3xl font-medium mb-4">
            The Moronss AI Recommendation
          </h1>
          <div className="bg-white rounded-xl flex items-center space-x-4">
            <CircularProgress percentage={87} />
            <span className="text-gray-800 font-medium text-[15px]">
              Expected Folio Boosting
            </span>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2 text-sm">
                <div className="w-2 h-2 bg-red-500 rounded-full" />
                <span>Your folio Objective is not Clear.</span>
              </div>
              <button className="px-4 py-1 bg-yellow-400 text-black rounded-md hover:bg-yellow-300 transition-colors text-sm">
                Change
              </button>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2 text-sm">
                <div className="w-2 h-2 bg-red-500 rounded-full" />
                <span>Assessment retest required.</span>
              </div>
              <button className="px-4 py-1 bg-yellow-400 text-black rounded-md hover:bg-yellow-300 transition-colors text-sm">
                Reattempt
              </button>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="bg-black bg-opacity-40 rounded-xl p-6 col-span-2">
          <div className="space-y-4">
            {statusItems.map((item, index) => (
              <div key={index} className="flex items-center justify-between text-sm">
                <span>{item.label}</span>
                {item.status ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                ) : (
                  <XCircle className="w-5 h-5 text-red-500" />
                )}
              </div>
            ))}
            <div className="pt-4 border-t border-gray-700">
              <div className="flex justify-between items-center text-sm">
                <span>Folio Performance</span>
                <span className="font-semibold">
                  <span className="text-yellow-400">178</span>
                  <span className="opacity-60">/400</span>
                </span>
              </div>
              <div className="text-right text-xs text-blue-400 mt-1">
                Last updated 29 March 25
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIRecommendation;