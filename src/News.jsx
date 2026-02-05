import React from "react";
import { 
  ArrowLeft, FileText, Globe, TrendingUp, ExternalLink,
  BrainCircuit, Ship, Anchor, Zap, Quote, Download, Share2
} from "lucide-react";
import { useNavigate } from "react-router-dom";

// --- 马士基官方品牌配色定义 ---
const MAERSK_BRAND = {
  blue: "#42B0D5",      // 马士基标准蓝
  darkNavy: "#00243D",  // 深海军蓝 (用于标题和深色背景)
  bg: "#F8FAFC",        // 浅灰背景
  white: "#FFFFFF",     // 纯白
  border: "#E2E8F0",    // 边框色
  textMain: "#00243D",  // 主文字色
  textSub: "#64748B"    // 副文字色
};

const SectionHeader = ({ icon: Icon, title }) => (
  <div className="flex items-center gap-2 mb-6 pb-2 border-b" style={{ borderColor: MAERSK_BRAND.border }}>
    <Icon size={18} style={{ color: MAERSK_BRAND.blue }} />
    <h3 className="font-bold text-xs uppercase tracking-[0.15em]" style={{ color: MAERSK_BRAND.darkNavy }}>{title}</h3>
  </div>
);

const News = () => {
  const navigate = useNavigate();

  const handleDownloadPDF = () => alert("正在生成马士基官方格式报告...");
  const handleShareToTeams = () => window.open(`https://teams.microsoft.com/l/chat/0/0?message=请查阅最新的太平洋贸易协定分析报告。`, '_blank');

  return (
    <div className="min-h-screen pb-20" style={{ backgroundColor: MAERSK_BRAND.bg, color: MAERSK_BRAND.textMain }}>
      
      {/* 1. 顶部操作栏 */}
      <header className="bg-white border-b sticky top-0 z-40" style={{ borderColor: MAERSK_BRAND.border }}>
        <div className="max-w-6xl mx-auto px-8 h-20 flex items-center justify-between">
          <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-sm font-medium hover:opacity-70 transition-opacity">
            <ArrowLeft size={16} /> <span>返回仪表盘</span>
          </button>
          
          <div className="flex items-center gap-4">
            <button 
              onClick={handleDownloadPDF}
              className="flex items-center gap-2 px-5 py-2.5 text-xs font-bold border rounded transition-all hover:bg-gray-50" 
              style={{ borderColor: MAERSK_BRAND.border, color: MAERSK_BRAND.darkNavy }}
            >
              <Download size={14} /> 下载 PDF 报告
            </button>
            <button 
              onClick={handleShareToTeams}
              className="flex items-center gap-2 px-5 py-2.5 text-xs font-bold text-white rounded shadow-sm transition-all hover:opacity-90" 
              style={{ backgroundColor: MAERSK_BRAND.blue }}
            >
              <Share2 size={14} /> 转发至 Teams
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-8 py-12">
        
        {/* 文章标题区 */}
        <div className="mb-16 max-w-4xl">
          <div className="flex items-center gap-3 mb-6">
            <span className="text-[10px] font-bold px-2.5 py-1 rounded text-white uppercase tracking-widest" style={{ backgroundColor: MAERSK_BRAND.darkNavy }}>战略决策级</span>
            <span className="text-[10px] font-bold uppercase tracking-widest" style={{ color: MAERSK_BRAND.textSub }}>发布日期: 2026-02-03</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-light leading-tight mb-6">
            2026 太平洋伙伴关系框架：<br/>
            <span className="font-bold">关税取消与绿色走廊数字化强制令</span>
          </h1>
          <p className="text-xl font-light leading-relaxed max-w-3xl" style={{ color: MAERSK_BRAND.textSub }}>
            太平洋沿岸 12 国签署里程碑式协议，旨在立即取消绿色技术组件关税，并于 2026 年 Q4 前建立强制性“数字优先”通关机制。
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* 左侧：一手数据 & 引用来源 */}
          <div className="lg:col-span-4 space-y-12">
            
            {/* 板块一：一手数据 (PRIMARY DATA) */}
            <section>
              <SectionHeader icon={FileText} title="一手数据 (Primary Data)" />
              <div className="space-y-4">
                {[
                  { label: "新能源组件关税", value: "0%", sub: "原税率: 12.5%", trend: "down" },
                  { label: "海关通关时间", value: "< 4 小时", sub: "数字化目标", trend: "neutral" },
                  { label: "Q3 预计货量 (TEU)", value: "2.4M", sub: "同比 +18%", trend: "up" }
                ].map((item, idx) => (
                  <div key={idx} className="p-6 bg-white border rounded shadow-sm" style={{ borderColor: MAERSK_BRAND.border }}>
                    <p className="text-[10px] font-bold uppercase tracking-wider mb-2" style={{ color: MAERSK_BRAND.textSub }}>{item.label}</p>
                    <div className="flex items-end gap-3">
                      <span className="text-3xl font-bold" style={{ color: MAERSK_BRAND.darkNavy }}>{item.value}</span>
                      <span className="text-xs font-bold pb-1" style={{ color: MAERSK_BRAND.blue }}>{item.sub}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 板块四：引用来源 (CITED SOURCES) */}
            <section>
              <SectionHeader icon={Quote} title="引用来源 (Cited Sources)" />
              <div className="bg-white border rounded divide-y" style={{ borderColor: MAERSK_BRAND.border }}>
                {[
                  { name: "PPF 2026 协议全文", type: "政府文件" },
                  { name: "WTO 年度贸易展望", type: "市场研报" },
                  { name: "马士基亚洲运营数据", type: "内部数据" }
                ].map((source, idx) => (
                  <div key={idx} className="p-4 flex items-center justify-between group cursor-pointer hover:bg-gray-50 transition-colors">
                    <div>
                      <p className="text-sm font-bold" style={{ color: MAERSK_BRAND.darkNavy }}>{source.name}</p>
                      <p className="text-[10px] uppercase font-medium" style={{ color: MAERSK_BRAND.textSub }}>{source.type}</p>
                    </div>
                    <ExternalLink size={14} className="opacity-30 group-hover:opacity-100" style={{ color: MAERSK_BRAND.blue }} />
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* 右侧：AI 解读 & 航运建议 */}
          <div className="lg:col-span-8 space-y-12">
            
            {/* 板块二：AI 解读 (ANALYSIS) */}
            <section className="p-10 rounded-xl text-white shadow-xl relative overflow-hidden" style={{ backgroundColor: MAERSK_BRAND.darkNavy }}>
              <div className="absolute top-0 right-0 w-64 h-64 rounded-full blur-[100px] opacity-20" style={{ backgroundColor: MAERSK_BRAND.blue }}></div>
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-8">
                  <div className="p-2 bg-white/10 rounded-lg">
                    <BrainCircuit size={28} style={{ color: MAERSK_BRAND.blue }} />
                  </div>
                  <h3 className="text-xl font-bold tracking-tight">马士基 AI 深度解读</h3>
                </div>
                <div className="space-y-6 text-lg font-light leading-relaxed text-blue-50/80">
                  <p>
                    <strong className="text-white font-bold">战略转变：</strong> 电动汽车组件关税的取消将引发 <span style={{ color: MAERSK_BRAND.blue }}>跨太平洋东行航线货量激增 (+15-18%)</span>。越南和马来西亚将成为主要受益者，需提前布局运力。
                  </p>
                  <p>
                    <strong className="text-white font-bold">合规风险：</strong> 强制性数字化通关要求所有舱单信息通过 API 对接。目前洛杉矶港旧系统存在合规缺口，若不升级将面临货物滞留风险。
                  </p>
                  <div className="mt-8 p-5 bg-white/5 border border-white/10 rounded-lg flex items-start gap-4">
                    <TrendingUp className="mt-1" size={20} style={{ color: MAERSK_BRAND.blue }} />
                    <div>
                      <h4 className="text-white font-bold text-sm mb-1">营收机遇</h4>
                      <p className="text-sm">针对“绿色走廊”认证舱位，马士基 ECO Delivery™ 产品可实行 10% 左右的溢价策略。</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* 板块三：航运建议 (ACTIONABLE ADVICE) */}
            <section>
              <SectionHeader icon={Zap} title="航运建议 (Actionable Advice)" />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  { 
                    title: "运力重调 (Capacity)", 
                    desc: "将 AE-10 航线的 2 艘 3E 级船舶调拨至 TP-6 线，以应对 Q3 货量高峰。",
                    priority: "High"
                  },
                  { 
                    title: "定价策略 (Pricing)", 
                    desc: "立即更新电池类 (HS 8507) 货物的即期与合约价格基准。",
                    priority: "High"
                  },
                  { 
                    title: "IT 系统升级 (Tech)", 
                    desc: "启动“太平洋链接计划”，确保洛杉矶码头系统在 9 月前符合 API 规范。",
                    priority: "Medium"
                  },
                  { 
                    title: "客户咨询 (Client)", 
                    desc: "针对前 20 大零售客户发起定向沟通，强调马士基的数字化合规优势。",
                    priority: "Medium"
                  }
                ].map((item, idx) => (
                  <div key={idx} className="p-6 bg-white border rounded shadow-sm hover:shadow-md transition-shadow" style={{ borderColor: MAERSK_BRAND.border }}>
                    <div className="flex justify-between items-start mb-4">
                      <h4 className="font-bold text-sm" style={{ color: MAERSK_BRAND.darkNavy }}>{item.title}</h4>
                      <span className="text-[9px] px-2 py-0.5 rounded font-bold uppercase" 
                        style={{ 
                          backgroundColor: item.priority === "High" ? "#FEE2E2" : "#E0F2FE", 
                          color: item.priority === "High" ? "#EF4444" : MAERSK_BRAND.blue 
                        }}>
                        {item.priority === "High" ? "高优先级" : "中优先级"}
                      </span>
                    </div>
                    <p className="text-xs leading-relaxed" style={{ color: MAERSK_BRAND.textSub }}>{item.desc}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
};

export default News;
