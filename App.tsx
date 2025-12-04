import React, { useState, useEffect } from 'react';
import { MOCK_STOCKS } from './services/mockData';
import { Stock, MarketType } from './types';
import { StockCard } from './components/StockCard';
import { DetailPanel } from './components/DetailPanel';
import { LayoutDashboard, LineChart, Search, Zap, Globe, Bot, Cpu } from 'lucide-react';
import { generateMarketReport } from './services/geminiService';

const App = () => {
  const [stocks, setStocks] = useState<Stock[]>(MOCK_STOCKS);
  const [activeMarket, setActiveMarket] = useState<MarketType>('US');
  // Initialize selected stock based on filtered list to prevent empty state issues
  const [selectedStock, setSelectedStock] = useState<Stock | null>(null);
  
  const [marketReport, setMarketReport] = useState<string>('');
  const [isGeneratingReport, setIsGeneratingReport] = useState<boolean>(false);

  // Filter stocks based on active market
  const filteredStocks = stocks.filter(stock => stock.market === activeMarket);
  
  // Sort by fund holding amount descending
  const rankedStocks = [...filteredStocks].sort((a, b) => b.fundHoldingAmount - a.fundHoldingAmount);

  // Set default selection when market changes
  useEffect(() => {
    if (rankedStocks.length > 0) {
        setSelectedStock(rankedStocks[0]);
    } else {
        setSelectedStock(null);
    }
    // Clear previous market report when switching markets
    setMarketReport('');
  }, [activeMarket]);

  // Simulate live updates
  useEffect(() => {
    const interval = setInterval(() => {
      setStocks(currentStocks => {
        return currentStocks.map(s => ({
          ...s,
          price: s.price + (Math.random() - 0.5) * (s.market === 'HK' ? 0.5 : 0.2), // Vary volatility by market
          lastUpdated: new Date().toISOString()
        }));
      });
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const handleGenerateReport = async () => {
    setIsGeneratingReport(true);
    // Generate report only for the currently viewed market
    const report = await generateMarketReport(rankedStocks, activeMarket);
    setMarketReport(report);
    setIsGeneratingReport(false);
  };

  const tabs: {id: MarketType, label: string}[] = [
      { id: 'US', label: '美股 (US)' },
      { id: 'CN', label: 'A股 (A-Shares)' },
      { id: 'HK', label: '港股 (HKEx)' },
  ];

  const getMarketDisplayName = (code: string) => {
      switch(code) {
          case 'US': return '美股';
          case 'CN': return 'A股';
          case 'HK': return '港股';
          default: return code;
      }
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-950">
      {/* Navigation Bar */}
      <nav className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-indigo-600 p-2 rounded-lg">
                <Bot className="text-white" size={24} />
            </div>
            <div>
                <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-cyan-400">
                AI 产业链与机器人追踪
                </h1>
                <p className="text-[10px] text-slate-400 leading-none">Institutional AI & Robotics Tracker</p>
            </div>
          </div>
          <div className="flex items-center space-x-6">
            <div className="hidden md:flex items-center text-sm text-slate-400 space-x-1">
                <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
                <span>实时监控中</span>
            </div>
            <div className="bg-slate-800 p-2 rounded-full border border-slate-700">
                <Search size={20} className="text-slate-400" />
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Rankings & List */}
        <div className="lg:col-span-4 flex flex-col space-y-6">
            
            {/* Market Switcher Tabs */}
            <div className="flex space-x-1 bg-slate-900 p-1 rounded-xl border border-slate-800">
                {tabs.map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveMarket(tab.id)}
                        className={`flex-1 py-2 text-xs font-medium rounded-lg transition-all duration-200 ${
                            activeMarket === tab.id 
                            ? 'bg-slate-700 text-white shadow-md' 
                            : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                        }`}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* Report Generator Widget */}
            <div className="bg-gradient-to-br from-indigo-900/20 to-slate-900 border border-indigo-500/20 rounded-xl p-5">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="font-semibold text-white flex items-center">
                        <Cpu size={18} className="mr-2 text-cyan-400" />
                        AI 资金风向标: <span className="ml-1 text-indigo-300">{getMarketDisplayName(activeMarket)}</span>
                    </h2>
                    <button 
                        onClick={handleGenerateReport}
                        disabled={isGeneratingReport}
                        className="text-xs bg-indigo-600 hover:bg-indigo-500 text-white px-3 py-1 rounded-md transition-colors disabled:opacity-50"
                    >
                        {isGeneratingReport ? '分析中...' : '生成赛道报告'}
                    </button>
                </div>
                <div className="text-sm text-slate-300 min-h-[60px]">
                    {marketReport ? (
                        <div className="prose prose-invert prose-sm">
                            {marketReport.split('\n').map((line, i) => <p key={i} className="my-1">{line}</p>)}
                        </div>
                    ) : (
                        <p className="text-slate-500 italic">点击生成以分析{getMarketDisplayName(activeMarket)}市场 AI 与机器人板块的机构动向...</p>
                    )}
                </div>
            </div>

            {/* Stock List */}
            <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden flex-1 flex flex-col">
                <div className="p-4 border-b border-slate-800 flex justify-between items-center">
                    <h2 className="font-semibold text-slate-200 flex items-center">
                        <LayoutDashboard size={18} className="mr-2" />
                        机构重仓排名
                    </h2>
                    <span className="text-xs text-slate-500 uppercase tracking-wider">按持仓市值</span>
                </div>
                <div className="overflow-y-auto flex-1 p-3 space-y-3 max-h-[calc(100vh-400px)]">
                    {rankedStocks.map((stock) => (
                        <StockCard 
                            key={stock.symbol} 
                            stock={stock} 
                            onClick={(s) => setSelectedStock(s)} 
                            isSelected={selectedStock?.symbol === stock.symbol}
                        />
                    ))}
                    {rankedStocks.length === 0 && (
                         <div className="text-center p-8 text-slate-500">
                             暂无该市场数据。
                         </div>
                    )}
                </div>
            </div>
        </div>

        {/* Right Column: Details & Charts */}
        <div className="lg:col-span-8 bg-slate-900/30 border border-slate-800 rounded-xl p-6 relative">
            {selectedStock ? (
                <DetailPanel stock={selectedStock} />
            ) : (
                <div className="h-full flex flex-col items-center justify-center text-slate-500">
                    <Bot size={48} className="mb-4 opacity-50" />
                    <p>请选择左侧 AI 产业链或机器人个股</p>
                </div>
            )}
        </div>

      </main>
    </div>
  );
};

export default App;