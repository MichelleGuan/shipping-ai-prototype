import React, { useState, useMemo, useEffect, useRef } from "react";
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, 
  ResponsiveContainer, BarChart, Bar 
} from "recharts";
import { Globe, Layers, ChevronDown, Check, ArrowLeftRight, Clock, Filter, SlidersHorizontal } from "lucide-react";

// --- Maersk Brand Color System ---
const MAERSK = {
  navy: "#00243D",      // Primary Navy
  blue: "#42B0D5",      // Action Blue
  lightBlue: "#E0F2F7", // Hover Background
  slate: "#64748B",     // Secondary Text
  border: "#E2E8F0",    // Border Gray
  white: "#FFFFFF",
  bg: "#F8FAFC"
};

// --- Strategic Product List (10 Items) ---
const PRODUCT_MASTER = [
  { id: "ev", label: "电动汽车 (EV)", color: "#00243D" },
  { id: "lithium", label: "锂电池", color: "#42B0D5" },
  { id: "solar", label: "太阳能组件", color: "#075985" },
  { id: "semi", label: "集成电路", color: "#334155" },
  { id: "medical", label: "精密医疗器械", color: "#64748b" },
  { id: "robotics", label: "工业机器人", color: "#94a3b8" },
  { id: "mobile", label: "智能终端", color: "#1e293b" },
  { id: "molds", label: "精密模具", color: "#475569" },
  { id: "chemicals", label: "特种化工", color: "#0c4a6e" },
  { id: "textiles", label: "高端纺织", color: "#cbd5e1" }
];

const REGIONS = ["ASEAN", "EU", "US", "LATAM", "Middle East"];
const MONTHS = ["2025-08", "2025-09", "2025-10", "2025-11", "2025-12", "2026-01"];

// --- Reusable Components ---

// 1. Maersk Style Toggle (Import/Export)
const TradeToggle = ({ mode, setMode }) => (
  <div className="flex bg-[#F1F5F9] p-1 rounded-lg border border-slate-200 w-fit">
    {["Export", "Import"].map((m) => (
      <button
        key={m}
        onClick={() => setMode(m)}
        className={`px-4 py-1.5 text-[11px] font-bold rounded-md transition-all uppercase tracking-wide ${
          mode === m
            ? "bg-[#00243D] text-white shadow-sm"
            : "text-slate-400 hover:text-[#00243D]"
        }`}
      >
        {m === "Export" ? "Outbound (出口)" : "Inbound (进口)"}
      </button>
    ))}
  </div>
);

// 2. Maersk Style Custom Dropdown (Multi-select supported)
const MaerskSelect = ({ label, icon: Icon, value, options, onChange, type = "single", selectedCount = 0 }) => {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (ref.current && !ref.current.contains(event.target)) setIsOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // For multi-select display
  const displayLabel = type === "multi" 
    ? `${label} (${selectedCount})` 
    : value;

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center gap-3 px-4 py-2.5 bg-white border rounded-xl text-xs font-bold transition-all shadow-sm min-w-[140px] justify-between ${
          isOpen ? "border-[#42B0D5] ring-2 ring-[#42B0D5]/10" : "border-[#E2E8F0] hover:border-[#42B0D5]"
        }`}
      >
        <div className="flex items-center gap-2 text-[#00243D]">
          {Icon && <Icon size={14} className="text-[#42B0D5]" />}
          <span className="truncate max-w-[100px]">{displayLabel}</span>
        </div>
        <ChevronDown size={14} className={`text-slate-400 transition-transform ${isOpen ? "rotate-180" : ""}`} />
      </button>

      {isOpen && (
        <div className="absolute top-full right-0 mt-2 w-64 bg-white border border-[#E2E8F0] rounded-xl shadow-xl z-50 overflow-hidden animate-in fade-in slide-in-from-top-2">
          <div className="max-h-[300px] overflow-y-auto p-1.5">
            {options.map((opt) => {
              const isSelected = type === "multi" 
                ? value.includes(opt.id || opt) 
                : value === opt;
              
              return (
                <div
                  key={opt.id || opt}
                  onClick={() => {
                    if (type === "single") {
                      onChange(opt);
                      setIsOpen(false);
                    } else {
                      onChange(opt.id || opt);
                    }
                  }}
                  className={`flex items-center justify-between px-3 py-2.5 rounded-lg cursor-pointer text-xs mb-0.5 transition-colors ${
                    isSelected ? "bg-[#F0F9FF] text-[#00243D] font-bold" : "text-slate-600 hover:bg-[#F8FAFC]"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    {opt.color && <span className="w-2 h-2 rounded-full" style={{ backgroundColor: opt.color }} />}
                    {opt.label || opt}
                  </span>
                  {isSelected && <Check size={12} className="text-[#42B0D5]" />}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

const SectionRegional = () => {
  // --- State: Chart 1 (Trend Analysis) ---
  const [trendMode, setTrendMode] = useState("Export");
  const [trendRegion, setTrendRegion] = useState("ASEAN");
  const [trendProds, setTrendProds] = useState(["ev", "lithium", "solar", "semi", "medical"]);
  
  // --- State: Chart 2 (Composition Analysis) ---
  const [compMode, setCompMode] = useState("Import");
  const [compRegions, setCompRegions] = useState(["ASEAN", "EU"]); // Multi-select regions
  const [compProds, setCompProds] = useState(PRODUCT_MASTER.map(p => p.id)); // Default all
  const [timeRange, setTimeRange] = useState([0, 5]);

  // --- Data Generation (Mock) ---
  const data = useMemo(() => {
    return MONTHS.map(date => ({
      date,
      ...REGIONS.reduce((acc, reg) => {
        PRODUCT_MASTER.forEach(p => {
          // Add some randomness but keep consistent seeds ideally
          acc[`${reg}_${p.id}_Export`] = Math.floor(Math.random() * 800) + 100;
          acc[`${reg}_${p.id}_Import`] = Math.floor(Math.random() * 400) + 50;
        });
        return acc;
      }, {})
    }));
  }, []);

  // --- Handlers ---
  const handleProdToggle = (id, currentList, setList) => {
    setList(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };

  const handleRegionToggle = (reg, currentList, setList) => {
    setList(prev => prev.includes(reg) ? prev.filter(x => x !== reg) : [...prev, reg]);
  };

  return (
    <div className="space-y-8 bg-white p-6 md:p-8">
      
      {/* ================= SECTION 1: TREND ANALYSIS ================= */}
      <section className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-visible">
        <div className="p-6 md:p-8 border-b border-slate-50 flex flex-col xl:flex-row justify-between items-start xl:items-center gap-6">
          <div className="space-y-4">
            <h3 className="text-xl md:text-2xl font-light text-[#00243D] flex items-center gap-3">
              <Globe size={22} className="text-[#42B0D5]" /> 
              区域{trendMode === "Export" ? "出口" : "进口"}趋势深度分析
            </h3>
            <div className="flex flex-wrap items-center gap-3">
              <TradeToggle mode={trendMode} setMode={setTrendMode} />
              <div className="flex items-center gap-2 px-3 py-1 bg-[#F8FAFC] rounded border border-slate-100">
                <Clock size={12} className="text-slate-400" />
                <span className="text-[10px] font-bold text-slate-500 uppercase">Real-time Data</span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 w-full xl:w-auto justify-end">
            {/* Region Selector (Single) */}
            <MaerskSelect 
              label="Region" icon={Filter}
              value={trendRegion} options={REGIONS}
              onChange={setTrendRegion} type="single"
            />
            
            {/* Product Selector (Multi) */}
            <MaerskSelect 
              label="产品选择" icon={Layers}
              value={trendProds} options={PRODUCT_MASTER}
              onChange={(id) => handleProdToggle(id, trendProds, setTrendProds)}
              type="multi" selectedCount={trendProds.length}
            />
          </div>
        </div>

        <div className="p-6 md:p-8 h-[400px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
              <XAxis dataKey="date" tick={{ fontSize: 10, fill: MAERSK.slate }} axisLine={false} tickLine={false} dy={10} />
              <YAxis tick={{ fontSize: 10, fill: MAERSK.slate }} axisLine={false} tickLine={false} dx={-10} />
              <Tooltip 
                contentStyle={{ borderRadius: "12px", border: "none", boxShadow: "0 10px 30px rgba(0,36,61,0.1)", padding: "12px" }}
                itemStyle={{ fontSize: "12px", padding: "2px 0" }}
                labelStyle={{ color: MAERSK.slate, marginBottom: "8px", fontSize: "11px" }}
              />
              <Legend iconType="circle" wrapperStyle={{ paddingTop: "20px", fontSize: "11px" }} />
              {trendProds.map(pid => {
                const prod = PRODUCT_MASTER.find(p => p.id === pid);
                return (
                  <Line 
                    key={pid} type="monotone" 
                    dataKey={`${trendRegion}_${pid}_${trendMode}`} 
                    name={prod.label} 
                    stroke={prod.color} strokeWidth={2.5} 
                    dot={{ r: 3, fill: prod.color, strokeWidth: 0 }}
                    activeDot={{ r: 6, strokeWidth: 0 }}
                  />
                );
              })}
            </LineChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* ================= SECTION 2: COMPOSITION ANALYSIS ================= */}
      <section className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6 md:p-8 overflow-visible">
        <div className="flex flex-col xl:flex-row justify-between items-start gap-8 mb-8">
          <div className="w-full max-w-2xl space-y-6">
            <h4 className="text-xl font-light text-[#00243D] flex items-center gap-3">
              <ArrowLeftRight size={22} className="text-[#42B0D5]" /> 
              产品{compMode === "Export" ? "出口" : "进口"}构成分析 (交叉透视)
            </h4>
            
            <div className="flex flex-wrap items-center gap-4">
               <TradeToggle mode={compMode} setMode={setCompMode} />
               
               {/* Time Range Slider */}
               <div className="flex-1 min-w-[200px] bg-[#F8FAFC] p-3 px-5 rounded-xl border border-slate-100">
                <div className="flex justify-between text-[10px] font-bold text-slate-400 mb-2 uppercase tracking-wide">
                  <span>{MONTHS[timeRange[0]]}</span>
                  <span className="text-[#42B0D5]">时间范围</span>
                  <span>{MONTHS[timeRange[1]]}</span>
                </div>
                <div className="relative h-1.5 bg-slate-200 rounded-full">
                  <div 
                    className="absolute h-full bg-[#00243D] rounded-full opacity-20"
                    style={{ 
                      left: `${(timeRange[0] / (MONTHS.length - 1)) * 100}%`, 
                      right: `${100 - (timeRange[1] / (MONTHS.length - 1)) * 100}%` 
                    }}
                  />
                  <input 
                    type="range" min="0" max={MONTHS.length - 1} value={timeRange[0]}
                    onChange={(e) => {
                      const val = Math.min(Number(e.target.value), timeRange[1]);
                      setTimeRange([val, timeRange[1]]);
                    }}
                    className="absolute w-full h-full opacity-0 cursor-pointer z-10"
                  />
                  <input 
                    type="range" min="0" max={MONTHS.length - 1} value={timeRange[1]}
                    onChange={(e) => {
                      const val = Math.max(Number(e.target.value), timeRange[0]);
                      setTimeRange([timeRange[0], val]);
                    }}
                    className="absolute w-full h-full opacity-0 cursor-pointer z-10"
                  />
                  {/* Visual Thumbs */}
                  <div className="absolute top-1/2 -mt-2 w-4 h-4 bg-[#00243D] rounded-full shadow-md pointer-events-none transition-all" style={{ left: `calc(${(timeRange[0] / (MONTHS.length - 1)) * 100}% - 8px)` }} />
                  <div className="absolute top-1/2 -mt-2 w-4 h-4 bg-[#42B0D5] rounded-full shadow-md pointer-events-none transition-all" style={{ left: `calc(${(timeRange[1] / (MONTHS.length - 1)) * 100}% - 8px)` }} />
                </div>
              </div>
            </div>
          </div>

          {/* Independent Filters for Section 2 */}
          <div className="flex flex-wrap gap-3 w-full xl:w-auto justify-end items-end">
             {/* Region Selector (Multi for Comparison) */}
             <MaerskSelect 
              label="区域对比" icon={Globe}
              value={compRegions} options={REGIONS}
              onChange={(id) => handleRegionToggle(id, compRegions, setCompRegions)}
              type="multi" selectedCount={compRegions.length}
            />

             {/* Product Selector (Multi) */}
             <MaerskSelect 
              label="产品选择" icon={SlidersHorizontal}
              value={compProds} options={PRODUCT_MASTER}
              onChange={(id) => handleProdToggle(id, compProds, setCompProds)}
              type="multi" selectedCount={compProds.length}
            />
          </div>
        </div>

        <div className="h-[350px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart 
              data={compRegions.map(reg => ({
                region: reg,
                ...compProds.reduce((acc, pid) => {
                  // Sum data over the selected time range
                  let sum = 0;
                  for(let i = timeRange[0]; i <= timeRange[1]; i++) {
                    sum += data[i][`${reg}_${pid}_${compMode}`];
                  }
                  acc[pid] = sum;
                  return acc;
                }, {})
              }))}
            >
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
              <XAxis dataKey="region" tick={{ fontSize: 11, fontWeight: 'bold', fill: MAERSK.navy }} axisLine={false} tickLine={false} />
              <YAxis hide />
              <Tooltip 
                cursor={{ fill: '#F8FAFC' }}
                contentStyle={{ borderRadius: "12px", border: "none", boxShadow: "0 10px 30px rgba(0,36,61,0.1)" }}
              />
              <Legend iconType="rect" />
              {compProds.map(pid => {
                const prod = PRODUCT_MASTER.find(p => p.id === pid);
                return (
                   <Bar 
                    key={pid} dataKey={pid} stackId="a" 
                    name={prod.label} fill={prod.color}
                    radius={[0,0,0,0]} barSize={60}
                  />
                );
              })}
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>
    </div>
  );
};

export default SectionRegional;
