import React from "react";
import { Globe, Users, LayoutGrid, PieChart, Library, Sparkles, ArrowRight, User } from "lucide-react";
import { useNavigate } from "react-router-dom";
import "./App.css";
// 引入三个自包含 Section
import SectionOperational from "./SectionOperational";
import SectionTrade from "./SectionTrade";
import SectionRegional from "./SectionRegional";

const NavItem = ({ icon, text, active = false }) => (
  <div className={`flex items-center gap-3 px-4 py-2.5 rounded-lg cursor-pointer transition-all ${active ? "bg-gray-100 text-[#00243D] font-medium" : "text-gray-500 hover:bg-gray-50"}`}>
    <div className={active ? "text-[#42B0D5]" : "text-gray-400"}>{icon}</div>
    <span className="text-sm tracking-wide">{text}</span>
  </div>
);

const Dashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen bg-white font-sans text-[#00243D]">
      {/* 侧边栏 */}
      <aside className="w-64 bg-white border-r border-gray-100 flex-shrink-0 sticky top-0 h-screen hidden md:flex flex-col">
        <div className="p-8 border-b border-gray-50">
          <div className="flex items-center gap-3 font-bold text-xl tracking-[0.15em]">
            <div className="w-9 h-9 bg-[#42B0D5] rounded-md flex items-center justify-center text-white">M</div> MAERSK
          </div>
        </div>
        <nav className="flex-1 p-4 space-y-1 mt-4">
          <NavItem icon={<Globe size={18} />} text="宏观经济" active />
          <NavItem icon={<Users size={18} />} text="客户监控" />
          <NavItem icon={<PieChart size={18} />} text="竞争格局" />
        </nav>
        <div className="p-4 border-t border-gray-50">
          <button onClick={() => navigate("/ai-search")} className="w-full flex items-center gap-3 px-4 py-3 rounded-lg bg-blue-50/50 hover:bg-[#42B0D5] hover:text-white transition-all">
            <Sparkles size={18} className="text-[#42B0D5]" /> <span className="text-sm font-medium">AI 聚合搜索</span>
          </button>
        </div>
      </aside>

      {/* 主内容区域 */}
      <main className="flex-1 overflow-y-auto bg-white">
        <header className="sticky top-0 z-20 flex justify-between items-center px-8 py-5 bg-white/90 backdrop-blur-md border-b border-gray-100">
          <div className="text-sm font-medium tracking-wide">宏观经济看板</div>
          <div className="w-8 h-8 rounded-full bg-[#00243D] text-white flex items-center justify-center text-xs"><User size={14} /></div>
        </header>

        <div className="p-8 max-w-7xl mx-auto space-y-12">
          {/* 按顺序渲染三个模块 */}
          <SectionOperational />
          <SectionRegional />
          <SectionTrade />
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
