
import React, { useState, useRef } from "react";
import { 
  Search, Sparkles, ArrowRight, Globe, FileText, 
  Cpu, ArrowUpRight, Clock, ShieldCheck, X, Database, 
  MessageSquare, HelpCircle, BarChart3, Anchor, BookOpen, Layers,
  LayoutDashboard // 新增图标
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { LineChart, Line, ResponsiveContainer, XAxis, Tooltip } from "recharts";

// --- 样式常量 ---
const THEME = {
  navy: "#00243D",
  blue: "#42B0D5",
  gray: "#9CA3AF",
  lightGray: "#F3F4F6",
  divider: "#E5E7EB"
};

// --- 模拟搜索结果数据 (保持之前的结构化数据) ---
const MOCK_RESULTS = {
  // 1. 一手数据
  primaryData: [
    { label: "SCFI Index (Shanghai-Europe)", value: "3,240 USD/TEU", change: "+12.5%", trend: "up" },
    { label: "Avg. Delay (Red Sea Route)", value: "14.5 Days", change: "+2 Days", trend: "up" },
    { label: "Global Schedule Reliability", value: "52.4%", change: "-3.1%", trend: "down" },
    { label: "Bunker Price (VLSFO)", value: "680 USD/MT", change: "+15 USD", trend: "up" }
  ],
  // 2. AI 解读
  interpretation: "当前数据显示红海危机对供应链的影响已进入常态化阶段（Stage 3）。尽管运力供给增加了 8%，但由于绕行好望角导致的航程延长（平均 +3500 海里），有效运力依然紧缺。SCFI 指数的连续三周上涨表明市场对 Q2 旺季提前到来的预期强烈，同时燃油成本的上升正在通过 BAF 附加费传导至终端运价。",
  // 3. 航运建议
  advice: [
    "建议立即锁定 2026 Q2 的核心舱位，预计 3 月中旬将出现爆舱风险。",
    "对于高价值且时效敏感的货物，建议考虑 '海空联运' (Sea-Air) 方案（迪拜中转），虽然成本增加 40%，但可节省 10-12 天。",
    "重新评估库存安全水位，建议将原来的 2 周安全库存提升至 4 周，以应对好望角航线的不确定性。"
  ],
  // 4. 引用来源
  sources: [
    { id: 1, source: "Bloomberg Shipping", title: "Red Sea Crisis Extends: Global Trade Impact Analysis 2026", time: "2h ago", reliability: "High" },
    { id: 2, source: "Maersk Market Update", title: "February 2026: Asia-Europe Network Adjustments", time: "1h ago", reliability: "Official" },
    { id: 3, source: "Drewry Maritime Research", title: "Container Forecast Q1-Q2 2026", time: "4h ago", reliability: "High" },
  ],
  chartData: [
    { day: "Mon", value: 3100 }, { day: "Tue", value: 3150 }, 
    { day: "Wed", value: 3240 }, { day: "Thu", value: 3220 }, 
    { day: "Fri", value: 3280 }, { day: "Sat", value: 3300 }, { day: "Sun", value: 3350 }
  ]
};

// --- 搜索建议数据 ---
const SUGGESTIONS = {
  scopes: [
    { icon: Globe, label: "全球新闻", desc: "实时抓取 Bloomberg, Reuters 等航运资讯" },
    { icon: Database, label: "内部数据", desc: "整合 Maersk 历史运价与货量数据库" },
    { icon: FileText, label: "市场研报", desc: "深度分析行业白皮书与竞争对手财报" },
  ],
  examples: [
    "目前上海港到鹿特丹的平均拥堵等待时间是多少？",
    "分析 2026 Q1 跨太平洋航线的运价走势预测",
    "竞争对手 MSC 在地中海区域的新航线部署情况"
  ]
};

const AISearch = () => {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [searchState, setSearchState] = useState("idle"); // idle, searching, analyzing, done
  const [loadingText, setLoadingText] = useState("");
  const [isFocused, setIsFocused] = useState(false);

  const handleSearch = (overrideQuery) => {
    const textToSearch = overrideQuery || query;
    if (!textToSearch.trim()) return;
    if (overrideQuery) setQuery(overrideQuery);

    setSearchState("searching");
    setLoadingText("正在连接全球海运数据库...");
    setIsFocused(false);
    
    setTimeout(() => {
      setLoadingText("正在聚合一手数据与市场研报...");
      setSearchState("analyzing");
    }, 1500);

    setTimeout(() => {
      setSearchState("done");
    }, 3000);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSearch();
  };

  // Logo 组件
  const MaerskLogo = () => (
    <div className="flex items-center gap-3 select-none cursor-pointer group" onClick={() => navigate("/")}>
      <div className="w-9 h-9 bg-[#42B0D5] rounded-lg flex items-center justify-center shadow-sm group-hover:bg-[#00243D] transition-colors duration-300">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
          <path d="M12 2L14.8 8.6L21.8 9.2L16.5 14L18.1 21L12 17.4L5.9 21L7.5 14L2.2 9.2L9.2 8.6L12 2Z" />
        </svg>
      </div>
      <span className="font-bold text-[#00243D] text-xl tracking-[0.15em] group-hover:text-[#42B0D5] transition-colors">MAERSK</span>
    </div>
  );

  return (
    <div className="min-h-screen bg-white font-sans text-[#00243D] flex flex-col items-center relative overflow-hidden">
      
      {/* 顶部导航 - 醒目升级版 */}
      <header className="w-full max-w-7xl flex justify-between items-center p-6 z-10">
        <MaerskLogo />
        
        {/* 醒目的返回按钮 */}
        <button 
          onClick={() => navigate("/")}
          className="
            group flex items-center gap-3 px-6 py-2.5 
            bg-[#00243D] hover:bg-[#42B0D5] text-white 
            rounded-full shadow-[0_4px_14px_rgba(0,36,61,0.2)] hover:shadow-[0_6px_20px_rgba(66,176,213,0.4)]
            transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0
          "
        >
          <div className="p-1 bg-white/10 rounded-full group-hover:bg-white/20 transition-colors">
            <LayoutDashboard size={18} className="text-[#42B0D5] group-hover:text-white transition-colors" />
          </div>
          <span className="font-bold text-sm tracking-wide pr-1">返回马士基看板</span>
        </button>
      </header>

      {/* 核心搜索区域 */}
      <main className="w-full max-w-4xl flex-1 flex flex-col pt-8 px-6 z-10">
        
        {/* 标题区 */}
        <div className={`transition-all duration-700 ${searchState !== "idle" ? "scale-90 opacity-0 h-0 overflow-hidden" : "opacity-100"}`}>
          <h1 className="text-4xl font-light text-center mb-4 text-[#00243D]">
            洞察全球，<span className="font-semibold text-[#42B0D5]">即刻触达</span>
          </h1>
          <p className="text-center text-gray-400 mb-10 font-light">
            基于 Maersk 全球物流网络与实时互联网数据的 AI 决策支持系统
          </p>
        </div>

        {/* 搜索框 */}
        <div className={`relative w-full transition-all duration-500 mb-8 ${searchState === "idle" ? "transform translate-y-0" : "transform -translate-y-4"}`}>
          <div className={`
            relative bg-white rounded-2xl shadow-[0_8px_30px_rgba(0,36,61,0.08)] border transition-all duration-300 z-20
            ${searchState === "searching" || searchState === "analyzing" 
              ? "border-[#42B0D5] ring-4 ring-[#42B0D5]/10" 
              : isFocused 
                ? "border-[#42B0D5] shadow-[0_12px_40px_rgba(66,176,213,0.15)]"
                : "border-gray-100 hover:border-[#42B0D5]/50"}
          `}>
            <div className="flex items-center px-6 py-4 gap-4">
              <div className={`p-2 rounded-lg transition-colors ${searchState === "idle" ? "bg-gray-50 text-gray-400" : "bg-blue-50 text-[#42B0D5] animate-pulse"}`}>
                {searchState === "idle" || searchState === "done" ? <Search size={20} /> : <Cpu size={20} />}
              </div>
              <input
                type="text"
                className="flex-1 text-lg outline-none text-[#00243D] placeholder:text-gray-300 bg-transparent font-light"
                placeholder="尝试提问：红海航线目前的平均延误时间是多少？"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onFocus={() => setIsFocused(true)}
                onKeyDown={handleKeyDown}
                disabled={searchState === "searching" || searchState === "analyzing"}
              />
              <button 
                onClick={() => handleSearch()}
                className="bg-[#00243D] text-white px-6 py-2.5 rounded-xl font-medium hover:bg-[#42B0D5] transition-colors flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={!query.trim() || searchState === "searching"}
              >
                {searchState === "idle" || searchState === "done" ? (
                  <>搜索 <ArrowRight size={16} /></>
                ) : (
                  <span className="flex items-center gap-2"><div className="w-2 h-2 bg-white rounded-full animate-bounce"/> 处理中</span>
                )}
              </button>
            </div>
            
            {(searchState === "searching" || searchState === "analyzing") && (
              <div className="h-0.5 bg-gray-100 w-full overflow-hidden rounded-b-2xl">
                <div className="h-full bg-[#42B0D5] animate-[loading_2s_ease-in-out_infinite] w-1/3"></div>
              </div>
            )}
          </div>

          {/* 搜索建议浮层 */}
          {searchState === "idle" && (isFocused || query) && (
            <div className="absolute top-full left-0 w-full mt-4 bg-white/90 backdrop-blur-xl border border-gray-100 rounded-xl shadow-xl p-6 z-10 animate-in fade-in slide-in-from-top-4 duration-300">
              <div className="mb-6">
                <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                  <Database size={12}/> AI 搜索范围 (Data Scope)
                </div>
                <div className="grid grid-cols-3 gap-4">
                  {SUGGESTIONS.scopes.map((scope, idx) => (
                    <div key={idx} className="flex flex-col gap-2 p-3 rounded-lg bg-gray-50 border border-gray-100">
                      <div className="flex items-center gap-2 text-[#00243D] font-medium text-sm">
                        <scope.icon size={14} className="text-[#42B0D5]" />
                        {scope.label}
                      </div>
                      <p className="text-[10px] text-gray-500 leading-tight">{scope.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                  <HelpCircle size={12}/> 推荐提问 (Try Asking)
                </div>
                <div className="space-y-2">
                  {SUGGESTIONS.examples.map((ex, idx) => (
                    <div 
                      key={idx}
                      onClick={() => handleSearch(ex)}
                      className="flex items-center gap-3 p-3 rounded-lg hover:bg-blue-50 cursor-pointer group transition-colors border border-transparent hover:border-blue-100"
                    >
                      <MessageSquare size={16} className="text-gray-300 group-hover:text-[#42B0D5]" />
                      <span className="text-sm text-gray-600 group-hover:text-[#00243D]">{ex}</span>
                      <ArrowRight size={14} className="ml-auto opacity-0 group-hover:opacity-100 text-[#42B0D5] transition-all -translate-x-2 group-hover:translate-x-0" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
          
          {(searchState === "searching" || searchState === "analyzing") && (
            <div className="absolute top-full left-0 w-full text-center mt-4 text-sm text-[#42B0D5] font-medium animate-pulse flex justify-center items-center gap-2">
              <Sparkles size={14} /> {loadingText}
            </div>
          )}
        </div>

        {/* === 结果展示区：结构化 AI 综述 === */}
        {searchState === "done" && (
          <div className="animate-in fade-in slide-in-from-bottom-8 duration-700 space-y-6 pb-20">
            
            {/* 核心卡片容器 */}
            <div className="bg-white rounded-xl border border-blue-100 shadow-sm overflow-hidden">
              
              {/* 卡片头部 */}
              <div className="bg-gradient-to-r from-blue-50/50 to-white p-6 border-b border-gray-100 flex items-center gap-3">
                <div className="p-2 bg-[#00243D] text-white rounded-lg shadow-sm">
                  <Sparkles size={18} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-[#00243D]">AI 智能综述</h3>
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <span className="flex items-center gap-1"><Clock size={10}/> 生成于 2026-02-03</span>
                    <span>•</span>
                    <span>基于 14,200 数据点</span>
                  </div>
                </div>
              </div>

              <div className="p-0">
                
                {/* 1. 一手数据板块 (Primary Data) */}
                <div className="p-6 border-b border-gray-100 bg-white">
                  <h4 className="flex items-center gap-2 text-sm font-bold text-[#00243D] uppercase tracking-wider mb-4">
                    <BarChart3 size={16} className="text-[#42B0D5]" /> 
                    一手数据 (Primary Data)
                  </h4>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {MOCK_RESULTS.primaryData.map((data, idx) => (
                      <div key={idx} className="p-3 bg-gray-50 rounded-lg border border-gray-100">
                        <div className="text-[10px] text-gray-500 mb-1 line-clamp-1" title={data.label}>{data.label}</div>
                        <div className="text-lg font-bold text-[#00243D]">{data.value}</div>
                        <div className={`text-xs font-medium mt-1 flex items-center gap-1 ${data.trend === 'up' ? 'text-red-500' : 'text-green-600'}`}>
                          {data.trend === 'up' ? '▲' : '▼'} {data.change}
                        </div>
                      </div>
                    ))}
                  </div>
                  {/* 小图表嵌入 */}
                  <div className="mt-4 h-32 w-full">
                     <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={MOCK_RESULTS.chartData}>
                        <XAxis dataKey="day" hide />
                        <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
                        <Line type="monotone" dataKey="value" stroke="#42B0D5" strokeWidth={2} dot={{r: 3, fill: '#42B0D5'}} activeDot={{r: 5}} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* 2. AI 解读板块 (Interpretation) */}
                <div className="p-6 border-b border-gray-100 bg-white">
                  <h4 className="flex items-center gap-2 text-sm font-bold text-[#00243D] uppercase tracking-wider mb-3">
                    <Cpu size={16} className="text-[#42B0D5]" /> 
                    AI 解读 (Analysis)
                  </h4>
                  <p className="text-gray-700 leading-relaxed text-sm text-justify">
                    {MOCK_RESULTS.interpretation}
                  </p>
                </div>

                {/* 3. 航运建议板块 (Shipping Advice) */}
                <div className="p-6 border-b border-gray-100 bg-blue-50/30">
                  <h4 className="flex items-center gap-2 text-sm font-bold text-[#00243D] uppercase tracking-wider mb-3">
                    <Anchor size={16} className="text-[#42B0D5]" /> 
                    航运建议 (Actionable Advice)
                  </h4>
                  <ul className="space-y-3">
                    {MOCK_RESULTS.advice.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-sm text-[#00243D]">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#42B0D5] mt-1.5 flex-shrink-0" />
                        <span className="leading-snug">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* 4. 引用资料板块 (Cited Sources) */}
                <div className="p-6 bg-gray-50/50">
                   <h4 className="flex items-center gap-2 text-sm font-bold text-gray-400 uppercase tracking-wider mb-3">
                    <BookOpen size={16} className="text-gray-400" /> 
                    引用来源 (Cited Sources)
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {MOCK_RESULTS.sources.map((item) => (
                      <div key={item.id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-white hover:shadow-sm transition-all cursor-pointer border border-transparent hover:border-gray-100 group">
                        <div className="w-8 h-8 rounded bg-gray-100 flex items-center justify-center text-gray-500 group-hover:text-[#42B0D5] group-hover:bg-blue-50 transition-colors">
                          <FileText size={14} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-xs font-medium text-[#00243D] truncate group-hover:text-[#42B0D5] transition-colors">{item.title}</div>
                          <div className="flex items-center gap-2 text-[10px] text-gray-400 mt-0.5">
                            <span>{item.source}</span>
                            <span>•</span>
                            <span>{item.time}</span>
                          </div>
                        </div>
                        <ArrowUpRight size={12} className="text-gray-300 opacity-0 group-hover:opacity-100" />
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </div>

            {/* 后续操作建议 (Quick Actions) */}
            <div className="flex gap-3 overflow-x-auto py-2">
              {["导出简报 (PDF)", "订阅此航线预警", "分享至 Teams"].map((action) => (
                <button key={action} className="px-4 py-2 bg-white text-gray-600 rounded-full text-xs font-medium hover:bg-[#00243D] hover:text-white transition-colors whitespace-nowrap border border-gray-200 hover:border-[#00243D] shadow-sm">
                  {action}
                </button>
              ))}
            </div>

          </div>
        )}

      </main>

      {/* 底部装饰背景 */}
      <div className="absolute bottom-0 w-full h-1/2 bg-gradient-to-t from-blue-50/20 to-transparent -z-10 pointer-events-none"></div>
    </div>
  );
};

export default AISearch;
