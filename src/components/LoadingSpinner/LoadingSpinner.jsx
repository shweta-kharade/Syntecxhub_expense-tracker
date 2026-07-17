import React from 'react';

const LoadingSpinner = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex justify-center items-center">
      <div className="text-center">
        <div className="relative">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-purple-400/20 border-t-purple-400 mx-auto"></div>
        </div>
        <p className="mt-6 text-white/70 font-medium">Loading your expenses...</p>
      </div>
    </div>
  );
};

export default LoadingSpinner;