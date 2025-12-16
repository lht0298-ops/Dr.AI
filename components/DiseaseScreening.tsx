import React, { useState } from 'react';
import { analyzeHealthScreening } from '../services/geminiService';
import { storageService } from '../services/storageService';
import { useAuth } from '../contexts/AuthContext';
import { ScreeningData } from '../types';
import { AlertTriangle, Activity, Loader2, ClipboardCheck, ArrowRight } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

const DiseaseScreening: React.FC = () => {
  const { user } = useAuth();
  const [step, setStep] = useState<1 | 2>(1);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [formData, setFormData] = useState<ScreeningData>({
    age: '',
    gender: '男',
    history: '',
    habits: '',
    symptoms: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    if (!formData.age || !formData.symptoms) return;
    setLoading(true);
    setResult(null);
    try {
      const response = await analyzeHealthScreening(formData);
      setResult(response);
      
      // Save report to Mock Database
      if (user) {
        storageService.saveReport({
          id: Date.now().toString(),
          userId: user.id,
          userName: user.name,
          timestamp: Date.now(),
          inputData: formData,
          aiResult: response
        });
      }

      setStep(2);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setStep(1);
    setResult(null);
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Disclaimer Card */}
      <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-8 rounded-r-lg">
        <div className="flex items-start">
          <AlertTriangle className="text-red-500 mr-3 mt-0.5 flex-shrink-0" size={20} />
          <div>
            <h3 className="text-red-800 font-bold text-sm uppercase tracking-wide">重要免责声明</h3>
            <p className="text-red-700 text-sm mt-1">
              本工具使用人工智能进行初步健康分析，结果仅供参考。AI 不是医生，无法提供正式的医疗诊断。如果您感到严重不适或有紧急情况，请立即拨打急救电话或前往医院就诊。
            </p>
          </div>
        </div>
      </div>

      {step === 1 && (
        <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="bg-gradient-to-r from-teal-500 to-emerald-600 p-8 text-white">
            <div className="flex items-center gap-3 mb-2">
              <Activity size={32} className="text-white" />
              <h2 className="text-2xl font-bold">AI 重大疾病智能筛查</h2>
            </div>
            <p className="opacity-90">
              请尽可能详细地填写以下信息，AI 将综合分析您的症状、家族史及生活习惯，为您提供风险评估与预防建议。
            </p>
          </div>

          <div className="p-8 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">年龄</label>
                <input
                  type="number"
                  name="age"
                  value={formData.age}
                  onChange={handleInputChange}
                  placeholder="例如: 45"
                  className="w-full p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">性别</label>
                <select
                  name="gender"
                  value={formData.gender}
                  onChange={handleInputChange}
                  className="w-full p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all bg-white"
                >
                  <option value="男">男</option>
                  <option value="女">女</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">当前症状 / 主要诉求</label>
              <textarea
                name="symptoms"
                value={formData.symptoms}
                onChange={handleInputChange}
                rows={3}
                placeholder="例如：最近经常感到胸闷气短，尤其是爬楼梯的时候；偶尔有心悸的感觉..."
                className="w-full p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all resize-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">家族病史</label>
              <input
                type="text"
                name="history"
                value={formData.history}
                onChange={handleInputChange}
                placeholder="例如：父亲有高血压，母亲有糖尿病..."
                className="w-full p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">生活习惯（吸烟、饮酒、运动等）</label>
              <input
                type="text"
                name="habits"
                value={formData.habits}
                onChange={handleInputChange}
                placeholder="例如：吸烟20年，偶尔饮酒，基本不运动..."
                className="w-full p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all"
              />
            </div>

            <div className="pt-4">
              <button
                onClick={handleSubmit}
                disabled={loading || !formData.age || !formData.symptoms}
                className={`w-full py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 transition-all ${
                  loading || !formData.age || !formData.symptoms
                    ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                    : 'bg-emerald-600 text-white hover:bg-emerald-700 shadow-lg hover:shadow-xl'
                }`}
              >
                {loading ? (
                  <>
                    <Loader2 className="animate-spin" />
                    <span>AI 正在深入分析...</span>
                  </>
                ) : (
                  <>
                    <span>开始智能筛查</span>
                    <ArrowRight size={20} />
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {step === 2 && result && (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-6">
          <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50">
               <div className="flex items-center gap-3">
                 <div className="bg-emerald-100 p-2 rounded-lg text-emerald-600">
                   <ClipboardCheck size={24} />
                 </div>
                 <h2 className="text-xl font-bold text-slate-800">筛查报告</h2>
               </div>
               <button 
                 onClick={resetForm}
                 className="text-sm text-slate-500 hover:text-emerald-600 font-medium"
               >
                 重新筛查
               </button>
            </div>
            <div className="p-8 prose prose-slate max-w-none prose-headings:text-emerald-800 prose-a:text-emerald-600">
              <ReactMarkdown>{result}</ReactMarkdown>
            </div>
            <div className="p-6 bg-slate-50 border-t border-slate-100 text-center">
               <p className="text-slate-500 text-sm">此报告由 Dr. Ai 生成于 {new Date().toLocaleDateString()}，已保存至您的健康档案。</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DiseaseScreening;