import { Stock } from '../types';

// Helper to generate history
const generateHistory = (institutions: string[]): Stock['history'] => {
  return Array.from({ length: 5 }).map((_, i) => ({
    date: new Date(Date.now() - i * 86400000 * 3).toISOString().split('T')[0],
    type: Math.random() > 0.4 ? 'increase' : 'decrease',
    amount: parseFloat((Math.random() * 50).toFixed(2)),
    institution: institutions[Math.floor(Math.random() * institutions.length)],
  }));
};

const US_INSTITUTIONS = ['BlackRock', 'Vanguard', 'State Street', 'Ark Invest', 'Baillie Gifford', 'Bridgewater'];
const CN_INSTITUTIONS = ['香港中央结算', '社保基金', '易方达', '高毅资产', '睿远基金', '华夏基金'];
const HK_INSTITUTIONS = ['Southbound Stock Connect', 'BlackRock', 'JPMorgan', 'HSBC', 'Vanguard', 'Fidelity'];

export const MOCK_STOCKS: Stock[] = [
  // US Market - AI & Robotics Leaders
  {
    symbol: 'NVDA',
    name: 'NVIDIA Corp',
    sector: 'AI 算力芯片',
    price: 920.50,
    changePercent: 3.2,
    institutionalHoldingPct: 68.5,
    fundHoldingAmount: 450.5,
    topHolders: ['Vanguard', 'BlackRock', 'Fidelity'],
    history: generateHistory(US_INSTITUTIONS),
    lastUpdated: new Date().toISOString(),
    market: 'US',
    currency: '$'
  },
  {
    symbol: 'TSLA',
    name: 'Tesla Inc',
    sector: '具身机器人/自动驾驶',
    price: 175.20,
    changePercent: 1.5,
    institutionalHoldingPct: 42.1,
    fundHoldingAmount: 120.2,
    topHolders: ['Vanguard', 'BlackRock', 'Ark Invest'],
    history: generateHistory(US_INSTITUTIONS),
    lastUpdated: new Date().toISOString(),
    market: 'US',
    currency: '$'
  },
  {
    symbol: 'SMCI',
    name: 'Super Micro Computer',
    sector: 'AI 服务器',
    price: 860.15,
    changePercent: -2.1,
    institutionalHoldingPct: 55.0,
    fundHoldingAmount: 45.8,
    topHolders: ['BlackRock', 'State Street'],
    history: generateHistory(US_INSTITUTIONS),
    lastUpdated: new Date().toISOString(),
    market: 'US',
    currency: '$'
  },
  {
    symbol: 'AVGO',
    name: 'Broadcom Inc',
    sector: 'AI 网络芯片',
    price: 1350.40,
    changePercent: 0.8,
    institutionalHoldingPct: 78.2,
    fundHoldingAmount: 210.5,
    topHolders: ['Capital Group', 'Vanguard'],
    history: generateHistory(US_INSTITUTIONS),
    lastUpdated: new Date().toISOString(),
    market: 'US',
    currency: '$'
  },
  
  // CN Market (A-Shares) - AI Chain & Robotics
  {
    symbol: '601138.SH',
    name: '工业富联',
    sector: 'AI 服务器',
    price: 24.50,
    changePercent: 4.1,
    institutionalHoldingPct: 48.5,
    fundHoldingAmount: 85.5,
    topHolders: ['香港中央结算', '易方达', '证金公司'],
    history: generateHistory(CN_INSTITUTIONS),
    lastUpdated: new Date().toISOString(),
    market: 'CN',
    currency: '¥'
  },
  {
    symbol: '300308.SZ',
    name: '中际旭创',
    sector: '光模块 (CPO)',
    price: 155.30,
    changePercent: 2.5,
    institutionalHoldingPct: 35.1,
    fundHoldingAmount: 42.2,
    topHolders: ['香港中央结算', '兴全基金', '社保基金'],
    history: generateHistory(CN_INSTITUTIONS),
    lastUpdated: new Date().toISOString(),
    market: 'CN',
    currency: '¥'
  },
  {
    symbol: '688256.SH',
    name: '寒武纪',
    sector: 'AI 芯片',
    price: 198.15,
    changePercent: -1.3,
    institutionalHoldingPct: 25.4,
    fundHoldingAmount: 30.5,
    topHolders: ['招商银行', '华夏基金'],
    history: generateHistory(CN_INSTITUTIONS),
    lastUpdated: new Date().toISOString(),
    market: 'CN',
    currency: '¥'
  },
  {
    symbol: '300124.SZ',
    name: '汇川技术',
    sector: '具身机器人/精密控制',
    price: 63.80,
    changePercent: 1.8,
    institutionalHoldingPct: 52.2,
    fundHoldingAmount: 72.1,
    topHolders: ['香港中央结算', '睿远基金', '高毅资产'],
    history: generateHistory(CN_INSTITUTIONS),
    lastUpdated: new Date().toISOString(),
    market: 'CN',
    currency: '¥'
  },
  {
    symbol: '002747.SZ',
    name: '埃斯顿',
    sector: '工业/具身机器人',
    price: 18.60,
    changePercent: 3.2,
    institutionalHoldingPct: 38.5,
    fundHoldingAmount: 15.3,
    topHolders: ['大成基金', '社保基金'],
    history: generateHistory(CN_INSTITUTIONS),
    lastUpdated: new Date().toISOString(),
    market: 'CN',
    currency: '¥'
  },

  // HK Market - Robotics & AI
  {
    symbol: '9880.HK',
    name: '优必选',
    sector: '具身机器人',
    price: 188.40,
    changePercent: 8.5,
    institutionalHoldingPct: 18.2,
    fundHoldingAmount: 12.5,
    topHolders: ['启明创投', 'Tencent'],
    history: generateHistory(HK_INSTITUTIONS),
    lastUpdated: new Date().toISOString(),
    market: 'HK',
    currency: 'HK$'
  },
  {
    symbol: '0992.HK',
    name: '联想集团',
    sector: 'AI PC/服务器',
    price: 9.85,
    changePercent: 1.2,
    institutionalHoldingPct: 45.6,
    fundHoldingAmount: 25.3,
    topHolders: ['Southbound', 'BlackRock'],
    history: generateHistory(HK_INSTITUTIONS),
    lastUpdated: new Date().toISOString(),
    market: 'HK',
    currency: 'HK$'
  },
  {
    symbol: '0020.HK',
    name: '商汤-W',
    sector: 'AI 大模型',
    price: 1.45,
    changePercent: -0.5,
    institutionalHoldingPct: 22.5,
    fundHoldingAmount: 10.8,
    topHolders: ['Softbank', 'Alibaba'],
    history: generateHistory(HK_INSTITUTIONS),
    lastUpdated: new Date().toISOString(),
    market: 'HK',
    currency: 'HK$'
  },
  {
    symbol: '1810.HK',
    name: '小米集团',
    sector: '智能硬件/机器人',
    price: 16.90,
    changePercent: 2.1,
    institutionalHoldingPct: 51.0,
    fundHoldingAmount: 65.2,
    topHolders: ['Vanguard', 'BlackRock', 'Morningside'],
    history: generateHistory(HK_INSTITUTIONS),
    lastUpdated: new Date().toISOString(),
    market: 'HK',
    currency: 'HK$'
  }
];