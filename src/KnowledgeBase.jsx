import React, { useState } from "react";
import { 
  Globe, 
  Users, 
  BarChart3, 
  PieChart, 
  Library, 
  Sparkles, 
  User,
  Search,
  FileText,
  Folder,
  Clock,
  Star,
  Download,
  Filter,
  ChevronRight,
  FileBarChart,
  ShieldCheck,
  Archive,
  MoreVertical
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
 * 文件夹分类卡片组件
 */
const CategoryCard = ({ icon, title, count, color }) => (
  <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm hover:shadow-md hover:border-[#42B0D5]/30 transition-all cursor-pointer group">
    <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-4 ${color}`}>
      {icon}
    </div>
    <div className="flex justify-between items-end">
      <div>
        <h3 className="font-bold text-[#00243D] group-hover:text-[#42B0D5] transition-colors">{title}</h3>
        <p className="text-xs text-gray-400 mt-1">{count} files</p>
      </div>
      <div className="w-6 h-6 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 group-hover:bg-[#42B0D5] group-hover:text-white transition-all">
        <ChevronRight size={14} />
      </div>
    </div>
  </div>
);

/**
 * 文档列表行组件
 */
const DocumentRow = ({ name, type, size, date, author, isStarred }) => (
  <tr className="hover:bg-[#F8FAFC] transition-colors border-b border-gray-50 last:border-0 group">
    <td className="px-6 py-4">
      <div className="flex items-center gap-3">
        <div className={`p-2 rounded-lg ${
          type === 'PDF' ? 'bg-red-50 text-red-500' : 
          type === 'PPT' ? 'bg-orange-50 text-orange-500' : 
          'bg-blue-50 text-blue-500'
        }`}>
          <FileText size={18} />
        </div>
        <div>
          <div className="font-medium text-[#00243D] group-hover:text-[#42B0D5] cursor-pointer">{name}</div>
          <div className="text-xs text-gray-400 mt-0.5 md:hidden">{size} • {date}</div>
        </div>
      </div>
    </td>
    <td className="px-6 py-4 text-sm text-gray-500 hidden md:table-cell">
      <span className="bg-gray-100 px-2 py-1 rounded text-xs font-mono">{type}</span>
    </td>
    <td className="px-6 py-4 text-sm text-gray-500 hidden md:table-cell">{size}</td>
    <td className="px-6 py-4 text-sm text-gray-500 hidden md:table-cell">{date}</td>
    <td className="px-6 py-4 text-sm text-gray-500 hidden lg:table-cell">
      <div className="flex items-center gap-2">
        <div className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center text-xs text-gray-600 font-bold">
          {author.charAt(0)}
        </div>
        <span>{author}</span>
      </div>
    </td>
    <td className="px-6 py-4 text-right">
      <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <button className={`p-2 hover:bg-gray-100 rounded-lg ${isStarred ? 'text-yellow-400 opacity-100' : 'text-gray-400'}`}>
          <Star size={16} fill={isStarred ? "currentColor" : "none"} />
        </button>
        <button className="p-2 hover:bg-[#42B0D5] hover:text-white text-gray-400 rounded-lg transition-colors">
          <Download size={16} />
        </button>
        <button className="p-2 hover:bg-gray-100 text-gray-400 rounded-lg">
          <MoreVertical size={16} />
        </button>
      </div>
    </td>
  </tr>
);

const KnowledgeBase = () => {
  const navigate = useNavigate();

  // 导航配置：knowledge path 为 null
  const navConfig = [
    { id: 'macro', text: "宏观经济", icon: <Globe size={18} />, path: "/" },
    { id: 'customer', text: "客户分析", icon: <Users size={18} />, path: "/customer-analysis" },
    { id: 'industry', text: "产业研究", icon: <BarChart3 size={18} />, path: "/industry-research" },
    { id: 'competition', text: "竞争格局", icon: <PieChart size={18} />, path: "/competitive-landscape" },
    { id: 'knowledge', text: "知识库", icon: <Library size={18} />, path: null }, // Active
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
                item.id === 'knowledge' 
                  ? "bg-[#F3F4F6] text-[#00243D] font-bold border-l-4 border-[#42B0D5]" 
                  : "text-gray-500 hover:bg-gray-50 hover:text-[#00243D]"
              }`}
            >
              <div className={item.id === 'knowledge' ? "text-[#42B0D5]" : "text-gray-400"}>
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
              Internal Resources / <span className="text-[#00243D]">知识库中心</span>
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

        {/* 知识库主内容 */}
        <div className="p-8 max-w-[1600px] mx-auto space-y-8">
          
          {/* Section 1: 搜索 Hero 区域 */}
          <div className="relative rounded-2xl overflow-hidden bg-[#00243D] text-white p-10 flex flex-col items-center justify-center space-y-6">
             <div className="absolute top-0 right-0 w-64 h-64 bg-[#42B0D5] rounded-full blur-[80px] opacity-20 pointer-events-none"></div>
             <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500 rounded-full blur-[80px] opacity-20 pointer-events-none"></div>
             
             <h1 className="text-3xl font-bold relative z-10 text-center">Maersk Knowledge Hub</h1>
             <p className="text-gray-300 max-w-xl text-center relative z-10">
               Access market reports, operational SOPs, and legal documentation from a single source of truth.
             </p>

             <div className="w-full max-w-2xl relative z-10">
               <div className="relative">
                 <input 
                   type="text" 
                   placeholder="Search for documents, reports, or keywords..." 
                   className="w-full pl-12 pr-4 py-4 rounded-xl bg-white/10 border border-white/20 backdrop-blur-md text-white placeholder-gray-400 focus:outline-none focus:bg-white/20 focus:border-[#42B0D5] transition-all"
                 />
                 <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
               </div>
               <div className="flex gap-2 mt-3 justify-center text-xs text-gray-400">
                 <span>Popular:</span>
                 <span className="cursor-pointer hover:text-white border-b border-transparent hover:border-white transition-colors">Q1 Forecast</span>
                 <span className="cursor-pointer hover:text-white border-b border-transparent hover:border-white transition-colors">Fuel Surcharge</span>
                 <span className="cursor-pointer hover:text-white border-b border-transparent hover:border-white transition-colors">ESG 2026</span>
               </div>
             </div>
          </div>

          {/* Section 2: 分类卡片 */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <CategoryCard 
              title="Market Reports" 
              count={128} 
              icon={<FileBarChart size={20} />} 
              color="bg-blue-100 text-blue-600"
            />
            <CategoryCard 
              title="Operational SOPs" 
              count={64} 
              icon={<Folder size={20} />} 
              color="bg-purple-100 text-purple-600"
            />
            <CategoryCard 
              title="Legal & Compliance" 
              count={32} 
              icon={<ShieldCheck size={20} />} 
              color="bg-green-100 text-green-600"
            />
            <CategoryCard 
              title="Archives" 
              count={256} 
              icon={<Archive size={20} />} 
              color="bg-gray-100 text-gray-600"
            />
          </div>

          {/* Section 3: 最近文档列表 */}
          <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
            <div className="px-6 py-5 border-b border-gray-50 flex items-center justify-between">
               <div className="flex items-center gap-2">
                 <Clock size={18} className="text-[#42B0D5]" />
                 <h3 className="font-bold text-[#00243D]">Recent Documents</h3>
               </div>
               <div className="flex items-center gap-3">
                 <button className="p-2 text-gray-400 hover:text-[#00243D] transition-colors"><Filter size={18} /></button>
                 <button className="text-sm font-bold text-[#42B0D5] hover:underline">View All</button>
               </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-gray-50/50 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  <tr>
                    <th className="px-6 py-4">Name</th>
                    <th className="px-6 py-4 hidden md:table-cell">Type</th>
                    <th className="px-6 py-4 hidden md:table-cell">Size</th>
                    <th className="px-6 py-4 hidden md:table-cell">Uploaded</th>
                    <th className="px-6 py-4 hidden lg:table-cell">Author</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                   <DocumentRow 
                     name="Global Macroeconomic Outlook Q1 2026" 
                     type="PDF" 
                     size="4.2 MB" 
                     date="Feb 02, 2026" 
                     author="Strategy Team" 
                     isStarred={true}
                   />
                   <DocumentRow 
                     name="Client Acquisition Presentation - Retail Sector" 
                     type="PPT" 
                     size="12.5 MB" 
                     date="Jan 28, 2026" 
                     author="Sales Dept" 
                     isStarred={false}
                   />
                   <DocumentRow 
                     name="Supply Chain Resilience Study 2025" 
                     type="PDF" 
                     size="2.8 MB" 
                     date="Jan 15, 2026" 
                     author="Research Lab" 
                     isStarred={true}
                   />
                   <DocumentRow 
                     name="Standard Contract Template v4.2" 
                     type="DOC" 
                     size="450 KB" 
                     date="Jan 10, 2026" 
                     author="Legal" 
                     isStarred={false}
                   />
                   <DocumentRow 
                     name="Competitor Analysis - Pacific Route" 
                     type="PDF" 
                     size="1.5 MB" 
                     date="Jan 05, 2026" 
                     author="Market Intel" 
                     isStarred={false}
                   />
                </tbody>
              </table>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
};

export default KnowledgeBase;
