import React, { useMemo } from 'react';
import type { Budget, Transaction } from '../types';

interface BudgetTrackerProps {
  budgets: Budget[];
  expenses: Transaction[];
}

const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-PH', {
      style: 'currency',
      currency: 'PHP',
      maximumFractionDigits: 0,
    }).format(value);
};

const BudgetTracker: React.FC<BudgetTrackerProps> = ({ budgets, expenses }) => {
  const spendingByCategory = useMemo(() => {
    const spending: { [key: string]: number } = {};
    for (const expense of expenses) {
      if (!spending[expense.category]) {
        spending[expense.category] = 0;
      }
      spending[expense.category] += expense.amount;
    }
    return spending;
  }, [expenses]);

  return (
    <div className="bg-slate-800 p-6 rounded-2xl shadow-lg">
      <h3 className="text-lg font-bold text-white mb-4">Monthly Budgets</h3>
      <div className="space-y-4">
        {budgets.length > 0 ? budgets.map(budget => {
          const spent = spendingByCategory[budget.category] || 0;
          const percentage = Math.min((spent / budget.limit) * 100, 100);
          const remaining = budget.limit - spent;

          let progressBarColor = 'bg-sky-500';
          if (percentage > 90) {
              progressBarColor = 'bg-red-500';
          } else if (percentage > 70) {
              progressBarColor = 'bg-yellow-500';
          }

          return (
            <div key={budget.id}>
              <div className="flex justify-between items-center mb-1 text-sm">
                <span className="font-medium text-white">{budget.category}</span>
                <span className="text-slate-400">
                    {formatCurrency(spent)} / {formatCurrency(budget.limit)}
                </span>
              </div>
              <div className="w-full bg-slate-700 rounded-full h-2.5">
                <div 
                    className={`${progressBarColor} h-2.5 rounded-full`} 
                    style={{ width: `${percentage}%` }}
                ></div>
              </div>
               <p className={`text-right text-xs mt-1 ${remaining < 0 ? 'text-red-400' : 'text-slate-400'}`}>
                {remaining >= 0 ? `${formatCurrency(remaining)} remaining` : `${formatCurrency(Math.abs(remaining))} over`}
              </p>
            </div>
          );
        }) : <p className="text-slate-400">No budgets set. Go to the 'Budgets' tab to add one.</p>}
      </div>
    </div>
  );
};

export default BudgetTracker;
