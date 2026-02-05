import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Dashboard from './Dashboard'; // 👈 假设你把之前的长代码保存为了 Dashboard.jsx
import AISearch from './AISearch';   // 👈 刚刚创建的新文件
import reportWebVitals from './reportWebVitals';
import CustomerAnalysis from './CustomerAnalytic';
import IndustryResearch from './IndustryResearch';
import CompetitiveLandscape from "./CompetitiveLandscape"
import KnowledgeBase from './KnowledgeBase';
import News from "./News"

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <Router>
      <Routes>
        {/* 根路径显示 Dashboard */}
        <Route path="/" element={<Dashboard />} />
        {/* /ai-search 路径显示 AI 搜索页 */}
        <Route path="/ai-search" element={<AISearch />} />
        <Route path="/customer-analysis" element={<CustomerAnalysis />} />
        <Route path="/industry-research" element={<IndustryResearch />} />
        <Route path="/competitive-landscape" element={<CompetitiveLandscape />} />
        <Route path="/knowledge-base" element={<KnowledgeBase />} />
        <Route path="/news" element={<News />} />
      </Routes>
    </Router>

  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
