import React from 'react';
import { User, Bell, Lock, HelpCircle } from 'lucide-react';

const Settings: React.FC = () => {
  return (
    <div className="max-w-2xl mx-auto space-y-6">
       <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="p-6 border-b border-slate-100">
             <h2 className="text-lg font-bold text-slate-800">账户设置</h2>
          </div>
          <div className="p-6 space-y-6">
             <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                   <div className="bg-slate-100 p-3 rounded-full text-slate-500">
                      <User size={24} />
                   </div>
                   <div>
                      <p className="font-medium text-slate-800">个人信息</p>
                      <p className="text-sm text-slate-500">更新您的姓名、年龄和体重</p>
                   </div>
                </div>
                <button className="text-indigo-600 text-sm font-medium hover:underline">编辑</button>
             </div>
             
             <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                   <div className="bg-slate-100 p-3 rounded-full text-slate-500">
                      <Bell size={24} />
                   </div>
                   <div>
                      <p className="font-medium text-slate-800">消息通知</p>
                      <p className="text-sm text-slate-500">管理每日提醒和警报</p>
                   </div>
                </div>
                <div className="relative inline-block w-10 mr-2 align-middle select-none transition duration-200 ease-in">
                    <input type="checkbox" name="toggle" id="toggle" className="toggle-checkbox absolute block w-5 h-5 rounded-full bg-white border-4 appearance-none cursor-pointer border-slate-300"/>
                    <label htmlFor="toggle" className="toggle-label block overflow-hidden h-5 rounded-full bg-slate-300 cursor-pointer"></label>
                </div>
             </div>
          </div>
       </div>

       <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="p-6 border-b border-slate-100">
             <h2 className="text-lg font-bold text-slate-800">隐私与支持</h2>
          </div>
          <div className="divide-y divide-slate-100">
             <button className="w-full flex items-center justify-between p-6 hover:bg-slate-50 transition-colors text-left">
                 <div className="flex items-center gap-3 text-slate-600">
                    <Lock size={20} />
                    <span>数据与隐私</span>
                 </div>
                 <span className="text-slate-400 text-sm">有效期至 2025年12月</span>
             </button>
             <button className="w-full flex items-center justify-between p-6 hover:bg-slate-50 transition-colors text-left">
                 <div className="flex items-center gap-3 text-slate-600">
                    <HelpCircle size={20} />
                    <span>帮助与支持</span>
                 </div>
             </button>
          </div>
       </div>
    </div>
  );
};

export default Settings;