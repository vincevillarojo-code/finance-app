
import React from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';

interface WealthChartProps {
  data: { name: string; value: number }[];
}

const COLORS = ['#0ea5e9', '#8b5cf6', '#f59e0b', '#10b981'];

const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
        return (
            <div className="p-2 bg-slate-700 text-white rounded-md border border-slate-600">
                <p className="label">{`${payload[0].name} : ₱${payload[0].value.toLocaleString()}`}</p>
            </div>
        );
    }
    return null;
};

const WealthChart: React.FC<WealthChartProps> = ({ data }) => {
  return (
    <div className="bg-slate-800 p-6 rounded-2xl shadow-lg h-full flex flex-col">
      <h3 className="text-lg font-bold text-white mb-4">Wealth Distribution</h3>
      <div className="flex-grow">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              labelLine={false}
              outerRadius="80%"
              fill="#8884d8"
              dataKey="value"
              stroke="none"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default WealthChart;
