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
  Car,          // 汽车行业
  ShoppingBag,  // 零售行业
  Zap,          // 高科技/电子
  Thermometer,  // 医药/冷链
  ArrowRight,
  Download,
  FileText,
  TrendingUp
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
 * 行业卡片组件 (Industry Card)
 */
const IndustryCard = ({ icon, name, trend, volume, tags }) => (
  <div className="bg-white p-6 rounded-2xl border border-gray-100 hover:border-[#42B0D5]/30 hover:shadow-lg hover:shadow-blue-900/5 transition-all group cursor-pointer">
    <div className="flex justify-between items-start mb-4">
      <div className="p-3 bg-gray-50 rounded-xl text-[#00243D] group-hover:bg-[#00243D] group-hover:text-white transition-colors">
        {icon}
      </div>
      <div className={`px-2 py-1 rounded text-xs font-bold ${trend > 0 ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
        {trend > 0 ? '+' : ''}{trend}% YoY
      </div>
    </div>
    <h3 className="text-lg font-bold text-[#00243D] mb-1">{name}</h3>
    <p className="text-sm text-gray-500 mb-4">Vol: {volume}</p>
    
    <div className="flex flex-wrap gap-2">
      {tags.map((tag, i) => (
        <span key={i} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded border border-gray-200">
          {tag}
        </span>
      ))}
    </div>
  </div>
);

/**
 * 产业研究报告列表项
 */
const ReportItem = ({ title, date, category }) => (
  <div className="flex items-center justify-between p-4 border-b border-gray-50 hover:bg-gray-50 transition-colors group cursor-pointer">
    <div className="flex items-center gap-4">
      <div className="p-2 bg-blue-50 text-[#42B0D5] rounded-lg">
        <FileText size={20} />
      </div>
      <div>
        <h4 className="text-sm font-bold text-[#00243D] group-hover:text-[#42B0D5] transition-colors">{title}</h4>
        <div className="flex items-center gap-3 mt-1">
          <span className="text-xs text-gray-400">{date}</span>
          <span className="text-xs bg-gray-100 px-1.5 py-0.5 rounded text-gray-500">{category}</span>
        </div>
      </div>
    </div>
    <button className="text-gray-300 group-hover:text-[#00243D] transition-colors">
      <Download size={18} />
    </button>
  </div>
);

const IndustryResearch = () => {
  const navigate = useNavigate();

  // 导航配置：当前页 industry path 为 null
  const navConfig = [
    { id: 'macro', text: "宏观经济", icon: <Globe size={18} />, path: "/" },
    { id: 'customer', text: "客户分析", icon: <Users size={18} />, path: "/customer-analysis" },
    { id: 'industry', text: "产业研究", icon: <BarChart3 size={18} />, path: null }, // Active
    { id: 'competition', text: "竞争格局", icon: <PieChart size={18} />, path: "/competitive-landscape" },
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
                item.id === 'industry' 
                  ? "bg-[#F3F4F6] text-[#00243D] font-bold border-l-4 border-[#42B0D5]" 
                  : "text-gray-500 hover:bg-gray-50 hover:text-[#00243D]"
              }`}
            >
              <div className={item.id === 'industry' ? "text-[#42B0D5]" : "text-gray-400"}>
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
              Verticals & Markets / <span className="text-[#00243D]">产业研究看板</span>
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

        {/* 产业研究内容 */}
        <div className="p-8 max-w-[1600px] mx-auto space-y-8">
          
          {/* Section 1: 头部标题与筛选 */}
          <div className="flex justify-between items-end">
            <div>
              <h1 className="text-2xl font-bold text-[#00243D]">Sector Performance</h1>
              <p className="text-gray-500 mt-1">Real-time logistics demand monitoring across key verticals.</p>
            </div>
            <div className="flex gap-3">
               <button className="px-4 py-2 bg-white border border-gray-200 text-sm font-medium text-gray-600 rounded-lg hover:bg-gray-50">
                 Global View
               </button>
               <button className="px-4 py-2 bg-[#00243D] text-sm font-medium text-white rounded-lg hover:bg-[#00243D]/90">
                 Filter by Region
               </button>
            </div>
          </div>

          {/* Section 2: 行业卡片矩阵 */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <IndustryCard 
              name="Automotive" 
              icon={<Car size={24} />} 
              trend={14.2} 
              volume="High Demand"
              tags={["EV Batteries", "Just-in-Time"]}
            />
            <IndustryCard 
              name="FMCG & Retail" 
              icon={<ShoppingBag size={24} />} 
              trend={-2.5} 
              volume="Moderate"
              tags={["Inventory Overhang", "Seasonality"]}
            />
            <IndustryCard 
              name="High Tech" 
              icon={<Zap size={24} />} 
              trend={8.7} 
              volume="Stable"
              tags={["Semiconductors", "Air Freight"]}
            />
            <IndustryCard 
              name="Pharma & Cold Chain" 
              icon={<Thermometer size={24} />} 
              trend={18.4} 
              volume="Critical"
              tags={["Vaccines", "Temp Control"]}
            />
          </div>

          {/* Section 3: 左右布局 - 趋势深度分析 & 报告下载 */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* 左侧：市场深度图表区域 (占2/3) */}
            <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 p-8">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <TrendingUp size={20} className="text-[#42B0D5]"/>
                  <h3 className="text-lg font-bold text-[#00243D]">Supply Chain Resilience Index</h3>
                </div>
                <select className="bg-gray-50 border border-gray-200 text-sm rounded-lg px-3 py-1.5 focus:outline-none focus:border-[#42B0D5]">
                  <option>Last 12 Months</option>
                  <option>Year to Date</option>
                </select>
              </div>
              
              {/* 模拟图表区域 */}
              <div className="h-64 bg-gradient-to-r from-gray-50 to-white rounded-xl border border-dashed border-gray-200 flex items-center justify-center relative overflow-hidden">
                <div className="absolute bottom-0 left-0 right-0 h-1/2 flex items-end justify-around px-8 opacity-50">
                    {[40, 60, 45, 70, 85, 60, 75, 50].map((h, i) => (
                      <div key={i} style={{height: `${h}%`}} className="w-8 bg-[#42B0D5] rounded-t-sm"></div>
                    ))}
                </div>
                <span className="text-gray-400 font-medium z-10 bg-white/80 px-4 py-2 rounded-lg backdrop-blur-sm">
                  Interactive Chart Visualization
                </span>
              </div>
              
              <div className="mt-6 grid grid-cols-2 gap-4">
                 <div className="p-4 bg-gray-50 rounded-xl">
                    <div className="text-sm text-gray-500">Disruption Risk</div>
                    <div className="text-xl font-bold text-[#00243D] mt-1">Low <span className="text-xs font-normal text-green-600 bg-green-100 px-2 py-0.5 rounded-full ml-2">-15%</span></div>
                 </div>
                 <div className="p-4 bg-gray-50 rounded-xl">
                    <div className="text-sm text-gray-500">Freight Rate Index</div>
                    <div className="text-xl font-bold text-[#00243D] mt-1">1,240 <span className="text-xs font-normal text-red-600 bg-red-100 px-2 py-0.5 rounded-full ml-2">+3%</span></div>
                 </div>
              </div>
            </div>

            {/* 右侧：最新研报列表 (占1/3) */}
            <div className="bg-white rounded-2xl border border-gray-100 flex flex-col">
              <div className="p-6 border-b border-gray-50">
                <h3 className="text-lg font-bold text-[#00243D]">Latest Insights</h3>
                <p className="text-xs text-gray-400 mt-1">Exclusive industry reports for download</p>
              </div>
              
              <div className="flex-1 overflow-y-auto">
                <ReportItem 
                  title="2026 Q1 Automotive Logistics Outlook" 
                  date="Feb 02, 2026" 
                  category="Auto"
                />
                <ReportItem 
                  title="The Green Transition in FMCG" 
                  date="Jan 28, 2026" 
                  category="Sustainability"
                />
                <ReportItem 
                  title="Asia-Pacific Cold Chain Growth" 
                  date="Jan 15, 2026" 
                  category="Pharma"
                />
                <ReportItem 
                  title="Impact of AI on Port Efficiency" 
                  date="Jan 10, 2026" 
                  category="Tech"
                />
              </div>

              <div className="p-4 border-t border-gray-50">
                <button className="w-full py-2.5 text-sm font-bold text-[#42B0D5] hover:bg-blue-50 rounded-lg transition-colors flex items-center justify-center gap-2">
                  View Knowledge Base <ArrowRight size={16} />
                </button>
              </div>
            </div>

          </div>

        </div>
      </main>
    </div>
  );
};

export default IndustryResearch;
