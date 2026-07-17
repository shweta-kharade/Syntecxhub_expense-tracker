import React from 'react';

const ErrorMessage = ({ message, onRetry }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex justify-center items-center p-4">
      <div className="backdrop-blur-xl bg-white/10 rounded-2xl shadow-2xl p-8 text-center max-w-md border border-white/10">
        <h2 className="text-2xl font-bold text-white mb-2">Oops! Something went wrong</h2>
        <p className="text-white/60">{message}</p>
        <button 
          onClick={onRetry}
          className="mt-6 bg-white/10 backdrop-blur-sm text-white px-8 py-3 rounded-xl hover:bg-white/20 transition-all border border-white/10"
        >
          Try Again
        </button>
      </div>
    </div>
  );
};

export default ErrorMessage;