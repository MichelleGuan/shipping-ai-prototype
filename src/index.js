import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Dashboard from './Dashboard'; // 👈 假设你把之前的长代码保存为了 Dashboard.jsx
import AISearch from './AISearch';   // 👈 刚刚创建的新文件
import reportWebVitals from './reportWebVitals';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <Router>
      <Routes>
        {/* 根路径显示 Dashboard */}
        <Route path="/" element={<Dashboard />} />
        {/* /ai-search 路径显示 AI 搜索页 */}
        <Route path="/ai-search" element={<AISearch />} />
      </Routes>
    </Router>

  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
