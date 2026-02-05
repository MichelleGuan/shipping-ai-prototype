
import React, { useState } from "react";
import { 
  Globe, Users, BarChart3, PieChart, Library, Sparkles, User, Search, 
  TrendingUp, AlertCircle, ArrowUpRight, ArrowDownRight, MoreHorizontal,
  FileText, Download, Factory, ShieldCheck, X, Clock, MapPin, Briefcase, 
  Activity, DollarSign, ChevronDown, ChevronUp, AlertTriangle, Ship, Plane, Package, Truck
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { 
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, 
  LineChart, Line, CartesianGrid, AreaChart, Area 
} from 'recharts';

// --- 模拟数据 (Mock Data) ---

// 1. 重点客户数据 (深度增强版)
const keyClients = [
  { 
    id: 101, name: "比亚迪汽车 (BYD)", code: "002594.SZ", isListed: true, industry: "新能源 / 制造", 
    volume: "24,500", health: 92, status: "Active", 
    stockPrice: "245.80", stockTrend: "+1.2%",
    // 股价历史数据
    stockHistory: [
      { date: '10-01', price: 210 }, { date: '11-01', price: 225 }, 
      { date: '12-01', price: 218 }, { date: '01-01', price: 235 }, 
      { date: '02-01', price: 245.8 }
    ],
    // 股权/人事变动结构
    equityStructure: [
      { date: '2026-01-15', type: 'equity', title: '伯克希尔哈撒韦', change: '-1.1%', desc: '持股比例降至 7.98%' },
      { date: '2025-12-10', type: 'personnel', title: '董事会换届', change: '李柯 (副总裁)', desc: '续任执行董事' }
    ],
    // Salesforce 详细交易数据
    sfTransactions: [
      { business: 'Ocean Logistics', product: 'Asia-Europe Contract', volume: '18,500 TEU', revenue: '$ 42.5M', status: 'Contract' },
      { business: 'Supply Chain', product: 'Battery Cold Chain', volume: '2,100 FEU', revenue: '$ 8.2M', status: 'Active' },
      { business: 'Air Freight', product: 'Emergency Parts', volume: '450 Tons', revenue: '$ 3.6M', status: 'Spot' }
    ],
    products: ["Ocean", "Supply Chain", "Customs"],
    salesOwner: "Mark Anderson"
  },
  { 
    id: 102, name: "美的集团 (Midea)", code: "000333.SZ", isListed: true, industry: "家电 / 电子", 
    volume: "18,200", health: 88, status: "Active", 
    stockPrice: "62.40", stockTrend: "+0.5%",
    stockHistory: [
      { date: '10-01', price: 58 }, { date: '11-01', price: 59.5 }, 
      { date: '12-01', price: 61 }, { date: '01-01', price: 60.2 }, 
      { date: '02-01', price: 62.4 }
    ],
    equityStructure: [
      { date: '2026-01-05', type: 'invest', title: '库卡机器人 (KUKA)', change: '增资', desc: '向德国子公司注资 2亿欧元' }
    ],
    sfTransactions: [
      { business: 'Ocean Logistics', product: 'TP Eastbound', volume: '15,000 TEU', revenue: '$ 32.0M', status: 'Contract' },
      { business: 'Intermodal', product: 'Europe Rail', volume: '3,200 TEU', revenue: '$ 5.4M', status: 'Spot' }
    ],
    products: ["Ocean", "Air"],
    salesOwner: "Sarah Li"
  },
  { 
    id: 104, name: "SHEIN (希音)", code: null, isListed: false, industry: "跨境电商 / 零售", 
    volume: "56,000", health: 95, status: "Active", 
    stockPrice: "--", stockTrend: "--", stockHistory: [],
    equityStructure: [
       { date: '2026-01-20', type: 'equity', title: 'IPO 准备', change: 'Pre-IPO', desc: '正在接触伦敦证交所' }
    ],
    sfTransactions: [
      { business: 'Ocean Logistics', product: 'Global Spot', volume: '42,000 TEU', revenue: '$ 98.0M', status: 'Spot' },
      { business: 'Warehousing', product: 'Brazil DC', volume: '50,000 sqm', revenue: '$ 12.5M', status: 'Active' },
      { business: 'Air Freight', product: 'Charter Flights', volume: '2,500 Tons', revenue: '$ 18.0M', status: 'Ad-hoc' }
    ],
    products: ["Ocean", "Air", "Warehousing"],
    salesOwner: "Emma Watson"
  }
];

// 2. 风险预警数据
const riskClients = [
  { 
    id: 201, name: "宁波高新精工", industry: "机械零部件", 
    riskType: "法律诉讼", riskLevel: "High", score: 58, 
    date: "2026-02-03", 
    details: "公司法人被列为失信被执行人，关联账户冻结金额达 5000万 RMB。",
    advice: "立即暂停赊销，转为预付 (Prepaid) 模式。"
  },
  { 
    id: 202, name: "华东纺织印染", industry: "纺织服装", 
    riskType: "环保处罚", riskLevel: "Medium", score: 62, 
    date: "2026-01-28", 
    details: "因废水排放超标被当地环保局责令停产整顿 3 个月。",
    advice: "密切关注出货计划，评估履约风险。"
  },
  {
    id: 203, name: "苏南建材集团", industry: "建筑材料",
    riskType: "经营异常", riskLevel: "Medium", score: 65,
    date: "2026-01-25",
    details: "连续两个季度现金流为负，拖欠上游供应商货款。",
    advice: "缩短账期至 15 天。"
  }
];

// 3. 近期扩产数据
const expansionClients = [
  { 
    id: 301, name: "江苏阳光光伏", project: "欧洲组件组装中心", 
    location: "匈牙利 (Hungary)", amount: "€ 5.0亿", stage: "土地获批", 
    potential: "High", demands: "设备海运, 目的港清关"
  },
  { 
    id: 302, name: "拓普集团", project: "底盘系统生产基地", 
    location: "波兰 (Poland)", amount: "$ 1.2亿", stage: "设备招标", 
    potential: "High", demands: "重型设备运输 (Project Cargo)"
  },
  {
    id: 303, name: "宁德时代 (CATL)", project: "动力电池工厂",
    location: "德国 (Germany)", amount: "€ 18亿", stage: "主体施工",
    potential: "Very High", demands: "危品运输, 仓储配送"
  },
  {
    id: 304, name: "海尔智家", project: "智能家电产业园",
    location: "埃及 (Egypt)", amount: "$ 1.6亿", stage: "投产准备",
    potential: "Medium", demands: "集装箱海运, 陆运分拨"
  }
];

// --- 组件部分 ---

const MaerskLogo = () => (
  <svg width="32" height="32" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="100" height="100" rx="6" fill="#42B0D5" />
    <path d="M50 15L56.5 38.5H81L61.5 53L68 76.5L50 62L32 76.5L38.5 53L19 38.5H43.5L50 15Z" fill="white" />
  </svg>
);

const KpiCard = ({ title, value, subtext, trendValue, isPositive, icon: Icon }) => (
  <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden">
    <div className="flex justify-between items-start mb-4 relative z-10">
      <div className="flex items-center gap-2">
        {Icon && <Icon size={16} className="text-[#42B0D5]" />}
        <h3 className="text-gray-500 text-sm font-medium uppercase tracking-wider">{title}</h3>
      </div>
      <div className={`px-2 py-1 rounded text-xs font-bold flex items-center gap-1 ${isPositive ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
        {isPositive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
        {trendValue}
      </div>
    </div>
    <div className="text-3xl font-bold text-[#00243D] mb-2 relative z-10">{value}</div>
    <div className="text-sm text-gray-400 relative z-10">{subtext}</div>
    <div className="absolute -right-4 -bottom-4 opacity-5 text-gray-200">
      {Icon && <Icon size={80} />}
    </div>
  </div>
);

const CustomerAnalysis = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('key'); // 'key' | 'risk' | 'expansion'
  const [expandedRowId, setExpandedRowId] = useState(null);

  // 切换展开行
  const toggleRow = (id) => {
    if (expandedRowId === id) {
      setExpandedRowId(null);
    } else {
      setExpandedRowId(id);
    }
  };

  // --- 重点客户展开详情 (Heavy Modification Here) ---
  const renderKeyClientDetail = (client) => (
    <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 p-6 bg-[#F8FAFC] rounded-xl border border-gray-100 m-4 shadow-inner">
      
      {/* 1. 左侧：外部数据 (Wind) - 财务与股价 & 结构图 */}
      <div className="space-y-6">
        <div className="flex items-center gap-2 mb-2 pb-2 border-b border-gray-200">
           <Globe size={18} className="text-[#42B0D5]"/>
           <h4 className="font-bold text-[#00243D]">外部全景 (Wind / 启信宝)</h4>
        </div>
        
        {/* A. 股价走势图 (仅上市公司) */}
        {client.isListed ? (
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
             <div className="flex justify-between items-center mb-4">
                <div>
                   <p className="text-xs text-gray-500">股价走势 (近6个月)</p>
                   <div className="flex items-baseline gap-2">
                     <span className="text-2xl font-bold text-[#00243D]">¥ {client.stockPrice}</span>
                     <span className={`text-xs font-bold px-1.5 py-0.5 rounded ${client.stockTrend.includes('+') ? 'bg-red-50 text-red-600' : 'bg-green-50 text-green-600'}`}>
                       {client.stockTrend}
                     </span>
                   </div>
                </div>
                <button className="text-xs bg-white border border-gray-200 text-gray-600 px-3 py-1.5 rounded hover:text-[#42B0D5] hover:border-[#42B0D5] transition-colors flex items-center gap-1">
                  <Download size={12}/> 下载财报
                </button>
             </div>
             <div className="h-32 w-full">
                <ResponsiveContainer width="100%" height="100%">
                   <AreaChart data={client.stockHistory}>
                      <defs>
                        <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#42B0D5" stopOpacity={0.2}/>
                          <stop offset="95%" stopColor="#42B0D5" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <Tooltip 
                        contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)'}}
                        itemStyle={{color: '#00243D', fontSize: '12px', fontWeight: 'bold'}}
                        labelStyle={{display: 'none'}}
                      />
                      <Area type="monotone" dataKey="price" stroke="#42B0D5" strokeWidth={2} fillOpacity={1} fill="url(#colorPrice)" />
                   </AreaChart>
                </ResponsiveContainer>
             </div>
          </div>
        ) : (
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex items-center justify-center h-48 text-gray-400 text-sm">
             非上市公司，无公开股价数据
          </div>
        )}

        {/* B. 人事与股权变动结构图 (可视化列表) */}
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
           <h5 className="text-xs font-bold text-gray-500 uppercase mb-4">股权与人事变动 (Equity & Personnel Structure)</h5>
           <div className="relative pl-2">
              {/* 垂直连接线 */}
              <div className="absolute left-[19px] top-2 bottom-4 w-0.5 bg-gray-100"></div>
              
              <div className="space-y-5">
                {client.equityStructure.map((item, idx) => (
                  <div key={idx} className="relative flex items-start gap-4 z-10">
                     <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 shadow-sm flex-shrink-0 bg-white ${
                       item.type === 'equity' ? 'border-blue-100 text-blue-600' : 'border-orange-100 text-orange-500'
                     }`}>
                        {item.type === 'equity' ? <PieChart size={16}/> : <User size={16}/>}
                     </div>
                     <div className="flex-1 bg-gray-50 p-3 rounded-lg border border-gray-100">
                        <div className="flex justify-between items-start">
                           <span className="text-xs font-bold text-[#00243D]">{item.title}</span>
                           <span className="text-[10px] text-gray-400">{item.date}</span>
                        </div>
                        <div className="flex items-center gap-2 mt-1">
                           <span className={`text-xs font-bold ${item.change.includes('-') ? 'text-green-600' : 'text-red-600'}`}>
                             {item.change}
                           </span>
                           <span className="text-xs text-gray-500">- {item.desc}</span>
                        </div>
                     </div>
                  </div>
                ))}
              </div>
           </div>
        </div>
      </div>

      {/* 2. 右侧：内部数据 (Salesforce) - 详细交易表格 */}
      <div className="space-y-6">
        <div className="flex items-center gap-2 mb-2 pb-2 border-b border-gray-200">
           <Users size={18} className="text-[#42B0D5]"/>
           <h4 className="font-bold text-[#00243D]">内部业务 (Salesforce)</h4>
        </div>

        {/* 业务概览卡片 */}
        <div className="grid grid-cols-2 gap-4">
           <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
              <p className="text-xs text-gray-400">YTD 总营收 (Revenue)</p>
              <p className="text-2xl font-bold text-[#00243D] mt-1">$ 54.3 M</p>
           </div>
           <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
              <p className="text-xs text-gray-400">负责销售 (Owner)</p>
              <div className="flex items-center gap-2 mt-1">
                 <div className="w-6 h-6 rounded-full bg-[#00243D] text-white flex items-center justify-center text-xs">MA</div>
                 <p className="text-sm font-bold text-[#00243D]">{client.salesOwner}</p>
              </div>
           </div>
        </div>

        {/* 详细合作表格 */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
           <div className="px-5 py-3 border-b border-gray-50 bg-gray-50/50 flex justify-between items-center">
              <h5 className="text-xs font-bold text-gray-500 uppercase">合作业务明细 (Transaction Details)</h5>
              <button className="text-[#42B0D5] text-xs font-bold hover:underline">查看所有订单</button>
           </div>
           <table className="w-full text-left">
              <thead>
                 <tr className="text-[10px] text-gray-400 uppercase tracking-wider border-b border-gray-50">
                    <th className="px-5 py-3 font-medium">业务板块 / 产品</th>
                    <th className="px-5 py-3 font-medium">运输货量 (Volume)</th>
                    <th className="px-5 py-3 font-medium">合作金额 (Revenue)</th>
                    <th className="px-5 py-3 font-medium text-right">状态</th>
                 </tr>
              </thead>
              <tbody className="text-sm text-[#00243D]">
                 {client.sfTransactions.map((tx, idx) => (
                    <tr key={idx} className="border-b border-gray-50 last:border-0 hover:bg-[#F8FAFC]">
                       <td className="px-5 py-3">
                          <div className="flex items-center gap-3">
                             <div className="p-1.5 bg-[#F0F9FF] rounded text-[#42B0D5]">
                                {tx.business.includes('Ocean') ? <Ship size={14}/> : 
                                 tx.business.includes('Air') ? <Plane size={14}/> : 
                                 tx.business.includes('Warehousing') ? <Package size={14}/> : <Truck size={14}/>}
                             </div>
                             <div>
                                <div className="font-bold text-xs">{tx.business}</div>
                                <div className="text-[10px] text-gray-400">{tx.product}</div>
                             </div>
                          </div>
                       </td>
                       <td className="px-5 py-3 font-mono font-medium text-xs text-gray-600">{tx.volume}</td>
                       <td className="px-5 py-3 font-mono font-bold text-xs">{tx.revenue}</td>
                       <td className="px-5 py-3 text-right">
                          <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold border ${
                             tx.status === 'Contract' ? 'bg-green-50 text-green-700 border-green-100' :
                             tx.status === 'Spot' ? 'bg-orange-50 text-orange-700 border-orange-100' :
                             'bg-gray-50 text-gray-600 border-gray-200'
                          }`}>
                             {tx.status}
                          </span>
                       </td>
                    </tr>
                 ))}
              </tbody>
           </table>
        </div>
      </div>

    </div>
  );

  return (
    <div className="flex min-h-screen bg-white font-sans text-[#00243D]">
      
      {/* 侧边栏 (保持不变) */}
      <aside className="w-64 bg-white border-r border-gray-100 flex-shrink-0 sticky top-0 h-screen hidden md:flex flex-col z-30">
        <div className="p-8 border-b border-gray-50">
          <div className="flex items-center gap-3 font-bold text-xl tracking-[0.15em]">
            <MaerskLogo />
            <span className="text-[#00243D]">MAERSK</span>
          </div>
        </div>
        <nav className="flex-1 p-4 space-y-1 mt-4">
          {[
            { id: 'macro', text: "宏观经济", icon: <Globe size={18} />, path: "/" },
            { id: 'customer', text: "客户分析", icon: <Users size={18} />, path: null },
            { id: 'industry', text: "产业研究", icon: <BarChart3 size={18} />, path: "/industry-research" },
            { id: 'competition', text: "竞争格局", icon: <PieChart size={18} />, path: "/competitive-landscape" },
            { id: 'knowledge', text: "知识库", icon: <Library size={18} />, path: "/knowledge-base" },
          ].map((item) => (
            <div 
              key={item.id}
              onClick={() => item.path && navigate(item.path)}
              className={`flex items-center gap-3 px-4 py-2.5 rounded-lg cursor-pointer transition-all ${
                item.id === 'customer' 
                  ? "bg-[#F3F4F6] text-[#00243D] font-bold border-l-4 border-[#42B0D5]" 
                  : "text-gray-500 hover:bg-gray-50 hover:text-[#00243D]"
              }`}
            >
              <div className={item.id === 'customer' ? "text-[#42B0D5]" : "text-gray-400"}>
                {item.icon}
              </div>
              <span className="text-sm tracking-wide">{item.text}</span>
            </div>
          ))}
        </nav>
        <div className="p-4 border-t border-gray-50">
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg bg-[#F0F9FF] border border-[#42B0D5]/20 hover:bg-[#42B0D5] hover:text-white transition-all group">
            <Sparkles size={18} className="text-[#42B0D5] group-hover:text-white" /> 
            <span className="text-sm font-medium">AI 聚合搜索</span>
          </button>
        </div>
      </aside>

      {/* 主内容区域 */}
      <main className="flex-1 overflow-y-auto bg-[#F8FAFC]">
        <header className="sticky top-0 z-20 flex justify-between items-center px-8 py-5 bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-sm">
          <div className="flex items-center gap-2">
            <div className="w-1 h-5 bg-[#42B0D5] rounded-full"></div>
            <div className="text-sm font-bold tracking-wide text-gray-500 uppercase">
              Customer Intelligence / <span className="text-[#00243D]">客户多维分析</span>
            </div>
          </div>
          <div className="flex items-center gap-5">
            <div className="p-2 text-gray-400 hover:text-[#42B0D5] cursor-pointer"><Search size={20} /></div>
            <div className="w-8 h-8 rounded-full bg-[#00243D] text-white flex items-center justify-center shadow-lg hover:bg-[#42B0D5] cursor-pointer"><User size={14} /></div>
          </div>
        </header>

        <div className="p-8 max-w-[1600px] mx-auto space-y-8">
          
          {/* 页面标题 */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-[#00243D]">核心客户全景视图 (Key Account 360)</h1>
              <p className="text-gray-500 mt-2 text-sm">
                数据源: <span className="font-semibold text-[#42B0D5]">Salesforce</span> (内部交易) + <span className="font-semibold text-[#42B0D5]">Wind/启信宝</span> (外部征信/舆情)
              </p>
            </div>
            <div className="flex gap-3">
              <button className="px-4 py-2 bg-white border border-gray-200 text-sm font-medium rounded-lg text-gray-600 hover:border-[#42B0D5] hover:text-[#42B0D5]">
                导出全库名单 (600)
              </button>
              <button className="px-4 py-2 bg-[#00243D] text-white text-sm font-bold rounded-lg hover:bg-[#003457] shadow-lg">
                更新风控数据
              </button>
            </div>
          </div>

          {/* KPI 概览 */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <KpiCard title="重点合作客户 (TOP 120)" value="120" trendValue="+4" isPositive={true} icon={Users} subtext="核心资产" />
            <KpiCard title="风控预警名单" value="3" trendValue="+1" isPositive={false} icon={AlertCircle} subtext="需紧急介入" />
            <KpiCard title="近期扩产商机" value="4" trendValue="High Value" isPositive={true} icon={Factory} subtext="潜在物流需求" />
          </div>

          {/* === 核心模块: Tab 切换与列表 === */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden min-h-[500px]">
            {/* Tab 导航 */}
            <div className="px-8 py-6 border-b border-gray-50 flex justify-between items-center bg-gray-50/30">
              <div className="flex gap-8">
                <button onClick={() => {setActiveTab('key'); setExpandedRowId(null);}} className={`text-sm font-bold pb-2 border-b-2 transition-all ${activeTab === 'key' ? "text-[#00243D] border-[#42B0D5]" : "text-gray-400 border-transparent hover:text-[#00243D]"}`}>重点客户 (120)</button>
                <button onClick={() => {setActiveTab('risk'); setExpandedRowId(null);}} className={`text-sm font-bold pb-2 border-b-2 transition-all flex items-center gap-2 ${activeTab === 'risk' ? "text-red-600 border-red-500" : "text-gray-400 border-transparent hover:text-red-600"}`}><AlertCircle size={16}/> 风险预警名单 (3)</button>
                <button onClick={() => {setActiveTab('expansion'); setExpandedRowId(null);}} className={`text-sm font-bold pb-2 border-b-2 transition-all flex items-center gap-2 ${activeTab === 'expansion' ? "text-[#00243D] border-[#42B0D5]" : "text-gray-400 border-transparent hover:text-[#00243D]"}`}><TrendingUp size={16}/> 近期扩产企业 (4)</button>
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-400">
                <Activity size={14} /> 实时数据同步: Wind / Salesforce
              </div>
            </div>
            
            <div className="overflow-x-auto">
              
              {/* === Tab 1: 重点客户列表 === */}
              {activeTab === 'key' && (
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-gray-50/50 text-xs uppercase tracking-wider text-gray-500 font-medium border-b border-gray-100">
                      <th className="px-6 py-4">客户名称 / 代码</th>
                      <th className="px-6 py-4">财务健康 (Wind)</th>
                      <th className="px-6 py-4">马士基合作 (SF)</th>
                      <th className="px-6 py-4 text-right">操作 (财报/画像)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50 text-sm text-[#00243D]">
                    {keyClients.map((client) => (
                      <React.Fragment key={client.id}>
                        <tr className={`transition-colors group hover:bg-[#F8FAFC] ${expandedRowId === client.id ? 'bg-[#F0F9FF]' : ''}`}>
                          <td className="px-6 py-5 cursor-pointer" onClick={() => toggleRow(client.id)}>
                            <div className="font-bold text-base flex items-center gap-2">
                              {client.name}
                              {expandedRowId === client.id ? <ChevronUp size={16} className="text-gray-400"/> : <ChevronDown size={16} className="text-gray-400"/>}
                            </div>
                            <div className="text-xs text-gray-400 mt-1 flex items-center gap-2">
                               {client.code ? <span className="bg-blue-50 text-[#42B0D5] px-1 rounded border border-blue-100">{client.code}</span> : <span className="bg-gray-100 text-gray-500 px-1 rounded">非上市</span>}
                               {client.industry}
                            </div>
                          </td>
                          <td className="px-6 py-5">
                            <div className="flex items-center gap-2">
                               <div className={`w-2 h-2 rounded-full ${client.health > 80 ? 'bg-green-500' : 'bg-yellow-500'}`}></div>
                               <span className="font-bold">{client.health}</span>
                               <span className="text-gray-400 text-xs">/100</span>
                            </div>
                          </td>
                          <td className="px-6 py-5">
                             <div className="font-mono font-bold text-sm">{client.volume} TEU</div>
                             <div className="flex gap-1 mt-1">
                               {client.products.map(p => <span key={p} className="text-[10px] bg-gray-100 text-gray-500 px-1.5 rounded">{p}</span>)}
                             </div>
                          </td>
                          <td className="px-6 py-5 text-right flex items-center justify-end gap-3">
                            {/* 财报下载按钮 */}
                            {client.isListed && (
                              <button className="text-gray-400 hover:text-[#42B0D5] flex items-center gap-1 text-xs" title="下载财报 PDF">
                                <FileText size={16} />
                              </button>
                            )}
                            <button 
                              onClick={() => toggleRow(client.id)}
                              className="text-[#42B0D5] text-xs font-bold border border-[#42B0D5]/30 px-3 py-1.5 rounded hover:bg-[#42B0D5] hover:text-white transition-all"
                            >
                              {expandedRowId === client.id ? '收起详情' : '查看画像'}
                            </button>
                          </td>
                        </tr>
                        {/* 展开详情行 */}
                        {expandedRowId === client.id && (
                          <tr>
                            <td colSpan="4" className="p-0 border-b border-gray-100">
                              {renderKeyClientDetail(client)}
                            </td>
                          </tr>
                        )}
                      </React.Fragment>
                    ))}
                  </tbody>
                </table>
              )}

              {/* === Tab 2: 风险预警列表 (保持原有功能) === */}
              {activeTab === 'risk' && (
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-red-50/30 text-xs uppercase tracking-wider text-red-800 font-medium border-b border-red-100">
                      <th className="px-6 py-4">风险客户</th>
                      <th className="px-6 py-4">风险类型</th>
                      <th className="px-6 py-4">预警时间</th>
                      <th className="px-6 py-4 text-right">操作</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50 text-sm text-[#00243D]">
                    {riskClients.map((client) => (
                      <React.Fragment key={client.id}>
                        <tr className={`transition-colors hover:bg-red-50/10 ${expandedRowId === client.id ? 'bg-red-50/20' : ''}`} onClick={() => toggleRow(client.id)}>
                          <td className="px-6 py-5 cursor-pointer font-bold flex items-center gap-2">
                             <AlertTriangle size={16} className="text-red-500"/>
                             {client.name}
                             {expandedRowId === client.id ? <ChevronUp size={14} className="text-gray-400"/> : <ChevronDown size={14} className="text-gray-400"/>}
                          </td>
                          <td className="px-6 py-5"><span className="px-2 py-1 bg-red-100 text-red-700 rounded text-xs font-bold">{client.riskType}</span></td>
                          <td className="px-6 py-5 text-gray-500">{client.date}</td>
                          <td className="px-6 py-5 text-right">
                             <button className="text-red-600 text-xs font-bold hover:underline">查看处置建议</button>
                          </td>
                        </tr>
                        {expandedRowId === client.id && (
                          <tr>
                            <td colSpan="4" className="p-0 bg-red-50/10 border-b border-red-100">
                               <div className="p-6 m-4 bg-white rounded-lg border border-red-100 shadow-sm flex gap-6">
                                  <div className="flex-1">
                                    <h4 className="text-xs font-bold text-gray-500 uppercase mb-2">风险详情 (Risk Detail)</h4>
                                    <p className="text-sm text-[#00243D] leading-relaxed">{client.details}</p>
                                  </div>
                                  <div className="flex-1 border-l border-red-100 pl-6">
                                    <h4 className="text-xs font-bold text-red-600 uppercase mb-2 flex items-center gap-1"><ShieldCheck size={14}/> 建议措施 (Action)</h4>
                                    <p className="text-sm text-[#00243D] font-medium">{client.advice}</p>
                                    <button className="mt-3 text-xs bg-red-600 text-white px-3 py-1.5 rounded hover:bg-red-700">生成风险报告</button>
                                  </div>
                               </div>
                            </td>
                          </tr>
                        )}
                      </React.Fragment>
                    ))}
                  </tbody>
                </table>
              )}

              {/* === Tab 3: 近期扩产列表 (保持原有功能) === */}
              {activeTab === 'expansion' && (
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-blue-50/30 text-xs uppercase tracking-wider text-blue-800 font-medium border-b border-blue-100">
                      <th className="px-6 py-4">企业名称</th>
                      <th className="px-6 py-4">扩产项目</th>
                      <th className="px-6 py-4">投资地点</th>
                      <th className="px-6 py-4">投资金额</th>
                      <th className="px-6 py-4">项目阶段</th>
                      <th className="px-6 py-4 text-right">物流潜力</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50 text-sm text-[#00243D]">
                    {expansionClients.map((client) => (
                      <React.Fragment key={client.id}>
                        <tr className="hover:bg-blue-50/10 transition-colors cursor-pointer" onClick={() => toggleRow(client.id)}>
                          <td className="px-6 py-5 font-bold flex items-center gap-2">
                             {client.name}
                             {expandedRowId === client.id ? <ChevronUp size={14} className="text-gray-400"/> : <ChevronDown size={14} className="text-gray-400"/>}
                          </td>
                          <td className="px-6 py-5 flex items-center gap-2 text-blue-800">
                             <Factory size={16} className="text-[#42B0D5]"/> {client.project}
                          </td>
                          <td className="px-6 py-5 text-gray-600 flex items-center gap-1">
                             <MapPin size={14}/> {client.location}
                          </td>
                          <td className="px-6 py-5 font-mono font-bold text-[#00243D]">{client.amount}</td>
                          <td className="px-6 py-5"><span className="bg-blue-50 text-blue-700 px-2 py-0.5 rounded text-xs">{client.stage}</span></td>
                          <td className="px-6 py-5 text-right">
                             <div className="flex items-center justify-end gap-1 font-bold text-green-600">
                               {client.potential} <TrendingUp size={14}/>
                             </div>
                          </td>
                        </tr>
                        {expandedRowId === client.id && (
                          <tr>
                             <td colSpan="6" className="p-0 bg-blue-50/5 border-b border-blue-100">
                                <div className="p-4 m-4 bg-white border border-blue-100 rounded-lg flex items-center justify-between">
                                   <div>
                                     <h4 className="text-xs font-bold text-gray-500 uppercase">主要物流需求 (Logistics Demands)</h4>
                                     <p className="text-sm font-bold text-[#00243D] mt-1">{client.demands}</p>
                                   </div>
                                   <button className="flex items-center gap-2 bg-[#42B0D5] text-white px-4 py-2 rounded-lg text-xs font-bold hover:bg-[#389bc0]">
                                      <Briefcase size={14}/> 指派销售跟进
                                   </button>
                                </div>
                             </td>
                          </tr>
                        )}
                      </React.Fragment>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>

          {/* 底部补充区域 (保持不变) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
             <div className="bg-[#00243D] text-white rounded-2xl p-8 flex flex-col justify-between overflow-hidden relative group">
                <div className="relative z-10">
                  <div className="flex items-center gap-2 mb-4">
                    <Sparkles size={18} className="text-[#42B0D5]" />
                    <h3 className="text-sm font-bold uppercase tracking-wider text-[#42B0D5]">销售商机雷达</h3>
                  </div>
                  <h2 className="text-2xl font-light mb-4">监测到 <span className="font-bold text-white">12家</span> 客户海外建厂</h2>
                  <p className="text-gray-300 text-sm mb-8 max-w-md">预计产生大量 Project Logistics 需求。</p>
                  <button className="bg-[#42B0D5] hover:bg-[#3aa3c7] text-white px-6 py-3 rounded-lg text-sm font-bold inline-flex items-center gap-2 shadow-lg">
                    生成销售线索 <ArrowUpRight size={16} />
                  </button>
                </div>
                <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-[#42B0D5]/20 rounded-full blur-3xl"></div>
             </div>

             <div className="bg-white rounded-2xl border border-gray-100 p-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-bold text-[#00243D]">产品渗透率</h3>
                    <MoreHorizontal size={18} className="text-gray-400"/>
                  </div>
                  <div className="space-y-4">
                    <div>
                        <div className="flex justify-between text-xs font-medium mb-1"><span className="text-gray-600">Ocean Only</span><span className="text-[#00243D]">65%</span></div>
                        <div className="w-full h-2 bg-gray-100 rounded-full"><div className="h-full bg-[#00243D] w-[65%]"></div></div>
                    </div>
                  </div>
                </div>
             </div>
          </div>

        </div>
      </main>
    </div>
  );
};

export default CustomerAnalysis;
