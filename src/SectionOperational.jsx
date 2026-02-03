import React, { useState, useEffect, useRef } from "react";
import { 
  Search, FileText, ArrowRight, Anchor, Ship, CloudRain, CloudLightning, 
  Sun, Activity, Clock, Container, Gauge, Waves, Wind, AlertTriangle, X 
} from "lucide-react";
import { useNavigate } from "react-router-dom";

// --- 内部独立组件 ---
const DetailCard = ({ icon: Icon, label, value, sub, color = "text-[#00243D]" }) => (
  <div className="p-4 border border-gray-100 rounded-xl bg-white shadow-sm">
    <div className="text-[10px] text-gray-400 uppercase font-bold tracking-wider mb-2 flex items-center gap-1"><Icon size={12}/> {label}</div>
    <div className={`text-xl font-light ${color}`}>{value}</div>
    <div className="text-[10px] text-gray-400 mt-1">{sub}</div>
  </div>
);

const Modal = ({ isOpen, onClose, title, icon: Icon, children }) => {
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

// --- 数据源 ---
const newsCategories = ["全部", "地缘政治", "商业动态", "交通物流", "外交关系"];
const newsDB = [
  { id: 1, category: "地缘政治", level: "高危", date: "2026-02-03", title: "太平洋地区签署新贸易协定", content: "太平洋贸易路线的重大更新，涉及关税政策调整..." },
  { id: 2, category: "交通物流", level: "中等", date: "2026-02-02", title: "苏伊士运河维护计划更新", content: "由于下周计划进行的疏浚作业，预计通行将出现延误。" },
  { id: 3, category: "商业动态", level: "高危", date: "2026-02-01", title: "全球半导体短缺情况缓解", content: "电子产品供应链显示出复苏迹象，芯片交付周期缩短。" },
  { id: 4, category: "外交关系", level: "低危", date: "2026-01-30", title: "外交代表团访问以加强港口合作", content: "代表们讨论了简化海关程序和提高通关效率的方案。" },
  { id: 5, category: "商业动态", level: "中等", date: "2026-01-28", title: "油价波动影响航运成本", content: "燃油价格周环比上涨 5%，预计海运附加费将相应调整。" },
];
const portData = [
  { id: 1, name: "上海 (CNSHA)", status: "拥堵", wait: "3-5 天", vessels: 42, yard: "88%", crane: "28 mph", time: "2026-02-03 08:00" },
  { id: 2, name: "洛杉矶 (USLAX)", status: "中等", wait: "1-2 天", vessels: 18, yard: "65%", crane: "32 mph", time: "2026-02-03 07:30" },
  { id: 3, name: "鹿特丹 (NLRTM)", status: "畅通", wait: "< 12 小时", vessels: 8, yard: "42%", crane: "35 mph", time: "2026-02-03 06:15" },
  { id: 4, name: "新加坡 (SGSIN)", status: "中等", wait: "24-36 小时", vessels: 25, yard: "70%", crane: "30 mph", time: "2026-02-02 22:00" },
  { id: 5, name: "宁波 (CNNGB)", status: "拥堵", wait: "4 天", vessels: 38, yard: "92%", crane: "25 mph", time: "2026-02-02 18:45" },
];
const weatherData = [
  { id: 1, region: "北大西洋", condition: "风暴", temp: "4°C", impact: "高影响", wind: "55 kts", wave: "6.5m", routes: "A1, A4, Trans-Atlantic", time: "2026-02-03 09:00" },
  { id: 2, region: "南海", condition: "晴朗", temp: "22°C", impact: "低影响", wind: "12 kts", wave: "1.2m", routes: "Intra-Asia", time: "2026-02-03 08:30" },
  { id: 3, region: "墨西哥湾", condition: "大雾", temp: "18°C", impact: "中等影响", wind: "8 kts", wave: "0.8m", routes: "Gulf Services", time: "2026-02-03 07:00" },
  { id: 4, region: "北海", condition: "大风", temp: "6°C", impact: "中等影响", wind: "35 kts", wave: "3.5m", routes: "Feeder Service", time: "2026-02-02 23:00" },
];

const SectionOperational = () => {
  const navigate = useNavigate();
  const [selectedPort, setSelectedPort] = useState(null);
  const [selectedWeather, setSelectedWeather] = useState(null);
  const [newsSearch, setNewsSearch] = useState("");
  const [newsCategory, setNewsCategory] = useState("全部");
  const [portSearch, setPortSearch] = useState("");
  const [weatherSearch, setWeatherSearch] = useState("");

  const filteredNews = newsDB.filter((item) => {
    const matchesSearch = item.title.toLowerCase().includes(newsSearch.toLowerCase()) || item.content.toLowerCase().includes(newsSearch.toLowerCase());
    const matchesCategory = newsCategory === "全部" || item.category === newsCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <>
      {/* 1. 政策与新闻 */}
      <section className="bg-white rounded-xl border border-gray-100 overflow-hidden shadow-[0_2px_10px_rgba(0,0,0,0.02)] mb-8">
        <div className="p-6 border-b border-gray-50 flex flex-col md:flex-row justify-between items-center gap-4">
          <h2 className="text-lg font-light text-[#00243D] flex items-center gap-2"><FileText size={18} className="text-[#42B0D5]" /> 政策与新闻</h2>
          <div className="flex gap-3">
            <div className="relative group">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#42B0D5]" />
              <input type="text" placeholder="搜索新闻..." className="pl-9 pr-4 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:border-[#42B0D5] w-48" value={newsSearch} onChange={(e) => setNewsSearch(e.target.value)} />
            </div>
            <div className="flex gap-1 p-1 bg-gray-50 rounded-lg">
              {newsCategories.map((cat) => (
                <button key={cat} onClick={() => setNewsCategory(cat)} className={`px-3 py-1 text-xs rounded-md transition-all ${newsCategory === cat ? "bg-white text-[#00243D] shadow-sm font-medium" : "text-gray-500 hover:text-gray-700 hover:bg-gray-100"}`}>{cat}</button>
              ))}
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-gray-50">
          <div className="col-span-1 p-8 bg-gradient-to-br from-blue-50/30 to-white">
            <span className="bg-[#00243D] text-white px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider">头条</span>
            <h3 className="text-xl font-light text-[#00243D] my-3 leading-snug hover:text-[#42B0D5] cursor-pointer transition-colors" onClick={() => navigate(`/news/${filteredNews[0]?.id}`)}>{filteredNews[0]?.title || "未找到新闻"}</h3>
            <p className="text-sm text-gray-500 line-clamp-4 mb-6 font-light">{filteredNews[0]?.content}</p>
            {filteredNews[0] && <button onClick={() => navigate(`/news/${filteredNews[0]?.id}`)} className="text-xs font-bold text-[#42B0D5] hover:text-[#00243D] flex items-center gap-1 uppercase">阅读全文 <ArrowRight size={12} /></button>}
          </div>
          <div className="col-span-1 lg:col-span-2 max-h-[280px] overflow-y-auto custom-scrollbar p-2">
            {filteredNews.slice(1).map((item) => (
              <div key={item.id} onClick={() => navigate(`/news/${item.id}`)} className="p-4 hover:bg-gray-50 rounded-lg transition-all cursor-pointer group mx-2 my-1 flex justify-between">
                <div className="flex gap-3 items-center">
                  <span className={`w-1.5 h-1.5 rounded-full ${item.level === "高危" ? "bg-red-500" : item.level === "中等" ? "bg-orange-400" : "bg-green-400"}`}></span>
                  <span className="text-sm text-gray-700 group-hover:text-[#42B0D5] transition-colors">{item.title}</span>
                </div>
                <span className="text-[10px] text-gray-400">{item.date}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. 港口与天气列表 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <section className="bg-white rounded-xl border border-gray-100 shadow-sm flex flex-col h-full">
          <div className="p-5 border-b border-gray-50 flex justify-between items-center">
            <h3 className="font-light text-[#00243D] flex items-center gap-2"><Anchor size={18} className="text-[#42B0D5]" /> 港口拥堵情况</h3>
            <div className="relative w-40">
              <input type="text" placeholder="Search ports..." className="w-full pl-8 pr-3 py-1.5 text-xs border border-gray-200 rounded-md focus:outline-none focus:border-[#42B0D5]" value={portSearch} onChange={(e) => setPortSearch(e.target.value)} />
              <Search size={12} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
            </div>
          </div>
          <div className="flex-1 overflow-auto max-h-[240px]">
            <table className="w-full text-xs text-left">
              <thead className="bg-gray-50 text-gray-400 font-medium sticky top-0 z-10">
                <tr><th className="py-3 px-6">港口</th><th className="py-3 px-4">状态</th><th className="py-3 px-6 text-right">时间</th></tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {portData.filter((p) => p.name.toLowerCase().includes(portSearch.toLowerCase())).map((port) => (
                  <tr key={port.id} onClick={() => setSelectedPort(port)} className="hover:bg-blue-50/30 transition-colors cursor-pointer group">
                    <td className="py-3 px-6 font-medium text-[#00243D] flex items-center gap-2"><Ship size={12} className="text-gray-300 group-hover:text-[#42B0D5]" /> {port.name}</td>
                    <td className="py-3 px-4"><span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-medium ${port.status === "拥堵" ? "bg-red-50 text-red-600" : port.status === "中等" ? "bg-yellow-50 text-yellow-600" : "bg-green-50 text-green-600"}`}>{port.status}</span></td>
                    <td className="py-3 px-6 text-right text-gray-400 font-mono text-[10px]">{port.time.split(" ")[1]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
        
        <section className="bg-white rounded-xl border border-gray-100 shadow-sm flex flex-col h-full">
          <div className="p-5 border-b border-gray-50 flex justify-between items-center">
            <h3 className="font-light text-[#00243D] flex items-center gap-2"><CloudRain size={18} className="text-[#42B0D5]" /> 气象灾害预警</h3>
            <div className="relative w-40">
              <input type="text" placeholder="Search regions..." className="w-full pl-8 pr-3 py-1.5 text-xs border border-gray-200 rounded-md focus:outline-none focus:border-[#42B0D5]" value={weatherSearch} onChange={(e) => setWeatherSearch(e.target.value)} />
              <Search size={12} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
            </div>
          </div>
          <div className="flex-1 overflow-auto max-h-[240px] p-4 space-y-3">
            {weatherData.filter((w) => w.region.toLowerCase().includes(weatherSearch.toLowerCase())).map((weather) => (
              <div key={weather.id} onClick={() => setSelectedWeather(weather)} className="flex justify-between items-center p-3 rounded-lg border border-gray-100 hover:border-[#42B0D5]/30 hover:bg-blue-50/10 cursor-pointer transition-all">
                <div className="flex items-center gap-4">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${weather.condition === "风暴" ? "bg-red-50 text-red-500" : "bg-gray-50 text-gray-400"}`}>
                    {weather.condition === "风暴" ? <CloudLightning size={16} /> : <Sun size={16} />}
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#00243D]">{weather.region}</div>
                    <div className="text-[10px] text-gray-400 mt-0.5">{weather.condition} <span className="mx-1">·</span> {weather.temp}</div>
                  </div>
                </div>
                <div className={`text-[10px] px-2 py-1 rounded font-medium border ${weather.impact === "高影响" ? "bg-red-50 text-red-600 border-red-100" : "bg-gray-50 text-gray-500 border-gray-100"}`}>{weather.impact}</div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* 弹窗 */}
      <Modal isOpen={!!selectedPort} onClose={() => setSelectedPort(null)} title={`${selectedPort?.name} 运营现状`} icon={Anchor}>
        <div className="space-y-6">
          <div className="grid grid-cols-3 gap-4">
            <DetailCard icon={Clock} label="预计等待时间" value={selectedPort?.wait} sub="较上周 +12h" />
            <DetailCard icon={Container} label="堆场利用率" value={selectedPort?.yard} sub="临界值: 90%" color="text-orange-600" />
            <DetailCard icon={Gauge} label="吊机效率" value={selectedPort?.crane} sub="标称: 32 mph" />
          </div>
          <div className="bg-blue-50 p-5 rounded-xl space-y-3 border border-blue-100">
            <h4 className="text-xs font-bold text-[#00243D] uppercase flex items-center gap-2"><Activity size={14}/> 航运管理者简报</h4>
            <p className="text-sm text-gray-600 leading-relaxed font-light">当前 <strong>{selectedPort?.vessels}</strong> 艘船舶在泊或锚泊。由于堆场密度接近饱和，闸口流转速度已放缓。</p>
          </div>
        </div>
      </Modal>

      <Modal isOpen={!!selectedWeather} onClose={() => setSelectedWeather(null)} title={`${selectedWeather?.region} 气象风险`} icon={CloudLightning}>
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 border border-gray-100 rounded-xl bg-gray-50"><div className="text-xs text-gray-400 mb-2 flex items-center gap-1"><Waves size={14}/> 海况数据</div><div className="text-2xl font-light">{selectedWeather?.wave}</div><div className="text-sm text-red-500 mt-1 flex items-center gap-1"><AlertTriangle size={12}/> 超过运营安全阈值</div></div>
            <div className="p-4 border border-gray-100 rounded-xl bg-gray-50"><div className="text-xs text-gray-400 mb-2 flex items-center gap-1"><Wind size={14}/> 风力数据</div><div className="text-2xl font-light">{selectedWeather?.wind}</div></div>
          </div>
          <div className="space-y-4"><h4 className="text-xs font-bold text-[#00243D] uppercase">受影响航线</h4><div className="flex gap-2 flex-wrap">{selectedWeather?.routes?.split(',').map(r => <span key={r} className="px-3 py-1 bg-gray-100 text-gray-600 rounded-md text-xs">{r.trim()}</span>)}</div></div>
        </div>
      </Modal>
    </>
  );
};

export default SectionOperational;
