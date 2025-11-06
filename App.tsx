import React, { useState, useMemo } from 'react';
import type { FinancialData, Transaction, Budget } from './types';
import MetricCard from './components/MetricCard';
import IncomeExpenseChart from './components/IncomeExpenseChart';
import WealthChart from './components/WealthChart';
import CryptoPortfolio from './components/CryptoPortfolio';
import AddTransactionForm from './components/AddTransactionForm';
import BudgetTracker from './components/BudgetTracker';
import TransactionList from './components/TransactionList';
import AddBudgetForm from './components/AddBudgetForm';

// MOCK DATA
const initialData: FinancialData = {
  income: [
    { id: 'inc1', type: 'income', category: 'Salary', amount: 85000, date: '2023-10-05' },
    { id: 'inc2', type: 'income', category: 'Freelance', amount: 25000, date: '2023-10-15' },
  ],
  expenses: [
    { id: 'exp1', type: 'expense', category: 'Rent', amount: 20000, date: '2023-10-01' },
    { id: 'exp2', type: 'expense', category: 'Groceries', amount: 12000, date: '2023-10-03' },
    { id: 'exp3', type: 'expense', category: 'Utilities', amount: 5500, date: '2023-10-10' },
    { id: 'exp4', type: 'expense', category: 'Transport', amount: 3000, date: '2023-10-12' },
    { id: 'exp5', type: 'expense', category: 'Entertainment', amount: 4500, date: '2023-10-20' },
  ],
  investments: [
    { id: 'inv1', name: 'Global Tech Fund', category: 'Mutual Fund', value: 150000 },
    { id: 'inv2', name: 'Local Equities', category: 'Stocks', value: 75000 },
  ],
  crypto: [
    { id: 'cry1', coingeckoId: 'bitcoin', name: 'Bitcoin', symbol: 'BTC', amount: 0.05 },
    { id: 'cry2', coingeckoId: 'ethereum', name: 'Ethereum', symbol: 'ETH', amount: 1.2 },
    { id: 'cry3', coingeckoId: 'solana', name: 'Solana', symbol: 'SOL', amount: 15 },
    { id: 'cry4', coingeckoId: 'tether', name: 'Tether', symbol: 'USDT', amount: 500 },
  ],
  savings: 250000,
  budgets: [
    { id: 'bud1', category: 'Groceries', limit: 15000 },
    { id: 'bud2', category: 'Entertainment', limit: 8000 },
    { id: 'bud3', category: 'Transport', limit: 5000 },
    { id: 'bud4', category: 'Utilities', limit: 7000 },
  ]
};

// FIX: Extracted props to a named type to fix an issue where TypeScript's excess property checking incorrectly flagged the 'key' prop when mapping over tabs.
type TabButtonProps = {
  label: string;
  isActive: boolean;
  onClick: () => void;
};

const TabButton = ({ label, isActive, onClick }: TabButtonProps) => (
    <button 
        onClick={onClick}
        className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
            isActive ? 'bg-sky-600 text-white' : 'text-slate-300 hover:bg-slate-700'
        }`}
    >
        {label}
    </button>
);

const App: React.FC = () => {
  const [data, setData] = useState<FinancialData>(initialData);
  const [activeTab, setActiveTab] = useState('dashboard');

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-PH', {
      style: 'currency',
      currency: 'PHP',
      maximumFractionDigits: 0,
    }).format(value);
  };
  
  const handleAddTransaction = (transaction: Omit<Transaction, 'id'>) => {
    const newTransaction = { ...transaction, id: crypto.randomUUID() };
    if (transaction.type === 'income') {
        setData(prev => ({...prev, income: [...prev.income, newTransaction]}));
    } else {
        setData(prev => ({...prev, expenses: [...prev.expenses, newTransaction]}));
    }
  };

  const handleAddBudget = (budget: Omit<Budget, 'id'>) => {
    const newBudget = { ...budget, id: crypto.randomUUID() };
    setData(prev => ({...prev, budgets: [...prev.budgets, newBudget]}));
  };
  
  const totalIncome = useMemo(() => data.income.reduce((acc, item) => acc + item.amount, 0), [data.income]);
  const totalExpenses = useMemo(() => data.expenses.reduce((acc, item) => acc + item.amount, 0), [data.expenses]);
  const netIncome = useMemo(() => totalIncome - totalExpenses, [totalIncome, totalExpenses]);
  const totalInvestments = useMemo(() => data.investments.reduce((acc, item) => acc + item.value, 0), [data.investments]);
  
  const totalWealth = data.savings + totalInvestments;
  
  const incomeExpenseChartData = [{ name: 'Current Month', income: totalIncome, expenses: totalExpenses }];

  const wealthChartData = [
    { name: 'Savings', value: data.savings },
    { name: 'Mutual Funds/Stocks', value: totalInvestments },
  ];
  
  const renderContent = () => {
    switch (activeTab) {
        case 'dashboard':
            return (
                <>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                        <MetricCard title="Total Wealth" value={formatCurrency(totalWealth)} icon={<WalletIcon />} colorClass="bg-purple-500" />
                        <MetricCard title="Monthly Income" value={formatCurrency(totalIncome)} icon={<TrendingUpIcon />} colorClass="bg-green-500" />
                        <MetricCard title="Monthly Expenses" value={formatCurrency(totalExpenses)} icon={<TrendingDownIcon />} colorClass="bg-red-500" />
                        <MetricCard title="Net Income" value={formatCurrency(netIncome)} icon={<BalanceIcon />} colorClass="bg-sky-500" />
                    </div>
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                        <div className="lg:col-span-2">
                            <IncomeExpenseChart data={incomeExpenseChartData} />
                        </div>
                        <div>
                            <WealthChart data={wealthChartData} />
                        </div>
                    </div>
                     <div className="mb-8">
                        <BudgetTracker budgets={data.budgets} expenses={data.expenses} />
                    </div>
                    <div className="mb-8">
                        <CryptoPortfolio holdings={data.crypto} />
                    </div>
                </>
            );
        case 'income':
            return (
                <>
                    <AddTransactionForm type="income" onSubmit={(t) => handleAddTransaction({...t, type: 'income'})} />
                    <TransactionList transactions={data.income} title="Income History" />
                </>
            );
        case 'expenses':
            return (
                 <>
                    <AddTransactionForm type="expense" onSubmit={(t) => handleAddTransaction({...t, type: 'expense'})} />
                    <TransactionList transactions={data.expenses} title="Expense History" />
                </>
            );
        case 'budgets':
            return (
                <>
                    <AddBudgetForm onSubmit={handleAddBudget} />
                    <BudgetTracker budgets={data.budgets} expenses={data.expenses} />
                </>
            );
        case 'investments':
             return (
                 <div className="bg-slate-800 p-6 rounded-2xl shadow-lg">
                    <h3 className="text-lg font-bold text-white mb-4">Investments</h3>
                    <p className="text-slate-400 mb-4">This section would show your investment portfolio and allow adding new investments.</p>
                     <TransactionList transactions={data.investments.map(i => ({id: i.id, type: 'expense', category: i.name, amount: i.value, date: 'N/A'}))} title="Investment Holdings" />
                </div>
            );
        case 'crypto':
            return <CryptoPortfolio holdings={data.crypto} />;
        default:
            return null;
    }
  }

  const tabs = ['dashboard', 'income', 'expenses', 'budgets', 'investments', 'crypto'];

  return (
    <div className="min-h-screen bg-slate-900 text-white p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="mb-6">
          <h1 className="text-3xl font-bold text-sky-400">Zenith Finance</h1>
          <p className="text-slate-400 mt-1">Your personal finance overview.</p>
        </header>

        <nav className="mb-8 p-2 bg-slate-800 rounded-lg flex space-x-2 overflow-x-auto">
            {tabs.map(tab => (
                 <TabButton 
                    key={tab}
                    label={tab.charAt(0).toUpperCase() + tab.slice(1)}
                    isActive={activeTab === tab}
                    onClick={() => setActiveTab(tab)}
                 />
            ))}
        </nav>

        <main>
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

// SVG Icons
const WalletIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" /></svg>;
const TrendingUpIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>;
const TrendingDownIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6" /></svg>;
const BalanceIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" /></svg>;

export default App;