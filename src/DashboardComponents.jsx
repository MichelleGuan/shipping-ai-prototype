import React, { useState, useEffect, useRef, useMemo } from "react";
import { 
  ChevronDown, Check, X, ArrowRight, Activity, Clock, Container, Gauge, 
  Waves, Wind, AlertTriangle 
} from "lucide-react";

// --- 样式常量 ---
export const THEME = {
  navy: "#00243D",
  blue: "#42B0D5",
  gray: "#9CA3AF",
  lightGray: "#F3F4F6",
  gridLine: "#F3F4F6",
  momColor: "#94a3b8" // 环比线条颜色（浅灰色）
};

// --- 基础组件: 数字滚动 ---
export const AnimatedNumber = ({ value, suffix = "" }) => {
  const [displayValue, setDisplayValue] = useState(0);
  useEffect(() => {
    let start = 0;
    const end = value;
    const duration = 800;
    let startTime = null;
    const animate = (currentTime) => {
      if (!startTime) startTime = currentTime;
      const progress = currentTime - startTime;
      const ratio = Math.min(progress / duration, 1);
      const ease = 1 - Math.pow(1 - ratio, 4);
      setDisplayValue(start + (end - start) * ease);
      if (progress < duration) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [value]);
  return <span>{displayValue.toFixed(1)}{suffix}</span>;
};

// --- 基础组件: 进出口切换按钮 ---
export const TradeToggle = ({ value, onChange }) => (
  <div className="flex p-1 bg-gray-100 rounded-lg shadow-inner">
    {['出口', '进口'].map((type) => (
      <button
        key={type}
        onClick={() => onChange(type)}
        className={`px-4 py-1.5 text-xs rounded-md transition-all duration-200 ${
          value === type 
          ? "bg-white text-[#00243D] shadow-sm font-bold" 
          : "text-gray-400 hover:text-gray-600"
        }`}
      >
        {type}
      </button>
    ))}
  </div>
);

// --- 基础组件: 指标卡片 (支持同比+环比) ---
export const MetricCard = ({ title, value, yoy, mom, variant = "outline" }) => {
  const styles = {
    "solid-navy": "bg-[#00243D] text-white border-transparent",
    "solid-blue": "bg-[#42B0D5] text-white border-transparent",
    "outline": "bg-white text-[#00243D] border-gray-100 hover:border-[#42B0D5]"
  };
  
  return (
    <div className={`p-4 rounded-xl border transition-all shadow-sm ${styles[variant]}`}>
      <div className="text-[10px] opacity-70 uppercase tracking-wider mb-1">{title}</div>
      <div className="text-2xl font-light mb-2">
        {variant === "outline" ? <AnimatedNumber value={value} suffix="%" /> : <span>${value}B</span>}
      </div>
      <div className="space-y-1">
        <div className="text-[9px] flex items-center gap-1 opacity-80">
          <span className="w-1.5 h-1.5 rounded-full bg-current opacity-40"></span>
          同比: <AnimatedNumber value={yoy} suffix="%" />
        </div>
        {mom !== undefined && (
          <div className="text-[9px] flex items-center gap-1 opacity-60">
            <span className="w-1.5 h-1.5 rounded-full border border-current opacity-40"></span>
            环比: <AnimatedNumber value={mom} suffix="%" />
          </div>
        )}
      </div>
    </div>
  );
};

// --- 其他基础组件 (NavItem, DetailCard, Dropdown, Slider, Modal 等保持不变) ---
export const NavItem = ({ icon, text, active = false }) => (
  <div className={`flex items-center gap-4 px-4 py-3 cursor-pointer rounded-lg transition-all group ${active ? "bg-[#00243D] text-white shadow-lg" : "text-gray-500 hover:bg-blue-50 hover:text-[#00243D]"}`}>
    <div className={`transition-colors ${active ? "text-[#42B0D5]" : "text-gray-400 group-hover:text-[#42B0D5]"}`}>{icon}</div>
    <span className="font-medium text-sm tracking-wide">{text}</span>
    {active && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-[#42B0D5] shadow-[0_0_8px_#42B0D5]"></div>}
  </div>
);

export const DetailCard = ({ icon: Icon, label, value, sub, color = "text-[#00243D]" }) => (
  <div className="p-4 rounded-xl bg-gray-50 border border-gray-100">
    <div className="flex items-center gap-2 mb-2">
      <Icon size={14} className="text-gray-400" />
      <span className="text-xs text-gray-500">{label}</span>
    </div>
    <div className={`text-xl font-semibold ${color}`}>{value}</div>
    <div className="text-[10px] text-gray-400 mt-1">{sub}</div>
  </div>
);

export const SimpleDropdown = ({ icon: Icon, label, options, selected, onSelect }) => {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const handleClick = (e) => { if (ref.current && !ref.current.contains(e.target)) setIsOpen(false); };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);
  return (
    <div className="relative" ref={ref}>
      <button onClick={() => setIsOpen(!isOpen)} className={`border border-gray-200 rounded-lg px-3 py-2 text-xs font-medium flex items-center gap-2 bg-white hover:border-[#42B0D5] transition-all min-w-[130px] justify-between ${isOpen ? 'ring-2 ring-[#42B0D5]/20 border-[#42B0D5]' : ''}`}>
        <span className="flex items-center gap-2 text-gray-600">
          {Icon && <Icon size={14} className="text-[#42B0D5]" />}
          <span className="truncate max-w-[90px]">{selected}</span>
        </span>
        <ChevronDown size={14} className={`transition-transform duration-200 text-gray-400 ${isOpen ? "rotate-180" : ""}`} />
      </button>
      {isOpen && (
        <div className="absolute right-0 mt-2 w-full min-w-[140px] bg-white border border-gray-100 rounded-lg shadow-xl z-30 py-1 max-h-60 overflow-y-auto">
          {options.map((opt) => (
            <div key={opt} onClick={() => { onSelect(opt); setIsOpen(false); }} className={`px-3 py-2 text-xs cursor-pointer flex justify-between items-center ${selected === opt ? "bg-blue-50 text-[#00243D]" : "text-gray-600 hover:bg-gray-50"}`}>
              {opt}
              {selected === opt && <Check size={12} className="text-[#42B0D5]"/>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export const TimeRangeSlider = ({ range, setRange }) => {
  const timeLabels = useMemo(() => {
    const labels = [];
    const endDate = new Date(2026, 1, 1);
    for (let i = 35; i >= 0; i--) {
      const d = new Date(endDate.getFullYear(), endDate.getMonth() - i, 1);
      labels.push(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`);
    }
    return labels;
  }, []);
  const handleChange = (e, index) => {
    const newVal = parseInt(e.target.value);
    const newRange = [...range];
    newRange[index] = newVal;
    if (index === 0 && newVal >= range[1]) newRange[0] = range[1] - 1;
    if (index === 1 && newVal <= range[0]) newRange[1] = range[0] + 1;
    setRange(newRange);
  };
  return (
    <div className="w-full px-2 mt-4 mb-2 select-none">
      <div className="relative h-1.5 bg-gray-100 rounded-full">
        <div className="absolute h-full bg-[#42B0D5] opacity-30 rounded-full" style={{ left: `${(range[0] / 35) * 100}%`, right: `${100 - (range[1] / 35) * 100}%` }} />
        <input type="range" min="0" max="35" value={range[0]} onChange={(e) => handleChange(e, 0)} className="absolute w-full -top-1.5 h-4 pointer-events-none appearance-none bg-transparent z-10 [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:bg-[#00243D] [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:shadow-md" />
        <input type="range" min="0" max="35" value={range[1]} onChange={(e) => handleChange(e, 1)} className="absolute w-full -top-1.5 h-4 pointer-events-none appearance-none bg-transparent z-10 [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:bg-[#42B0D5] [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:shadow-md" />
      </div>
      <div className="flex justify-between text-[10px] text-gray-400 mt-2 font-mono">
        <span>{timeLabels[0]}</span>
        <span className="font-bold text-[#00243D] bg-blue-50 px-2 py-0.5 rounded">{timeLabels[range[0]]} <span className="text-gray-300 px-1">→</span> {timeLabels[range[1]]}</span>
        <span>{timeLabels[35]}</span>
      </div>
    </div>
  );
};

export const SectionTimeHeader = ({ title, icon: Icon, viewMode, setViewMode, selectedLabel, setSelectedLabel, monthlyOptions, yearlyOptions, rightContent }) => {
  return (
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4 border-b border-gray-50 pb-4 w-full">
      <h3 className="text-lg font-light text-[#00243D] flex items-center gap-2">
        {Icon && <Icon size={18} className="text-[#42B0D5]" />} {title}
      </h3>
      <div className="flex items-center gap-3">
        {rightContent}
        <div className="bg-gray-50 p-1 rounded-lg flex text-[10px]">
          {['monthly', 'yearly'].map(mode => (
            <button key={mode} onClick={() => { setViewMode(mode); setSelectedLabel(mode === 'monthly' ? monthlyOptions[0] : yearlyOptions[0]); }} className={`px-3 py-1 rounded-md transition-all ${viewMode === mode ? "bg-white text-[#00243D] shadow-sm font-bold" : "text-gray-400 hover:text-gray-600"}`}>
              {mode === 'monthly' ? '月度' : '年度'}
            </button>
          ))}
        </div>
        <SimpleDropdown icon={Clock} selected={selectedLabel} options={viewMode === 'monthly' ? monthlyOptions : yearlyOptions} onSelect={setSelectedLabel} />
      </div>
    </div>
  );
};

export const Modal = ({ isOpen, onClose, title, icon: Icon, children }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 bg-[#00243D]/40 backdrop-blur-sm z-50 flex items-center justify-center" onClick={onClose}>
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl m-4 overflow-hidden animate-in fade-in zoom-in-95 duration-200 border border-gray-100" onClick={(e) => e.stopPropagation()}>
        <div className="flex justify-between items-center px-6 py-5 border-b border-gray-100 bg-white">
          <h3 className="text-lg font-light text-[#00243D] flex items-center gap-3">
            <div className="p-1.5 bg-blue-50 rounded text-[#42B0D5]">{Icon && <Icon size={18} />}</div>
            {title}
          </h3>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded-full text-gray-400 transition-colors"><X size={20} /></button>
        </div>
        <div className="p-8 max-h-[75vh] overflow-y-auto custom-scrollbar">{children}</div>
        <div className="px-6 py-4 border-t border-gray-50 flex justify-end bg-gray-50/50">
          <button onClick={onClose} className="px-6 py-2.5 bg-[#00243D] text-white text-sm font-medium rounded hover:bg-[#42B0D5] transition-colors">关闭详情</button>
        </div>
      </div>
    </div>
  );
};

// --- DATA MOCKS (更新了 MoM 数据) ---
export const MONTHLY_OPTIONS = ["2025年12月", "2025年11月", "2025年10月", "2025年9月", "2025年8月", "2025年7月"];
export const YEARLY_OPTIONS = ["2025", "2024", "2023"];

export const monthlyData = [
  {label:"1月",export:5,exportMoM:1.2,import:-8,importMoM:-2.1},
  {label:"2月",export:-5,exportMoM:-0.8,import:-6,importMoM:0.5},
  {label:"3月",export:8,exportMoM:2.3,import:2,importMoM:1.8},
  {label:"4月",export:6,exportMoM:-1.1,import:5,importMoM:1.2},
  {label:"5月",export:8,exportMoM:1.5,import:4,importMoM:0.9},
  {label:"6月",export:9,exportMoM:2.0,import:6,importMoM:1.4},
  {label:"7月",export:7,exportMoM:-0.5,import:5,importMoM:-0.3},
  {label:"8月",export:12,exportMoM:3.1,import:8,importMoM:2.5},
  {label:"9月",export:8,exportMoM:-1.2,import:4,importMoM:-1.1},
  {label:"10月",export:11,exportMoM:2.8,import:6,importMoM:1.7},
  {label:"11月",export:5,exportMoM:-2.4,import:-2,importMoM:-1.9},
  {label:"12月",export:8,exportMoM:1.9,import:1,importMoM:0.8}
];

export const yearlyData = [{label:"2021",export:3.2,import:1.5},{label:"2022",export:4.8,import:-2.1},{label:"2023",export:5.1,import:2.3},{label:"2024",export:4.5,import:3.1},{label:"2025",export:5.5,import:0.0}];

export const kpiMockData = {
  "2025年12月":{expYear:5.5,expCurr:6.6,expMom:1.9,impYear:0.0,impCurr:5.7,impMom:0.8},
  "2025年11月":{expYear:5.3,expCurr:4.2,expMom:-2.4,impYear:-0.5,impCurr:3.1,impMom:-1.9},
  "2025年10月":{expYear:5.1,expCurr:3.8,expMom:2.8,impYear:-0.8,impCurr:2.5,impMom:1.7},
  "2025年9月":{expYear:4.9,expCurr:2.1,expMom:-1.2,impYear:-1.2,impCurr:1.0,impMom:-1.1},
  "2025年8月":{expYear:4.8,expCurr:5.5,expMom:3.1,impYear:-1.0,impCurr:4.2,impMom:2.5},
  "2025年7月":{expYear:4.6,expCurr:3.0,expMom:-0.5,impYear:-1.5,impCurr:0.8,impMom:-0.3},
  2025:{expYear:5.5,expCurr:5.5,expMom:0,impYear:0.0,impCurr:0.0,impMom:0},
  2024:{expYear:4.5,expCurr:4.5,expMom:0,impYear:3.1,impCurr:3.1,impMom:0},
  2023:{expYear:5.1,expCurr:5.1,expMom:0,impYear:2.3,impCurr:2.3,impMom:0}
};

// 其他 Mock 数据保持不变...
export const areaData = [{year:"202501",us:5,eu:8,asean:12},{year:"202502",us:-2,eu:10,asean:15},{year:"202503",us:-5,eu:12,asean:14},{year:"202504",us:-8,eu:11,asean:18},{year:"202505",us:-4,eu:13,asean:20},{year:"202506",us:-2,eu:14,asean:19},{year:"202507",us:2,eu:15,asean:22},{year:"202508",us:4,eu:12,asean:21},{year:"202509",us:1,eu:10,asean:23},{year:"202510",us:-3,eu:9,asean:20},{year:"202511",us:-5,eu:8,asean:18},{year:"202512",us:-2,eu:10,asean:19}];
export const productData = [{x:10,y:30,z:200,name:"汽车"},{x:5,y:50,z:400,name:"电子产品"},{x:-5,y:10,z:100,name:"纺织品"},{x:15,y:20,z:150,name:"机械设备"},{x:8,y:40,z:300,name:"高科技"}];
export const matrixData = [{region:"美国",汽车:120,电子产品:550,纺织品:150,机械设备:300},{region:"欧盟",汽车:480,电子产品:320,纺织品:200,机械设备:420},{region:"东盟",汽车:180,电子产品:600,纺织品:450,机械设备:280},{region:"非洲",汽车:150,电子产品:120,纺织品:300,机械设备:500},{region:"拉美",汽车:220,电子产品:200,纺织品:180,机械设备:250}];
export const productColors = {汽车:THEME.navy,电子产品:THEME.blue,机械设备:THEME.gray,纺织品:"#FDBA74"};
export const newsDB = [{id:1,category:"地缘政治",level:"高危",date:"2026-02-03",title:"太平洋地区签署新贸易协定",content:"太平洋贸易路线的重大更新..."},{id:2,category:"交通物流",level:"中等",date:"2026-02-02",title:"苏伊士运河维护计划更新",content:"由于下周计划进行的疏浚作业..."}];
export const portData = [{id:1,name:"上海 (CNSHA)",status:"拥堵",wait:"3-5 天",yard:"88%",crane:"28 mph",time:"2026-02-03 08:00"}];
export const weatherData = [{id:1,region:"北大西洋",condition:"风暴",temp:"4°C",impact:"高影响",wind:"55 kts",wave:"6.5m",routes:"A1, A4",time:"2026-02-03 09:00"}];
