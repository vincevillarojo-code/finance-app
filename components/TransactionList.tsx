import React from 'react';
import type { Transaction } from '../types';

interface TransactionListProps {
  transactions: Transaction[];
  title: string;
}

const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-PH', {
      style: 'currency',
      currency: 'PHP',
    }).format(value);
};

const TransactionList: React.FC<TransactionListProps> = ({ transactions, title }) => {
    // Sort transactions by date, most recent first
    const sortedTransactions = [...transactions].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <div className="bg-slate-800 p-6 rounded-2xl shadow-lg">
      <h3 className="text-lg font-bold text-white mb-4">{title}</h3>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-slate-700">
              <th className="p-3 text-slate-400 text-sm font-semibold">Date</th>
              <th className="p-3 text-slate-400 text-sm font-semibold">Description</th>
              <th className="p-3 text-slate-400 text-sm font-semibold text-right">Amount</th>
            </tr>
          </thead>
          <tbody>
            {sortedTransactions.length > 0 ? sortedTransactions.map(transaction => (
              <tr key={transaction.id} className="border-b border-slate-700 last:border-b-0">
                <td className="p-3 text-slate-300">{new Date(transaction.date).toLocaleDateString()}</td>
                <td className="p-3 text-white font-medium">{transaction.category}</td>
                <td className={`p-3 font-bold text-right ${
                    transaction.type === 'income' ? 'text-green-400' : 'text-red-400'
                }`}>
                    {transaction.type === 'income' ? '+' : '-'} {formatCurrency(transaction.amount)}
                </td>
              </tr>
            )) : (
                <tr>
                    <td colSpan={3} className="text-center p-4 text-slate-400">No transactions yet.</td>
                </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TransactionList;
