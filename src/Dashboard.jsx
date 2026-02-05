import React from "react";
import { 
  Globe, 
  Users, 
  BarChart3, 
  PieChart, 
  Library, 
  Sparkles, 
  User,
  Search 
} from "lucide-react";
import "./App.css";
import { useNavigate } from "react-router-dom";

// 引入三个核心业务模块 (保持原有内容显示)
import SectionOperational from "./SectionOperational";
import SectionTrade from "./SectionTrade";
import SectionRegional from "./SectionRegional";

/**
 * 马士基官方七角星 Logo 组件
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
 * 侧边栏导航项组件
 */
const NavItem = ({ icon, text, active = false, onClick }) => (
  <div 
    onClick={onClick}
    className={`flex items-center gap-3 px-4 py-2.5 rounded-lg cursor-pointer transition-all ${
      active 
        ? "bg-[#F3F4F6] text-[#00243D] font-bold border-l-4 border-[#42B0D5]" // 激活态增加左侧蓝条
        : "text-gray-500 hover:bg-gray-50 hover:text-[#00243D]"
    }`}
  >
    <div className={active ? "text-[#42B0D5]" : "text-gray-400"}>
      {icon}
    </div>
    <span className="text-sm tracking-wide">{text}</span>
  </div>
);

const Dashboard = () => {
  const navigate = useNavigate();

  // 定义导航菜单配置
  const navConfig = [
    { id: 'macro', text: "宏观经济", icon: <Globe size={18} />, path: null }, // path 为 null 表示不跳转
    { id: 'customer', text: "客户分析", icon: <Users size={18} />, path: "/customer-analysis" },
    { id: 'industry', text: "产业研究", icon: <BarChart3 size={18} />, path: "/industry-research" },
    { id: 'competition', text: "竞争格局", icon: <PieChart size={18} />, path: "/competitive-landscape" },
    { id: 'knowledge', text: "知识库", icon: <Library size={18} />, path: "/knowledge-base" },
  ];

  // 处理导航点击
  const handleNavClick = (item) => {
    if (item.path) {
      navigate(item.path);
    }
    // 如果没有 path (即宏观经济)，则什么都不做，保持在当前页
  };

  return (
    <div className="flex min-h-screen bg-white font-sans text-[#00243D]">
      
      {/* ==================== 侧边栏 ==================== */}
      <aside className="w-64 bg-white border-r border-gray-100 flex-shrink-0 sticky top-0 h-screen hidden md:flex flex-col z-30">
        {/* Logo 区域 */}
        <div className="p-8 border-b border-gray-50">
          <div className="flex items-center gap-3 font-bold text-xl tracking-[0.15em]">
            <MaerskLogo />
            <span className="text-[#00243D]">MAERSK</span>
          </div>
        </div>

        {/* 导航菜单 */}
        <nav className="flex-1 p-4 space-y-1 mt-4">
          {navConfig.map((item) => (
            <NavItem 
              key={item.id}
              icon={item.icon}
              text={item.text}
              // 只有宏观经济是激活状态
              active={item.id === 'macro'} 
              onClick={() => handleNavClick(item)}
            />
          ))}
        </nav>

        {/* 底部 AI 搜索 */}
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
        {/* 顶部 Header */}
        <header className="sticky top-0 z-20 flex justify-between items-center px-8 py-5 bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-sm">
          <div className="flex items-center gap-2">
            <div className="w-1 h-5 bg-[#42B0D5] rounded-full"></div>
            <div className="text-sm font-bold tracking-wide text-gray-500 uppercase">
              Macro Insights / <span className="text-[#00243D]">宏观经济看板</span>
            </div>
          </div>
          <div className="flex items-center gap-5">
            <div className="p-2 text-gray-400 hover:text-[#42B0D5] cursor-pointer transition-colors">
              <Search size={20} />
            </div>
            <div className="w-8 h-8 rounded-full bg-[#00243D] text-white flex items-center justify-center shadow-lg hover:bg-[#42B0D5] transition-colors cursor-pointer">
              <User size={14} />
            </div>
          </div>
        </header>

        {/* 核心内容展示区：按顺序加载三个模块 */}
        <div className="p-8 max-w-[1600px] mx-auto space-y-8">
          <SectionOperational />
          <SectionRegional />
          <SectionTrade />
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
