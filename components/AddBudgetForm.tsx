import React, { useState } from 'react';
import type { Budget } from '../types';

interface AddBudgetFormProps {
    onSubmit: (budget: Omit<Budget, 'id'>) => void;
}

const AddBudgetForm: React.FC<AddBudgetFormProps> = ({ onSubmit }) => {
    const [category, setCategory] = useState('');
    const [limit, setLimit] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!category || !limit) {
            alert('Please fill out all fields.');
            return;
        }
        onSubmit({
            category,
            limit: parseFloat(limit),
        });
        setCategory('');
        setLimit('');
    };

    return (
        <div className="bg-slate-800 p-6 rounded-2xl shadow-lg mb-8">
            <h3 className="text-lg font-bold text-white mb-4">Set New Budget</h3>
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
                <div className="flex flex-col">
                    <label htmlFor="budget-category" className="text-slate-400 text-sm mb-1">Category</label>
                    <input 
                        id="budget-category"
                        type="text" 
                        placeholder="e.g., Groceries"
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className="bg-slate-700 text-white p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-sky-500" 
                    />
                </div>
                <div className="flex flex-col">
                    <label htmlFor="budget-limit" className="text-slate-400 text-sm mb-1">Monthly Limit (PHP)</label>
                    <input 
                        id="budget-limit"
                        type="number" 
                        placeholder="0.00" 
                        value={limit}
                        onChange={(e) => setLimit(e.target.value)}
                        className="bg-slate-700 text-white p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-sky-500" 
                    />
                </div>
                <button type="submit" className="bg-sky-600 hover:bg-sky-700 text-white font-bold py-3 px-4 rounded-md transition-colors h-[46px]">
                    Set Budget
                </button>
            </form>
        </div>
    );
};

export default AddBudgetForm;
