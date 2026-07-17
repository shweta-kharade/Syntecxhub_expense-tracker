import React from 'react';
import { getCategoryColor } from '../../utils';

const ExpenseItem = ({ expense, onDelete }) => {
  const { id, title, amount, category } = expense;
  const categoryColor = getCategoryColor(category);

  return (
    <div className="group flex items-center justify-between p-4 backdrop-blur-sm bg-white/5 rounded-xl hover:bg-white/10 transition-all duration-300 border border-white/5 hover:border-white/20">
      <div className="flex items-center space-x-4 flex-1">
        <div className={`px-3 py-1 rounded-full text-xs font-medium border ${categoryColor}`}>
          {category}
        </div>
        <div className="flex-1">
          <p className="font-medium text-white">{title}</p>
          <p className="text-sm text-white/40">
            ₹{amount.toLocaleString()}
          </p>
        </div>
      </div>
      <button
        onClick={() => onDelete(id)}
        className="opacity-0 group-hover:opacity-100 text-white/20 hover:text-rose-400 transition-all transform hover:scale-110"
        title="Delete expense"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
        </svg>
      </button>
    </div>
  );
};

export default ExpenseItem;