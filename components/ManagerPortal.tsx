import React, { useEffect, useState } from 'react';
import { storageService } from '../services/storageService';
import { ScreeningReport } from '../types';
import { Shield, Search, User, Calendar, FileText, ChevronRight, ArrowLeft } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

const ManagerPortal: React.FC = () => {
  const [reports, setReports] = useState<ScreeningReport[]>([]);
  const [selectedReport, setSelectedReport] = useState<ScreeningReport | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    // Load all reports on mount
    const allReports = storageService.getAllReports();
    setReports(allReports);
  }, []);

  const filteredReports = reports.filter(r => 
    r.userName.toLowerCase().includes(searchTerm.toLowerCase()) || 
    r.inputData.symptoms.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (selectedReport) {
    return (
      <div className="animate-in fade-in slide-in-from-right-4 duration-300">
        <button 
          onClick={() => setSelectedReport(null)}
          className="flex items-center text-slate-500 hover:text-indigo-600 mb-6 transition-colors"
        >
          <ArrowLeft size={20} className="mr-2" />
          返回用户列表
        </button>

        <div className="bg-white rounded-3xl shadow-lg border border-slate-200 overflow-hidden">
           <div className="bg-indigo-600 p-6 text-white flex justify-between items-center">
             <div className="flex items-center gap-4">
               <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center text-white font-bold text-xl">
                 {selectedReport.userName.charAt(0)}
               </div>
               <div>
                 <h2 className="text-2xl font-bold">{selectedReport.userName} 的筛查报告</h2>
                 <p className="opacity-80 text-sm flex items-center gap-2">
                   <Calendar size={14} />
                   {new Date(selectedReport.timestamp).toLocaleString()}
                 </p>
               </div>
             </div>
             <div className="text-right text-indigo-100 text-sm">
               <p>年龄: {selectedReport.inputData.age}</p>
               <p>性别: {selectedReport.inputData.gender}</p>
             </div>
           </div>

           <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-slate-100">
              {/* Patient Data Side */}
              <div className="p-6 space-y-6 bg-slate-50 lg:col-span-1">
                 <h3 className="font-bold text-slate-800 uppercase tracking-wide text-xs mb-4">用户填写数据</h3>
                 
                 <div className="space-y-1">
                   <p className="text-sm font-medium text-slate-500">主诉症状</p>
                   <p className="text-slate-800">{selectedReport.inputData.symptoms}</p>
                 </div>

                 <div className="space-y-1">
                   <p className="text-sm font-medium text-slate-500">家族病史</p>
                   <p className="text-slate-800">{selectedReport.inputData.history || '无'}</p>
                 </div>

                 <div className="space-y-1">
                   <p className="text-sm font-medium text-slate-500">生活习惯</p>
                   <p className="text-slate-800">{selectedReport.inputData.habits || '未说明'}</p>
                 </div>
              </div>

              {/* AI Analysis Side */}
              <div className="p-8 lg:col-span-2">
                 <h3 className="font-bold text-slate-800 uppercase tracking-wide text-xs mb-6 flex items-center gap-2">
                   <Shield size={16} className="text-indigo-600" />
                   AI 智能分析结果
                 </h3>
                 <div className="prose prose-slate max-w-none prose-headings:text-indigo-800 prose-a:text-indigo-600">
                   <ReactMarkdown>{selectedReport.aiResult}</ReactMarkdown>
                 </div>
              </div>
           </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
         <div>
           <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
             <Shield className="text-indigo-600" />
             健康管理师工作台
           </h2>
           <p className="text-slate-500 text-sm mt-1">查看并管理用户的健康筛查报告</p>
         </div>
         
         <div className="relative w-full md:w-64">
           <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
           <input 
             type="text" 
             placeholder="搜索用户或症状..." 
             value={searchTerm}
             onChange={(e) => setSearchTerm(e.target.value)}
             className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
           />
         </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
         <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100">
                  <th className="p-4 font-semibold text-slate-600 text-sm">用户</th>
                  <th className="p-4 font-semibold text-slate-600 text-sm">提交时间</th>
                  <th className="p-4 font-semibold text-slate-600 text-sm">主要症状摘要</th>
                  <th className="p-4 font-semibold text-slate-600 text-sm">操作</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredReports.length > 0 ? (
                  filteredReports.map((report) => (
                    <tr key={report.id} className="hover:bg-slate-50 transition-colors cursor-pointer" onClick={() => setSelectedReport(report)}>
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold text-xs">
                            {report.userName.charAt(0)}
                          </div>
                          <div>
                            <p className="font-medium text-slate-800">{report.userName}</p>
                            <p className="text-xs text-slate-400">{report.inputData.gender}, {report.inputData.age}岁</p>
                          </div>
                        </div>
                      </td>
                      <td className="p-4 text-slate-500 text-sm">
                        {new Date(report.timestamp).toLocaleDateString()}
                        <br/>
                        <span className="text-xs opacity-70">{new Date(report.timestamp).toLocaleTimeString()}</span>
                      </td>
                      <td className="p-4">
                        <p className="text-slate-600 text-sm line-clamp-2 max-w-xs">{report.inputData.symptoms}</p>
                      </td>
                      <td className="p-4">
                        <button className="text-indigo-600 hover:text-indigo-800 p-2 hover:bg-indigo-50 rounded-full transition-colors">
                          <ChevronRight size={20} />
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={4} className="p-8 text-center text-slate-400">
                      <div className="flex flex-col items-center justify-center gap-2">
                        <FileText size={32} className="opacity-20" />
                        <p>暂无相关报告</p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
         </div>
      </div>
    </div>
  );
};

export default ManagerPortal;