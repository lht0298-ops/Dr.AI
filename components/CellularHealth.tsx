import React, { useState } from 'react';
import { analyzeCellularHealth } from '../services/geminiService';
import { CellularData, LifestyleData, CellularAnalysisResult } from '../types';
import { Dna, Zap, ShieldAlert, Timer, ArrowRight, Loader2, Microscope, Activity, Leaf, Moon, Coffee, HelpCircle, Info } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Legend } from 'recharts';

// Simple Tooltip Component
const Tooltip: React.FC<{ content: React.ReactNode; children: React.ReactNode }> = ({ content, children }) => {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div 
      className="relative inline-block"
      onMouseEnter={() => setIsVisible(true)}
      onMouseLeave={() => setIsVisible(false)}
    >
      <div 
        className="cursor-help text-slate-400 hover:text-indigo-600 transition-colors"
        onClick={() => setIsVisible(!isVisible)} // Support click on mobile
      >
        {children}
      </div>
      {isVisible && (
        <div className="absolute z-50 w-64 p-3 mt-2 text-xs text-white bg-slate-800 rounded-lg shadow-xl -left-28 bottom-full mb-2 pointer-events-none">
          {content}
          <div className="absolute left-1/2 bottom-0 transform -translate-x-1/2 translate-y-1/2 rotate-45 w-2 h-2 bg-slate-800"></div>
        </div>
      )}
    </div>
  );
};

const CellularHealth: React.FC = () => {
  const [mode, setMode] = useState<'lifestyle' | 'lab'>('lifestyle');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<CellularAnalysisResult | null>(null);
  
  // Lab Data State
  const [labData, setLabData] = useState<CellularData>({
    age: '',
    nadLevel: '',
    telomereLength: '',
    crp: '',
    oxidativeStress: ''
  });

  // Lifestyle Data State
  const [lifeData, setLifeData] = useState<LifestyleData>({
    age: '',
    sleep: '一般',
    diet: '一般',
    exercise: '偶尔',
    stress: '中等',
    energy: '一般'
  });

  const handleLabChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setLabData({ ...labData, [e.target.name]: e.target.value });
  };

  const handleLifeChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setLifeData({ ...lifeData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    const age = mode === 'lab' ? labData.age : lifeData.age;
    if (!age) return;

    setLoading(true);
    setResult(null);
    
    try {
      const dataPayload = mode === 'lab' ? labData : lifeData;
      const response = await analyzeCellularHealth(dataPayload, mode);
      setResult(response);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  // Construct chart data dynamically from result
  const chartData = result ? [
    { subject: 'NAD+/线粒体', A: result.scores.nad, B: 100, fullMark: 100 },
    { subject: '端粒长度', A: result.scores.telomere, B: 100, fullMark: 100 },
    { subject: '抗炎能力', A: result.scores.inflammation, B: 100, fullMark: 100 },
    { subject: '抗氧化力', A: result.scores.oxidative, B: 100, fullMark: 100 },
    { subject: '综合活力', A: result.scores.mitochondria, B: 100, fullMark: 100 },
  ] : [];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-purple-800 to-indigo-900 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 opacity-10">
           <Dna size={300} />
        </div>
        <div className="relative z-10 max-w-2xl">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-white/20 p-2 rounded-xl backdrop-blur-md">
              <Dna size={32} />
            </div>
            <h2 className="text-3xl font-bold">细胞健康管理系统</h2>
          </div>
          <p className="text-purple-100 text-lg leading-relaxed">
            深入微观世界，科学评估您的生物学年龄。
            {mode === 'lifestyle' 
              ? "通过简单的生活方式问卷，AI 即可为您推算潜在的细胞衰老状况。"
              : "输入专业临床生物标记物数据，获得精准的深度分析。"
            }
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Input Form Column */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
             
             {/* Mode Toggles */}
             <div className="flex p-1 bg-slate-100 rounded-xl mb-6">
                <button 
                  onClick={() => setMode('lifestyle')}
                  className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${mode === 'lifestyle' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                >
                  生活方式评估
                </button>
                <button 
                  onClick={() => setMode('lab')}
                  className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${mode === 'lab' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                >
                  专业临床数据
                </button>
             </div>

             <h3 className="font-bold text-slate-800 flex items-center gap-2 mb-6">
               {mode === 'lifestyle' ? <Activity className="text-emerald-600" size={20} /> : <Microscope className="text-purple-600" size={20} />}
               {mode === 'lifestyle' ? '填写评估问卷' : '录入化验指标'}
             </h3>
             
             {/* LIFESTYLE FORM */}
             {mode === 'lifestyle' && (
               <div className="space-y-4">
                 <div>
                   <label className="text-sm font-medium text-slate-600 block mb-1">您的实际年龄</label>
                   <input 
                     type="number" 
                     name="age" 
                     value={lifeData.age} 
                     onChange={handleLifeChange} 
                     placeholder="例如: 35"
                     className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
                   />
                 </div>
                 
                 <div>
                    <label className="text-sm font-medium text-slate-600 block mb-1">睡眠质量</label>
                    <div className="relative">
                      <Moon className="absolute left-3 top-3.5 text-slate-400" size={16} />
                      <select name="sleep" value={lifeData.sleep} onChange={handleLifeChange} className="w-full pl-10 p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none appearance-none">
                        <option value="差 (经常失眠/<6小时)">差 (经常失眠/&lt;6小时)</option>
                        <option value="一般 (6-7小时/偶有不佳)">一般 (6-7小时/偶有不佳)</option>
                        <option value="好 (7-8小时/规律)">好 (7-8小时/规律)</option>
                        <option value="极佳 (深睡充足/醒后精神)">极佳 (深睡充足/醒后精神)</option>
                      </select>
                    </div>
                 </div>

                 <div>
                    <label className="text-sm font-medium text-slate-600 block mb-1">饮食习惯</label>
                    <div className="relative">
                      <Leaf className="absolute left-3 top-3.5 text-slate-400" size={16} />
                      <select name="diet" value={lifeData.diet} onChange={handleLifeChange} className="w-full pl-10 p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none appearance-none">
                        <option value="高糖/高加工食品">高糖/高加工食品为主</option>
                        <option value="一般">一般 (荤素搭配/偶尔外卖)</option>
                        <option value="均衡">均衡 (规律三餐/适量蔬果)</option>
                        <option value="优质抗炎">优质抗炎 (全谷物/大量蔬果/低糖)</option>
                      </select>
                    </div>
                 </div>

                 <div>
                    <label className="text-sm font-medium text-slate-600 block mb-1">运动频率</label>
                    <div className="relative">
                      <Activity className="absolute left-3 top-3.5 text-slate-400" size={16} />
                      <select name="exercise" value={lifeData.exercise} onChange={handleLifeChange} className="w-full pl-10 p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none appearance-none">
                        <option value="久坐不动">久坐不动</option>
                        <option value="偶尔 (1-2次/周)">偶尔 (1-2次/周)</option>
                        <option value="规律 (3-5次/周)">规律 (3-5次/周)</option>
                        <option value="活跃 (几乎每天)">活跃 (几乎每天)</option>
                      </select>
                    </div>
                 </div>

                 <div>
                    <label className="text-sm font-medium text-slate-600 block mb-1">压力 & 精力</label>
                    <div className="grid grid-cols-2 gap-2">
                      <select name="stress" value={lifeData.stress} onChange={handleLifeChange} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none text-sm">
                        <option value="压力大">压力大</option>
                        <option value="中等">压力中等</option>
                        <option value="低/轻松">压力低</option>
                      </select>
                      <select name="energy" value={lifeData.energy} onChange={handleLifeChange} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none text-sm">
                        <option value="容易疲劳">容易疲劳</option>
                        <option value="一般">精力一般</option>
                        <option value="充沛">精力充沛</option>
                      </select>
                    </div>
                 </div>
               </div>
             )}

             {/* LAB FORM */}
             {mode === 'lab' && (
               <div className="space-y-4">
                 <div className="p-3 bg-blue-50 text-blue-800 text-xs rounded-lg mb-4 flex gap-2">
                   <Info size={16} className="flex-shrink-0 mt-0.5" />
                   <span>此模式需要特定的功能医学检测数据。悬停在图标上查看如何获取这些数据。</span>
                 </div>

                 <div>
                   <label className="text-sm font-medium text-slate-600 block mb-1">实际年龄</label>
                   <input type="number" name="age" value={labData.age} onChange={handleLabChange} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none" placeholder="42" />
                 </div>

                 <div>
                   <div className="flex items-center gap-2 mb-1">
                      <label className="text-sm font-medium text-slate-600">NAD+ 水平 (µM)</label>
                      <Tooltip content="检测方式：需通过功能医学实验室（如Jinfiniti, DoNotAge）购买指尖采血盒进行检测。普通医院血常规无法检测细胞内 NAD+。">
                         <HelpCircle size={14} />
                      </Tooltip>
                   </div>
                   <input type="text" name="nadLevel" value={labData.nadLevel} onChange={handleLabChange} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none" placeholder="25.5" />
                 </div>

                 <div>
                   <div className="flex items-center gap-2 mb-1">
                      <label className="text-sm font-medium text-slate-600">端粒长度 (T/S Ratio)</label>
                      <Tooltip content="检测方式：使用 qPCR 或 Fish 技术检测白细胞端粒长度。可通过专业基因检测机构（如Telomere Diagnostics）获取。">
                         <HelpCircle size={14} />
                      </Tooltip>
                   </div>
                   <input type="text" name="telomereLength" value={labData.telomereLength} onChange={handleLabChange} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none" placeholder="1.1" />
                 </div>

                 <div>
                    <div className="flex items-center gap-2 mb-1">
                      <label className="text-sm font-medium text-slate-600">C-反应蛋白 (hs-CRP)</label>
                      <Tooltip content="检测方式：常规医院抽血检测。请要求检测『超敏C-反应蛋白 (hs-CRP)』，它比普通CRP更能反映低度慢性炎症。">
                         <HelpCircle size={14} />
                      </Tooltip>
                   </div>
                   <input type="text" name="crp" value={labData.crp} onChange={handleLabChange} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none" placeholder="0.8" />
                 </div>
                 
                 <div>
                   <div className="flex items-center gap-2 mb-1">
                      <label className="text-sm font-medium text-slate-600">氧化应激水平</label>
                      <Tooltip content="检测方式：通常检测尿液中的 8-OHdG 指标，反映 DNA 的氧化损伤程度。可在抗衰老诊所检测。">
                         <HelpCircle size={14} />
                      </Tooltip>
                   </div>
                   <select name="oxidativeStress" value={labData.oxidativeStress} onChange={handleLabChange} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none">
                      <option value="">请选择...</option>
                      <option value="Low">Low (低) - 理想</option>
                      <option value="Moderate">Moderate (中) - 正常</option>
                      <option value="High">High (高) - 需干预</option>
                   </select>
                 </div>
               </div>
             )}

             <button
                onClick={handleSubmit}
                disabled={loading || (mode === 'lab' ? !labData.age : !lifeData.age)}
                className={`w-full mt-6 py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 transition-all shadow-lg ${
                  loading || (mode === 'lab' ? !labData.age : !lifeData.age)
                    ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                    : mode === 'lifestyle' 
                      ? 'bg-emerald-600 text-white hover:bg-emerald-700 hover:shadow-xl'
                      : 'bg-indigo-600 text-white hover:bg-indigo-700 hover:shadow-xl'
                }`}
              >
                {loading ? <Loader2 className="animate-spin" /> : '开始智能分析'}
                {!loading && <ArrowRight size={20} />}
              </button>
          </div>
        </div>

        {/* Results Area */}
        <div className="lg:col-span-2 space-y-6">
           {result ? (
             <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden animate-in slide-in-from-bottom-4 duration-500">
                <div className={`p-6 border-b border-slate-100 flex justify-between items-center ${mode === 'lifestyle' ? 'bg-emerald-50' : 'bg-indigo-50'}`}>
                   <div className={`flex items-center gap-2 font-bold ${mode === 'lifestyle' ? 'text-emerald-800' : 'text-indigo-800'}`}>
                     <Dna size={20} />
                     <span>{mode === 'lifestyle' ? '生活方式推算报告' : '临床数据分析报告'}</span>
                   </div>
                   <div className="text-sm text-slate-500">Dr. Ai 分析于 {new Date().toLocaleTimeString()}</div>
                </div>
                
                <div className="p-8">
                   <div className="flex flex-col md:flex-row gap-8 mb-8 items-center justify-center">
                      {/* Radar Chart Visualization */}
                      <div className="w-full md:w-1/2 h-64 relative">
                        <ResponsiveContainer width="100%" height="100%">
                          <RadarChart cx="50%" cy="50%" outerRadius="80%" data={chartData}>
                            <PolarGrid />
                            <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748b', fontSize: 12 }} />
                            <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                            <Radar
                              name="您的得分"
                              dataKey="A"
                              stroke={mode === 'lifestyle' ? '#10b981' : '#4f46e5'}
                              fill={mode === 'lifestyle' ? '#10b981' : '#4f46e5'}
                              fillOpacity={0.4}
                            />
                            <Radar
                              name="理想状态"
                              dataKey="B"
                              stroke="#94a3b8"
                              fill="#94a3b8"
                              fillOpacity={0.1}
                            />
                            <Legend />
                          </RadarChart>
                        </ResponsiveContainer>
                      </div>
                      
                      {/* Biological Age Estimate */}
                      <div className={`rounded-2xl p-6 text-center w-full md:w-1/2 ${mode === 'lifestyle' ? 'bg-emerald-50' : 'bg-indigo-50'}`}>
                         <p className={`font-medium mb-2 ${mode === 'lifestyle' ? 'text-emerald-600' : 'text-indigo-600'}`}>
                           估算生物学年龄
                         </p>
                         <div className={`text-5xl font-bold mb-2 ${mode === 'lifestyle' ? 'text-emerald-900' : 'text-indigo-900'}`}>
                           {result.biologicalAge} <span className={`text-lg font-normal ${mode === 'lifestyle' ? 'text-emerald-400' : 'text-indigo-400'}`}>岁</span>
                         </div>
                         
                         {result.biologicalAge < parseInt(mode === 'lab' ? labData.age : lifeData.age) ? (
                            <div className="inline-block bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-xs font-bold">
                               比实际年龄年轻 {parseInt(mode === 'lab' ? labData.age : lifeData.age) - result.biologicalAge} 岁
                            </div>
                         ) : (
                            <div className="inline-block bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-xs font-bold">
                               需注意衰老风险
                            </div>
                         )}
                      </div>
                   </div>

                   <div className={`prose prose-slate max-w-none ${mode === 'lifestyle' ? 'prose-headings:text-emerald-800 prose-a:text-emerald-600' : 'prose-headings:text-indigo-800 prose-a:text-indigo-600'}`}>
                      <ReactMarkdown>{result.report}</ReactMarkdown>
                   </div>
                </div>
             </div>
           ) : (
             <div className="h-full flex flex-col items-center justify-center bg-slate-50 rounded-2xl border border-dashed border-slate-300 p-12 text-slate-400">
                {mode === 'lifestyle' ? <Coffee size={64} className="mb-4 opacity-20" /> : <Microscope size={64} className="mb-4 opacity-20" />}
                <p className="text-lg font-medium">等待数据输入</p>
                <p className="text-sm mt-2 max-w-md text-center">
                  {mode === 'lifestyle' 
                    ? "请如实填写左侧的生活方式问卷，AI 将为您推算细胞健康得分。" 
                    : "请在左侧录入您的临床生物标记物数据进行深度分析。"}
                </p>
             </div>
           )}
        </div>
      </div>
    </div>
  );
};

export default CellularHealth;