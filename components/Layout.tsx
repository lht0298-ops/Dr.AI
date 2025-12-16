import React, { ReactNode } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { LayoutDashboard, MessageSquare, Utensils, Settings, Activity, Stethoscope, LogOut, User as UserIcon, Shield, Dna, Info } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

interface LayoutProps {
  children: ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const location = useLocation();
  const { user, logout } = useAuth();

  const navItems = [
    { path: '/', label: '健康看板', icon: <LayoutDashboard size={20} /> },
    { path: '/cellular-health', label: '细胞健康', icon: <Dna size={20} /> },
    { path: '/screening', label: '疾病筛查', icon: <Activity size={20} /> },
    { path: '/chat', label: 'AI 医生顾问', icon: <MessageSquare size={20} /> },
    { path: '/meal-planner', label: '膳食计划', icon: <Utensils size={20} /> },
    { path: '/about', label: '关于我们', icon: <Info size={20} /> },
    { path: '/settings', label: '设置', icon: <Settings size={20} /> },
  ];

  // Add Manager Link if role is manager
  if (user?.role === 'manager') {
    navItems.push({ 
      path: '/manager-portal', 
      label: '管理师后台', 
      icon: <Shield size={20} /> 
    });
  }

  const getTitle = () => {
    const item = navItems.find(i => i.path === location.pathname);
    return item ? item.label : 'Dr. Ai 爱医生';
  };

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      {/* Sidebar - Desktop */}
      <aside className="hidden md:flex flex-col w-64 bg-white border-r border-slate-200 shadow-sm z-10">
        <div className="p-6 flex items-center space-x-2 border-b border-slate-100">
          <div className="bg-emerald-500 p-2 rounded-lg text-white">
            <Stethoscope size={24} />
          </div>
          <span className="text-xl font-bold text-slate-800 tracking-tight">Dr. Ai 爱医生</span>
        </div>
        
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => `
                flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200
                ${isActive 
                  ? 'bg-emerald-50 text-emerald-600 font-medium shadow-sm' 
                  : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'}
              `}
            >
              {item.icon}
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-100 space-y-4">
          <div className="bg-slate-50 rounded-xl p-4">
            <p className="text-xs text-slate-500 font-medium uppercase tracking-wider mb-2">今日目标</p>
            <div className="flex justify-between items-end mb-1">
              <span className="text-sm font-semibold text-slate-700">步数</span>
              <span className="text-xs text-emerald-600 font-bold">75%</span>
            </div>
            <div className="w-full bg-slate-200 rounded-full h-2">
              <div className="bg-emerald-500 h-2 rounded-full" style={{ width: '75%' }}></div>
            </div>
          </div>

          <div className="flex items-center justify-between pt-2">
            <div className="flex items-center gap-2 overflow-hidden">
               <div className={`w-8 h-8 rounded-full flex items-center justify-center ${user?.role === 'manager' ? 'bg-indigo-100 text-indigo-600' : 'bg-emerald-100 text-emerald-600'}`}>
                  {user?.role === 'manager' ? <Shield size={16} /> : <UserIcon size={16} />}
               </div>
               <div className="flex flex-col truncate">
                  <span className="text-sm font-bold text-slate-700 truncate">{user?.name || '访客'}</span>
                  <span className="text-xs text-slate-400 truncate capitalize">{user?.role === 'manager' ? '健康管理师' : '个人用户'}</span>
               </div>
            </div>
            <button 
              onClick={logout} 
              className="text-slate-400 hover:text-red-500 transition-colors p-1" 
              title="退出登录"
            >
              <LogOut size={18} />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-full overflow-hidden relative">
        {/* Mobile Header */}
        <header className="md:hidden bg-white border-b border-slate-200 p-4 flex items-center justify-between z-20">
           <div className="flex items-center space-x-2">
            <div className="bg-emerald-500 p-1.5 rounded-lg text-white">
              <Stethoscope size={20} />
            </div>
            <span className="font-bold text-slate-800">Dr. Ai 爱医生</span>
          </div>
          <button onClick={logout} className="text-slate-500">
             <LogOut size={20} />
          </button>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8 scroll-smooth">
          <div className="max-w-6xl mx-auto w-full">
            <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-6 hidden md:block">
              {getTitle()}
            </h1>
            {children}
          </div>
        </div>

        {/* Mobile Navigation */}
        <nav className="md:hidden bg-white border-t border-slate-200 flex justify-around p-2 pb-safe z-20 overflow-x-auto">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => `
                flex flex-col items-center p-2 rounded-lg text-xs min-w-[64px]
                ${isActive ? 'text-emerald-600' : 'text-slate-400'}
              `}
            >
              {item.icon}
              <span className="mt-1 whitespace-nowrap">{item.label}</span>
            </NavLink>
          ))}
        </nav>
      </main>
    </div>
  );
};

export default Layout;