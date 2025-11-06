import React, { useState } from 'react';
import type { Transaction } from '../types';

interface AddTransactionFormProps {
    type: 'income' | 'expense';
    onSubmit: (transaction: Omit<Transaction, 'id' | 'type'>) => void;
}

const AddTransactionForm: React.FC<AddTransactionFormProps> = ({ type, onSubmit }) => {
    const [category, setCategory] = useState('');
    const [amount, setAmount] = useState('');
    const [date, setDate] = useState(new Date().toISOString().slice(0, 10));

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!category || !amount || !date) {
            alert('Please fill out all fields.');
            return;
        }
        onSubmit({
            category,
            amount: parseFloat(amount),
            date,
        });
        setCategory('');
        setAmount('');
    };

    return (
        <div className="bg-slate-800 p-6 rounded-2xl shadow-lg mb-8">
            <h3 className="text-lg font-bold text-white mb-4">Add New {type === 'income' ? 'Income' : 'Expense'}</h3>
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
                <div className="flex flex-col">
                    <label htmlFor="category" className="text-slate-400 text-sm mb-1">Description / Category</label>
                    <input 
                        id="category"
                        type="text" 
                        placeholder={type === 'income' ? 'e.g., Salary' : 'e.g., Groceries'}
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className="bg-slate-700 text-white p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-sky-500" 
                    />
                </div>
                <div className="flex flex-col">
                    <label htmlFor="amount" className="text-slate-400 text-sm mb-1">Amount (PHP)</label>
                    <input 
                        id="amount"
                        type="number" 
                        placeholder="0.00" 
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        className="bg-slate-700 text-white p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-sky-500" 
                    />
                </div>
                 <div className="flex flex-col">
                    <label htmlFor="date" className="text-slate-400 text-sm mb-1">Date</label>
                    <input 
                        id="date"
                        type="date" 
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="bg-slate-700 text-white p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-sky-500" 
                    />
                </div>
                <button type="submit" className="bg-sky-600 hover:bg-sky-700 text-white font-bold py-3 px-4 rounded-md transition-colors h-[46px]">
                    Add {type === 'income' ? 'Income' : 'Expense'}
                </button>
            </form>
        </div>
    );
};

export default AddTransactionForm;
