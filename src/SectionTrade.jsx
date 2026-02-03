import React, { useState } from "react";
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, 
  ResponsiveContainer, ScatterChart, Scatter, ZAxis, Cell 
} from "recharts";
import { Ship, Zap, Globe, Anchor } from "lucide-react";

// --- 马士基风格配色体系 ---
const THEME = {
  navy: "#00243D",      
  blue: "#42B0D5",      
  teal: "#009196",      
  orange: "#E86D1F",    
  gray: "#94A3B8",
  gridLine: "#F1F5F9"
};

// --- 1. 区域分析数据 (保持不变) ---
const areaData = [
  { year: "2025-09", asean: 15.5, eu: 14.5, us: 15.8, globalSouth: 12.1 },
  { year: "2025-10", asean: 15.8, eu: 14.9, us: 15.5, globalSouth: 12.5 },
  { year: "2025-11", asean: 16.1, eu: 15.2, us: 15.2, globalSouth: 12.9 },
  { year: "2025-12", asean: 16.4, eu: 15.5, us: 15.0, globalSouth: 13.4 },
  { year: "2026-01", asean: 17.2, eu: 15.8, us: 14.8, globalSouth: 14.2 },
];

// --- 2. 进出口结构数据 (保持不变) ---
const tradeStructureData = {
  export: [
    { name: "电动汽车 (EV)", x: 28, y: 12, z: 800, color: THEME.teal },
    { name: "锂电池", x: 22, y: 8, z: 600, color: THEME.teal },
    { name: "光伏组件", x: 15, y: 7, z: 500, color: THEME.teal },
    { name: "集成电路", x: 18, y: 15, z: 900, color: THEME.blue },
    { name: "自动数据处理设备", x: 5, y: 18, z: 1000, color: THEME.navy },
    { name: "高端装备制造", x: 12, y: 6, z: 400, color: THEME.orange }
  ],
  import: [
    { name: "原油/能源", x: 5, y: 18, z: 1000, color: THEME.navy },
    { name: "集成电路", x: 18, y: 15, z: 900, color: THEME.blue },
    { name: "半导体设备", x: 22, y: 6, z: 500, color: THEME.teal },
    { name: "大宗农产品", x: 8, y: 10, z: 700, color: THEME.orange },
    { name: "消费品", x: 10, y: 8, z: 400, color: "#64748B" },
  ]
};

// --- 新增：马士基风格切换组件 (完全复刻您提供的样式) ---
const MaerskToggle = ({ options, activeValue, onChange }) => (
  <div className="flex bg-[#F1F5F9] p-1 rounded-lg border border-slate-200 w-fit">
    {options.map((opt) => (
      <button
        key={opt.value}
        onClick={() => onChange(opt.value)}
        className={`px-4 py-1.5 text-[11px] font-bold rounded-md transition-all uppercase tracking-wide ${
          activeValue === opt.value
            ? "bg-[#00243D] text-white shadow-sm"
            : "text-slate-400 hover:text-[#00243D]"
        }`}
      >
        {opt.label}
      </button>
    ))}
  </div>
);

const SectionTrade = () => {
  // 状态管理
  const [areaTradeType, setAreaTradeType] = useState("出口"); // 第一板块状态
  const [structureView, setStructureView] = useState("export"); // 第二板块状态

  return (
    <div className="space-y-12 bg-white p-4 font-sans">
      
      {/* ======================= 板块一：区域深度分析 ======================= */}
      <section className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm">
        <div className="flex justify-between items-center mb-10 pb-6 border-b border-slate-50">
          <div>
            <h3 className="text-xl font-light text-[#00243D] flex items-center gap-3">
              <Globe size={20} className="text-[#42B0D5]" /> 中国{areaTradeType}地区深度分析 (2026-01)
            </h3>
          </div>
          
          {/* 修改点 1：使用新的 Toggle 样式 */}
          <MaerskToggle 
            activeValue={areaTradeType}
            onChange={setAreaTradeType}
            options={[
              { value: "出口", label: "Outbound (出口)" },
              { value: "进口", label: "Inbound (进口)" }
            ]}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">
          <div className="lg:col-span-3 h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={areaData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={THEME.gridLine} />
                <XAxis dataKey="year" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10 }} axisLine={false} tickLine={false} unit="%" />
                <Tooltip contentStyle={{ borderRadius: "12px", border: "none", boxShadow: "0 10px 25px rgba(0,0,0,0.05)" }} />
                <Legend iconType="circle" wrapperStyle={{ paddingTop: '20px' }} />
                <Line type="monotone" dataKey="asean" name="东盟" stroke={THEME.navy} strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                <Line type="monotone" dataKey="globalSouth" name="全球南方" stroke={THEME.orange} strokeWidth={2} strokeDasharray="5 5" />
                <Line type="monotone" dataKey="eu" name="欧盟" stroke={THEME.blue} strokeWidth={2} />
                <Line type="monotone" dataKey="us" name="美国" stroke={THEME.gray} strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
          
          <div className="bg-slate-50 rounded-2xl p-6 flex flex-col justify-center border border-slate-100">
            <div className="flex items-center gap-2 text-[#00243D] text-xs font-bold mb-4">
              <Ship size={14} className="text-[#42B0D5]" /> 航运洞察
            </div>
            <p className="text-xs text-slate-600 leading-relaxed font-light">
              2026年1月，<strong>东盟航线</strong> 运力需求达到历史同期高位。随着“全球南方”贸易路径的多元化，非洲与拉美方向的直航服务频率提升了 15%。建议{areaTradeType}商关注 1 月末的舱位预警，避开节前物流拥堵期。
            </p>
          </div>
        </div>
      </section>

      {/* ======================= 板块二：进出口产品结构演变 ======================= */}
      <section className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm">
        <div className="flex justify-between items-center mb-10 pb-6 border-b border-slate-50">
          <div>
            <h3 className="text-xl font-light text-[#00243D] flex items-center gap-3">
              <Zap size={20} className="text-[#42B0D5]" /> 中国{structureView === 'export' ? '出口' : '进口'}产品结构演变 (2026趋势)
            </h3>
            <p className="text-[10px] text-slate-400 mt-1 uppercase">High-Value Categories & Growth Momentum</p>
          </div>

          {/* 修改点 2：使用新的 Toggle 样式 */}
          <MaerskToggle 
            activeValue={structureView}
            onChange={setStructureView}
            options={[
              { value: "export", label: "Outbound (出口)" },
              { value: "import", label: "Inbound (进口)" }
            ]}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">
          <div className="lg:col-span-3 h-[450px]">
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart margin={{ top: 20, right: 30, bottom: 40, left: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={THEME.gridLine} />
                <XAxis 
                  type="number" 
                  dataKey="x" 
                  name="同比增速" 
                  unit="%" 
                  label={{ value: '同比增速 (%)', position: 'bottom', offset: 0, fontSize: 10, fill: THEME.gray }} 
                  tick={{fontSize: 10}} 
                  tickLine={false}
                />
                <YAxis 
                  type="number" 
                  dataKey="y" 
                  name="占比" 
                  unit="%" 
                  label={{ value: structureView === 'export' ? '出口占比 (%)' : '进口占比 (%)', angle: -90, position: 'insideLeft', fontSize: 10, fill: THEME.gray }} 
                  tick={{fontSize: 10}} 
                  tickLine={false}
                />
                <ZAxis type="number" dataKey="z" range={[100, 1000]} />
                <Tooltip 
                  cursor={{ strokeDasharray: '3 3' }} 
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      const data = payload[0].payload;
                      return (
                        <div className="bg-white p-3 shadow-xl rounded-lg border border-slate-50">
                          <p className="text-xs font-bold text-[#00243D] mb-1">{data.name}</p>
                          <div className="flex flex-col gap-1">
                            <span className="text-[10px] text-slate-500">占比: <span className="font-medium text-slate-700">{data.y}%</span></span>
                            <span className="text-[10px] text-slate-500">增速: <span className={`font-medium ${data.x > 10 ? 'text-teal-600' : 'text-slate-700'}`}>+{data.x}%</span></span>
                          </div>
                        </div>
                      );
                    }
                    return null;
                  }} 
                />
                <Scatter name="产品大类" data={tradeStructureData[structureView]}>
                  {tradeStructureData[structureView].map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} fillOpacity={0.8} />
                  ))}
                </Scatter>
              </ScatterChart>
            </ResponsiveContainer>
          </div>
          
          <div className="bg-slate-50 rounded-2xl p-6 flex flex-col justify-center border border-slate-100">
            <div className="flex items-center gap-2 text-[#00243D] text-xs font-bold mb-4">
              <Anchor size={14} className="text-[#42B0D5]" /> 
              {structureView === 'export' ? '出口航运洞察' : '进口供应链洞察'}
            </div>
            
            <p className="text-xs text-slate-600 leading-relaxed font-light">
              {structureView === 'export' ? (
                <>
                  <strong>“新三样”</strong> 的持续爆发对特种运输（Roll-on/Roll-off）及危险品货柜提出了更高要求。与此同时，集成电路占比的提升带动了 2026 年初<strong>空运货量</strong> 5% 的反弹。物流策略应从“单一海运”转向“海陆空多式联运”。
                </>
              ) : (
                <>
                  <strong>高科技中间品</strong> 进口需求激增，尤其在半导体设备领域。企业需关注供应链韧性，建议增加<strong>备货周期</strong>并启用备用物流方案。大宗农产品进口保持稳定，但需留意南美港口的季节性拥堵。
                </>
              )}
            </p>
            
            <div className="mt-4 p-3 bg-white rounded-lg border border-slate-200/50">
              <div className="text-[10px] text-slate-400 mb-1">重点关注</div>
              <div className="text-[11px] text-[#00243D] font-medium">
                {structureView === 'export' ? '新能源汽车跨洋运输安全标准更新' : '关键原材料进口清关时效优化'}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SectionTrade;
