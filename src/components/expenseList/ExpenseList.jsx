import React from 'react';
import ExpenseItem from './ExpenseItem';

const ExpenseList = ({ expenses, onDeleteExpense }) => {
  if (expenses.length === 0) {
    return (
      <div className="text-center py-12 backdrop-blur-sm bg-white/5 rounded-xl border border-white/5">
        <p className="text-white/60 text-lg">No expenses found</p>
        <p className="text-white/30 text-sm">Start adding your expenses above</p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold text-white">
          Recent Transactions
        </h2>
        <span className="text-sm text-white/40 bg-white/5 px-3 py-1 rounded-full">
          {expenses.length} items
        </span>
      </div>
      <div className="space-y-3 max-h-96 overflow-y-auto custom-scrollbar">
        {expenses.map((item) => (
          <ExpenseItem
            key={item.id}
            expense={item}
            onDelete={onDeleteExpense}
          />
        ))}
      </div>
    </div>
  );
};

export default ExpenseList;