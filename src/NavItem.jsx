import React from 'react';

// NavItem 组件
const NavItem = ({ icon, text, active = false, onClick }) => (
  <div
    onClick={onClick}
    className={`
      flex items-center gap-3 px-4 py-2.5 rounded-lg cursor-pointer transition-all duration-200 group select-none
      ${active 
        ? "bg-gray-100 text-[#00243D] font-medium shadow-sm" 
        : "text-gray-500 hover:bg-gray-50 hover:text-[#00243D]"}
    `}
  >
    {/* 图标容器：处理颜色过渡 */}
    <div 
      className={`
        transition-colors duration-200 flex items-center justify-center
        ${active ? "text-[#42B0D5]" : "text-gray-400 group-hover:text-[#42B0D5]"}
      `}
    >
      {icon}
    </div>
    
    {/* 文本：增加字间距以提升易读性 */}
    <span className="text-sm tracking-wide">{text}</span>
  </div>
);

export default NavItem;
