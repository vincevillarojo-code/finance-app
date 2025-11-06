
import React, { useMemo } from 'react';
import type { CryptoHolding } from '../types';
import { useCryptoPrices } from '../hooks/useCryptoPrices';

interface CryptoPortfolioProps {
  holdings: CryptoHolding[];
}

const CryptoPortfolio: React.FC<CryptoPortfolioProps> = ({ holdings }) => {
  const cryptoIds = useMemo(() => holdings.map(h => h.coingeckoId), [holdings]);
  const { prices, loading } = useCryptoPrices(cryptoIds);

  const portfolioTotal = useMemo(() => {
    return holdings.reduce((total, holding) => {
      const price = prices[holding.coingeckoId]?.php ?? 0;
      return total + (holding.amount * price);
    }, 0);
  }, [holdings, prices]);
  
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-PH', {
      style: 'currency',
      currency: 'PHP',
    }).format(value);
  };

  return (
    <div className="bg-slate-800 p-6 rounded-2xl shadow-lg">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-bold text-white">Crypto Portfolio</h3>
        <div className="text-right">
          <p className="text-slate-400 text-sm">Total Value</p>
          <p className="text-white text-2xl font-bold">{formatCurrency(portfolioTotal)}</p>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-slate-700">
              <th className="p-3 text-slate-400 text-sm font-semibold">Asset</th>
              <th className="p-3 text-slate-400 text-sm font-semibold text-right">Holdings</th>
              <th className="p-3 text-slate-400 text-sm font-semibold text-right">Price (PHP)</th>
              <th className="p-3 text-slate-400 text-sm font-semibold text-right">Value</th>
            </tr>
          </thead>
          <tbody>
            {holdings.map(holding => {
              const price = prices[holding.coingeckoId]?.php ?? 0;
              const value = holding.amount * price;
              return (
                <tr key={holding.id} className="border-b border-slate-700 last:border-b-0">
                  <td className="p-3 text-white font-medium">
                    <div className="flex items-center">
                        <span className="font-bold">{holding.symbol.toUpperCase()}</span>
                        <span className="text-slate-400 ml-2">{holding.name}</span>
                    </div>
                  </td>
                  <td className="p-3 text-white text-right">{holding.amount.toLocaleString()} {holding.symbol.toUpperCase()}</td>
                  <td className="p-3 text-white text-right">
                    {loading && price === 0 ? (
                        <span className="text-slate-500">Loading...</span>
                    ) : (
                        formatCurrency(price)
                    )}
                  </td>
                  <td className="p-3 text-white font-bold text-right">{formatCurrency(value)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CryptoPortfolio;
