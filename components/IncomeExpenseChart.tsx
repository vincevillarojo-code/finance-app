
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface IncomeExpenseChartProps {
  data: { name: string; income: number; expenses: number }[];
}

const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
        return (
            <div className="p-2 bg-slate-700 text-white rounded-md border border-slate-600">
                <p className="label font-bold">{label}</p>
                <p className="text-green-400">{`Income: ₱${payload[0].value.toLocaleString()}`}</p>
                <p className="text-red-400">{`Expenses: ₱${payload[1].value.toLocaleString()}`}</p>
            </div>
        );
    }
    return null;
};

const IncomeExpenseChart: React.FC<IncomeExpenseChartProps> = ({ data }) => {
  return (
    <div className="bg-slate-800 p-6 rounded-2xl shadow-lg h-full flex flex-col">
      <h3 className="text-lg font-bold text-white mb-4">Monthly Overview</h3>
      <div className="flex-grow">
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
            <XAxis dataKey="name" tick={{ fill: '#94a3b8' }} />
            <YAxis tick={{ fill: '#94a3b8' }} tickFormatter={(value) => `₱${Number(value) / 1000}k`} />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(100, 116, 139, 0.2)' }}/>
            <Legend />
            <Bar dataKey="income" fill="#22c55e" name="Income" radius={[4, 4, 0, 0]} />
            <Bar dataKey="expenses" fill="#ef4444" name="Expenses" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default IncomeExpenseChart;
