import React from "react";
import { 
  Globe, 
  Users, 
  BarChart3, 
  PieChart, 
  Library, 
  Sparkles, 
  User,
  Search,
  Anchor,
  TrendingUp,
  Target,
  Ship,
  ArrowUpRight,
  AlertTriangle,
  MoreHorizontal
} from "lucide-react";
import { useNavigate } from "react-router-dom";

/**
 * 马士基官方七角星 Logo
 */
const MaerskLogo = () => (
  <svg width="32" height="32" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="100" height="100" rx="6" fill="#42B0D5" />
    <path 
      d="M50 15L56.5 38.5H81L61.5 53L68 76.5L50 62L32 76.5L38.5 53L19 38.5H43.5L50 15Z" 
      fill="white" 
    />
  </svg>
);

/**
 * 市场份额迷你进度条组件
 */
const MarketShareBar = ({ label, percentage, color }) => (
  <div className="mb-4">
    <div className="flex justify-between text-xs font-medium mb-1 text-[#00243D]">
      <span>{label}</span>
      <span>{percentage}%</span>
    </div>
    <div className="w-full bg-gray-100 rounded-full h-2">
      <div 
        className="h-2 rounded-full transition-all duration-500" 
        style={{ width: `${percentage}%`, backgroundColor: color }}
      ></div>
    </div>
  </div>
);

/**
 * 竞争对手动态卡片
 */
const CompetitorAlert = ({ title, company, impact, time }) => (
  <div className="flex gap-4 p-4 border-b border-gray-50 hover:bg-gray-50 transition-colors cursor-pointer group">
    <div className="flex-shrink-0 mt-1">
      <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
    </div>
    <div className="flex-1">
      <div className="flex justify-between items-start">
        <span className="text-xs font-bold text-[#42B0D5] bg-blue-50 px-2 py-0.5 rounded mb-1 inline-block">
          {company}
        </span>
        <span className="text-xs text-gray-400">{time}</span>
      </div>
      <h4 className="text-sm font-bold text-[#00243D] group-hover:text-[#42B0D5] transition-colors leading-snug">
        {title}
      </h4>
      <div className="mt-2 flex items-center gap-2 text-xs text-gray-500">
        <AlertTriangle size={12} className="text-yellow-500" />
        <span>Impact: <span className="font-medium text-[#00243D]">{impact}</span></span>
      </div>
    </div>
  </div>
);

const CompetitiveLandscape = () => {
  const navigate = useNavigate();

  // 导航配置：competition path 为 null
  const navConfig = [
    { id: 'macro', text: "宏观经济", icon: <Globe size={18} />, path: "/" },
    { id: 'customer', text: "客户分析", icon: <Users size={18} />, path: "/customer-analysis" },
    { id: 'industry', text: "产业研究", icon: <BarChart3 size={18} />, path: "/industry-research" },
    { id: 'competition', text: "竞争格局", icon: <PieChart size={18} />, path: null }, // Active
    { id: 'knowledge', text: "知识库", icon: <Library size={18} />, path: "/knowledge-base" },
  ];

  const handleNavClick = (item) => {
    if (item.path) navigate(item.path);
  };

  return (
    <div className="flex min-h-screen bg-white font-sans text-[#00243D]">
      
      {/* ==================== 侧边栏 ==================== */}
      <aside className="w-64 bg-white border-r border-gray-100 flex-shrink-0 sticky top-0 h-screen hidden md:flex flex-col z-30">
        <div className="p-8 border-b border-gray-50">
          <div className="flex items-center gap-3 font-bold text-xl tracking-[0.15em]">
            <MaerskLogo />
            <span className="text-[#00243D]">MAERSK</span>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1 mt-4">
          {navConfig.map((item) => (
            <div 
              key={item.id}
              onClick={() => handleNavClick(item)}
              className={`flex items-center gap-3 px-4 py-2.5 rounded-lg cursor-pointer transition-all ${
                item.id === 'competition' 
                  ? "bg-[#F3F4F6] text-[#00243D] font-bold border-l-4 border-[#42B0D5]" 
                  : "text-gray-500 hover:bg-gray-50 hover:text-[#00243D]"
              }`}
            >
              <div className={item.id === 'competition' ? "text-[#42B0D5]" : "text-gray-400"}>
                {item.icon}
              </div>
              <span className="text-sm tracking-wide">{item.text}</span>
            </div>
          ))}
        </nav>

        <div className="p-4 border-t border-gray-50">
          <button 
            onClick={() => navigate("/ai-search")}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg bg-[#F0F9FF] border border-[#42B0D5]/20 hover:bg-[#42B0D5] hover:text-white transition-all group"
          >
            <Sparkles size={18} className="text-[#42B0D5] group-hover:text-white" /> 
            <span className="text-sm font-medium">AI 聚合搜索</span>
          </button>
        </div>
      </aside>

      {/* ==================== 主内容区域 ==================== */}
      <main className="flex-1 overflow-y-auto bg-[#F8FAFC]">
        {/* Header */}
        <header className="sticky top-0 z-20 flex justify-between items-center px-8 py-5 bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-sm">
          <div className="flex items-center gap-2">
            <div className="w-1 h-5 bg-[#42B0D5] rounded-full"></div>
            <div className="text-sm font-bold tracking-wide text-gray-500 uppercase">
              Market Intelligence / <span className="text-[#00243D]">竞争格局分析</span>
            </div>
          </div>
          <div className="flex items-center gap-5">
            <div className="p-2 text-gray-400 hover:text-[#42B0D5] cursor-pointer">
              <Search size={20} />
            </div>
            <div className="w-8 h-8 rounded-full bg-[#00243D] text-white flex items-center justify-center shadow-lg hover:bg-[#42B0D5] cursor-pointer">
              <User size={14} />
            </div>
          </div>
        </header>

        {/* 竞争格局内容区 */}
        <div className="p-8 max-w-[1600px] mx-auto space-y-8">
          
          {/* Section 1: 顶部核心概览 */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
             <div className="bg-[#00243D] text-white p-6 rounded-2xl flex flex-col justify-between">
                <div>
                  <div className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-2">My Global Rank</div>
                  <div className="text-4xl font-bold">#2</div>
                </div>
                <div className="mt-4 flex items-center gap-2 text-sm text-gray-300">
                   <Anchor size={16} className="text-[#42B0D5]" /> 
                   <span>Total Fleet: 712 Ships</span>
                </div>
             </div>

             <div className="bg-white p-6 rounded-2xl border border-gray-100 col-span-1 md:col-span-3 flex items-center justify-between">
                <div className="flex-1 px-4 border-r border-gray-100">
                   <div className="text-sm text-gray-500 mb-1">Total Capacity (TEU)</div>
                   <div className="text-2xl font-bold text-[#00243D]">4.1M <span className="text-sm text-green-600 font-medium ml-2">+2.4%</span></div>
                </div>
                <div className="flex-1 px-4 border-r border-gray-100">
                   <div className="text-sm text-gray-500 mb-1">Orderbook Ratio</div>
                   <div className="text-2xl font-bold text-[#00243D]">9.2% <span className="text-sm text-gray-400 font-medium ml-2">Conservative</span></div>
                </div>
                <div className="flex-1 px-4">
                   <div className="text-sm text-gray-500 mb-1">Sustainability Index</div>
                   <div className="text-2xl font-bold text-[#00243D]">A+ <span className="text-sm text-green-600 font-medium ml-2">Leading</span></div>
                </div>
             </div>
          </div>

          {/* Section 2: 左右布局 - 排名表 & 动态雷达 */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* 左侧：全球运力排名 (占2/3) */}
            <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 overflow-hidden">
               <div className="p-6 border-b border-gray-50 flex justify-between items-center">
                  <div>
                    <h3 className="text-lg font-bold text-[#00243D]">Top 10 Global Carriers</h3>
                    <p className="text-sm text-gray-400">Real-time capacity and orderbook analysis</p>
                  </div>
                  <button className="text-sm text-[#42B0D5] font-bold hover:underline">View Full Report</button>
               </div>
               
               <div className="overflow-x-auto">
                 <table className="w-full text-left">
                    <thead>
                       <tr className="bg-gray-50 text-xs font-bold text-gray-500 uppercase tracking-wider">
                          <th className="px-6 py-4">Rank</th>
                          <th className="px-6 py-4">Operator</th>
                          <th className="px-6 py-4 text-right">TEU Capacity</th>
                          <th className="px-6 py-4 text-right">Market Share</th>
                          <th className="px-6 py-4 text-right">Orderbook</th>
                       </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50 text-sm text-[#00243D]">
                       {[
                          { rank: 1, name: "MSC", teu: "5,720,000", share: 19.8, order: "1.2M", me: false },
                          { rank: 2, name: "MAERSK", teu: "4,140,000", share: 14.6, order: "380K", me: true },
                          { rank: 3, name: "CMA CGM", teu: "3,650,000", share: 12.9, order: "1.1M", me: false },
                          { rank: 4, name: "COSCO", teu: "3,080,000", share: 10.9, order: "450K", me: false },
                          { rank: 5, name: "Hapag-Lloyd", teu: "1,980,000", share: 6.9, order: "220K", me: false },
                       ].map((row) => (
                          <tr key={row.rank} className={`${row.me ? 'bg-[#F0F9FF]' : 'hover:bg-gray-50'} transition-colors`}>
                             <td className="px-6 py-4 font-bold text-gray-400">#{row.rank}</td>
                             <td className="px-6 py-4 font-bold flex items-center gap-2">
                                {row.name}
                                {row.me && <span className="text-[10px] bg-[#42B0D5] text-white px-1.5 py-0.5 rounded">YOU</span>}
                             </td>
                             <td className="px-6 py-4 text-right font-mono">{row.teu}</td>
                             <td className="px-6 py-4 text-right">{row.share}%</td>
                             <td className="px-6 py-4 text-right text-gray-500">{row.order}</td>
                          </tr>
                       ))}
                    </tbody>
                 </table>
               </div>
            </div>

            {/* 右侧：市场份额分布 & 动态雷达 (占1/3) */}
            <div className="space-y-6">
               
               {/* 市场份额图表 */}
               <div className="bg-white p-6 rounded-2xl border border-gray-100">
                  <h3 className="text-lg font-bold text-[#00243D] mb-4">Share Distribution</h3>
                  <MarketShareBar label="MSC" percentage={19.8} color="#1f2937" />
                  <MarketShareBar label="Maersk" percentage={14.6} color="#42B0D5" />
                  <MarketShareBar label="CMA CGM" percentage={12.9} color="#ef4444" />
                  <MarketShareBar label="Others" percentage={52.7} color="#e5e7eb" />
               </div>

               {/* 竞争对手动态 */}
               <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden flex flex-col h-[360px]">
                  <div className="p-6 border-b border-gray-50 bg-[#F8FAFC]">
                     <div className="flex items-center gap-2">
                        <Target size={18} className="text-red-500" />
                        <h3 className="text-md font-bold text-[#00243D]">Competitor Radar</h3>
                     </div>
                  </div>
                  <div className="flex-1 overflow-y-auto">
                     <CompetitorAlert 
                        title="Aggressive expansion on Trans-Pacific route via new alliance" 
                        company="MSC" 
                        impact="High"
                        time="2h ago"
                     />
                     <CompetitorAlert 
                        title="Acquisition of Bolloré Logistics completed" 
                        company="CMA CGM" 
                        impact="Medium"
                        time="1d ago"
                     />
                     <CompetitorAlert 
                        title="12 new Methanol dual-fuel vessels ordered" 
                        company="COSCO" 
                        impact="Low"
                        time="3d ago"
                     />
                  </div>
               </div>

            </div>
          </div>

        </div>
      </main>
    </div>
  );
};

export default CompetitiveLandscape;
