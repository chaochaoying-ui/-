import React, { useEffect, useState } from 'react';
import { Stock } from '../types';
import { analyzeStockSentiment } from '../services/geminiService';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from 'recharts';
import { Sparkles, Loader2, Users, ArrowUpRight, ArrowDownRight, Activity } from 'lucide-react';

interface DetailPanelProps {
  stock: Stock;
}

export const DetailPanel: React.FC<DetailPanelProps> = ({ stock }) => {
  const [analysis, setAnalysis] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    let isMounted = true;
    const fetchAnalysis = async () => {
      setLoading(true);
      setAnalysis('');
      const result = await analyzeStockSentiment(stock);
      if (isMounted) {
        setAnalysis(result);
        setLoading(false);
      }
    };

    fetchAnalysis();

    return () => { isMounted = false; };
  }, [stock]);

  // Transform history for chart
  const chartData = stock.history.map(h => ({
    date: h.date,
    amount: h.amount,
    type: h.type
  })).reverse();

  return (
    <div className="h-full flex flex-col space-y-6">
      {/* Header */}
      <div className="border-b border-slate-700 pb-4">
        <div className="flex justify-between items-start">
            <h2 className="text-3xl font-bold text-white flex items-center">
            {stock.name} 
            <span className="ml-3 text-sm px-2 py-1 bg-slate-800 text-slate-300 rounded-md border border-slate-700">
                {stock.sector}
            </span>
            </h2>
             <span className="text-xs font-bold px-2 py-1 rounded bg-slate-800 text-slate-400 border border-slate-700">
                {stock.market === 'CN' ? 'A股' : stock.market === 'HK' ? '港股' : '美股'}
            </span>
        </div>
        
        <div className="mt-2 text-slate-400 text-sm flex space-x-4">
             <span>当前价格: <span className="text-white font-mono">{stock.currency}{stock.price.toFixed(2)}</span></span>
             <span className="text-slate-600">|</span>
             <span>最后更新: {new Date(stock.lastUpdated).toLocaleTimeString()}</span>
        </div>
      </div>

      {/* AI Analysis Section */}
      <div className="bg-indigo-950/30 border border-indigo-500/30 p-6 rounded-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-10">
            <Sparkles size={100} />
        </div>
        <div className="flex items-center space-x-2 mb-3 text-indigo-400">
            <Sparkles size={20} />
            <h3 className="font-semibold uppercase tracking-wider text-sm">Gemini 机构观点</h3>
        </div>
        <div className="relative z-10 min-h-[80px]">
            {loading ? (
                <div className="flex items-center space-x-3 text-slate-400">
                    <Loader2 className="animate-spin" />
                    <span>正在分析{stock.market === 'CN' ? 'A股' : stock.market === 'HK' ? '港股' : '美股'}机构动向...</span>
                </div>
            ) : (
                <p className="text-slate-200 leading-relaxed text-sm md:text-base">
                    {analysis}
                </p>
            )}
        </div>
      </div>

      {/* Chart Section */}
      <div className="flex-1 min-h-[300px] bg-slate-900/50 border border-slate-800 rounded-xl p-4">
        <h3 className="text-slate-400 text-sm font-semibold mb-4 flex items-center">
            <Activity size={16} className="mr-2" />
            近期资金流向 (单位: 百万 {stock.currency})
        </h3>
        <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="date" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => `${stock.currency}${val}M`} />
                <Tooltip 
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', color: '#f1f5f9' }}
                    itemStyle={{ color: '#94a3b8' }}
                    labelFormatter={(label) => `日期: ${label}`}
                    formatter={(value: number) => [`${stock.currency}${value}M`, '变动金额']}
                />
                <Legend />
                <Bar dataKey="amount" fill="#6366f1" radius={[4, 4, 0, 0]} name="持仓变动" />
            </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Recent Changes List */}
      <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-4">
         <h3 className="text-slate-400 text-sm font-semibold mb-4 flex items-center">
            <Users size={16} className="mr-2" />
            近期机构交易记录
        </h3>
        <div className="space-y-3">
            {stock.history.map((h, i) => (
                <div key={i} className="flex justify-between items-center p-3 bg-slate-950/50 rounded-lg border border-slate-800/50">
                    <div className="flex items-center space-x-3">
                        <div className={`p-2 rounded-full ${h.type === 'increase' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-rose-500/10 text-rose-500'}`}>
                            {h.type === 'increase' ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
                        </div>
                        <div>
                            <div className="text-sm font-medium text-slate-200">{h.institution}</div>
                            <div className="text-xs text-slate-500">{h.date}</div>
                        </div>
                    </div>
                    <div className={`font-mono text-sm font-bold ${h.type === 'increase' ? 'text-emerald-400' : 'text-rose-400'}`}>
                        {h.type === 'increase' ? '增持' : '减持'} {stock.currency}{h.amount}M
                    </div>
                </div>
            ))}
        </div>
      </div>
    </div>
  );
};