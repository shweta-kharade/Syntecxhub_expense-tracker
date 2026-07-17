import React from 'react';

const ExpenseSummary = ({ totalExpense, count }) => {
  return (
    <div className="bg-gradient-to-r from-purple-500/30 to-pink-500/30 rounded-xl p-6 mb-8 text-white border border-white/10">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-white/70">Total Expenses</p>
          <p className="text-4xl font-bold">₹{totalExpense.toLocaleString()}</p>
        </div>
        
      </div>
      <p className="text-sm text-white/50 mt-2">
        {count} transactions
      </p>
    </div>
  );
};

export default ExpenseSummary;