import { GoogleGenAI, Type } from "@google/genai";
import { Stock } from '../types';

const getAiClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.error("API_KEY is missing from environment variables.");
    throw new Error("API Key missing");
  }
  return new GoogleGenAI({ apiKey });
};

const getMarketName = (marketCode: string) => {
    switch(marketCode) {
        case 'CN': return 'A股 (中国)';
        case 'HK': return '港股';
        default: return '美股';
    }
}

export const analyzeStockSentiment = async (stock: Stock): Promise<string> => {
  try {
    const ai = getAiClient();
    const marketName = getMarketName(stock.market);
    
    const prompt = `
      请作为一名专注于人工智能（AI）和具身机器人产业链的资深基金经理，分析${stock.name} (${stock.symbol}) 在${marketName}市场的机构持仓数据。
      
      数据:
      - 细分领域: ${stock.sector} (属于AI产业链或具身机器人概念)
      - 机构持股比例: ${stock.institutionalHoldingPct}%
      - 基金持仓总值: ${stock.currency}${stock.fundHoldingAmount} Billion (十亿)
      - 近期主要持有人: ${stock.topHolders.join(', ')}
      - 价格走势: ${stock.changePercent > 0 ? '上涨' : '下跌'} ${Math.abs(stock.changePercent)}%
      
      任务: 
      1. 判断该机构持仓变动是否暗示了对AI算力建设或机器人商业化落地的信心。
      2. 提供一段简明分析（不超过3句话），解释为什么“聪明钱”在当前AI技术浪潮下关注该标的。
      
      要求: 请务必使用简体中文回答，语气专业。
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "暂无分析数据。";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "AI 分析暂时不可用，请检查 API Key。";
  }
};

export const generateMarketReport = async (stocks: Stock[], market: string): Promise<string> => {
    try {
        const ai = getAiClient();
        const marketName = getMarketName(market);
        
        // Filter top stocks for the prompt to save tokens and stay focused
        const topStocks = stocks
            .slice(0, 6)
            .map(s => `${s.name}(${s.sector})`)
            .join(', ');

        const prompt = `
        你是一名AI产业链与具身机器人领域的行业首席分析师。
        
        当前${marketName}市场中，机构资金持仓最高的AI相关个股如下: 
        ${topStocks}.
        
        请生成一份简短的市场执行摘要（列点说明，最多4行），分析：
        1. 资金目前更偏好基础设施（如光模块、芯片、服务器）还是应用端（如具身机器人、软件）？
        2. 对未来短期内的机构调仓趋势做一个简短预测。
        
        要求: 请务必使用简体中文回答，聚焦于硬科技赛道。
        `;

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
        });

        return response.text || "报告生成失败。";
    } catch (error) {
        console.error("Gemini API Error:", error);
        return "市场报告生成失败。";
    }
}