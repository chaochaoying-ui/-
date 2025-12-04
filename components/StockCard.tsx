import React from 'react';
import { Stock } from '../types';
import { TrendingUp, TrendingDown, Briefcase, PieChart, Globe } from 'lucide-react';

interface StockCardProps {
  stock: Stock;
  onClick: (stock: Stock) => void;
  isSelected: boolean;
}

export const StockCard: React.FC<StockCardProps> = ({ stock, onClick, isSelected }) => {
  const getMarketBadgeColor = (market: string) => {
    switch(market) {
      case 'CN': return 'bg-red-500/20 text-red-400 border-red-500/30';
      case 'HK': return 'bg-purple-500/20 text-purple-400 border-purple-500/30';
      default: return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
    }
  }

  return (
    <div 
      onClick={() => onClick(stock)}
      className={`
        p-4 rounded-xl cursor-pointer transition-all duration-200 border relative overflow-hidden
        ${isSelected 
          ? 'bg-indigo-900/30 border-indigo-500 shadow-lg shadow-indigo-500/10' 
          : 'bg-slate-800/50 border-slate-700 hover:border-slate-500 hover:bg-slate-800'}
      `}
    >
      {/* Market Badge */}
      <div className={`absolute top-0 right-0 px-2 py-0.5 text-[10px] font-bold border-l border-b rounded-bl-lg ${getMarketBadgeColor(stock.market)}`}>
        {stock.market === 'CN' ? 'A股' : stock.market === 'HK' ? '港股' : '美股'}
      </div>

      <div className="flex justify-between items-start mb-2 pr-6">
        <div>
          <h3 className="text-lg font-bold text-white flex items-center">
             {stock.symbol}
          </h3>
          <p className="text-xs text-slate-400 truncate max-w-[120px]">{stock.name}</p>
        </div>
        <div className={`flex items-center text-sm font-medium ${stock.changePercent >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
          {stock.changePercent >= 0 ? <TrendingUp size={16} className="mr-1" /> : <TrendingDown size={16} className="mr-1" />}
          {stock.changePercent > 0 ? '+' : ''}{stock.changePercent}%
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 mt-4">
        <div className="bg-slate-900/50 p-2 rounded-lg">
            <div className="flex items-center text-slate-400 mb-1 text-xs">
                <PieChart size={12} className="mr-1" /> 机构比例
            </div>
            <div className="text-sm font-semibold text-slate-200">{stock.institutionalHoldingPct}%</div>
        </div>
        <div className="bg-slate-900/50 p-2 rounded-lg">
            <div className="flex items-center text-slate-400 mb-1 text-xs">
                <Briefcase size={12} className="mr-1" /> 持仓市值
            </div>
            <div className="text-sm font-semibold text-slate-200">{stock.currency}{stock.fundHoldingAmount}B</div>
        </div>
      </div>
    </div>
  );
};