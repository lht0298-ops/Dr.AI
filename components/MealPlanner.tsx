import React, { useState } from 'react';
import { generateMealPlan } from '../services/geminiService';
import { DailyMealPlan } from '../types';
import { Loader2, ChefHat, Check, AlertCircle } from 'lucide-react';

const MealPlanner: React.FC = () => {
  const [preferences, setPreferences] = useState('');
  const [plan, setPlan] = useState<DailyMealPlan[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!preferences.trim()) return;
    
    setLoading(true);
    setError(null);
    setPlan(null);

    try {
      const result = await generateMealPlan(preferences);
      setPlan(result);
    } catch (err) {
      setError("生成膳食计划失败，请重试。");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-3xl p-8 text-white shadow-xl">
        <div className="max-w-3xl">
           <div className="flex items-center gap-3 mb-4">
             <div className="bg-white/20 p-2 rounded-lg backdrop-blur-sm">
                <ChefHat size={28} />
             </div>
             <h2 className="text-2xl font-bold">AI 膳食规划师</h2>
           </div>
           <p className="text-indigo-100 mb-6 text-lg">
             描述您的饮食目标、禁忌或喜爱的菜系，Gemini 将为您制定专属的每日膳食计划。
           </p>
           
           <div className="bg-white p-2 rounded-2xl shadow-inner flex flex-col md:flex-row gap-2">
             <input
               type="text"
               value={preferences}
               onChange={(e) => setPreferences(e.target.value)}
               placeholder="例如：高蛋白，不含乳制品，约2000卡路里，地中海风味..."
               className="flex-1 p-4 bg-transparent text-slate-800 placeholder:text-slate-400 focus:outline-none"
             />
             <button
               onClick={handleGenerate}
               disabled={loading || !preferences.trim()}
               className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-xl font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 min-w-[160px]"
             >
               {loading ? <Loader2 className="animate-spin" /> : '生成计划'}
             </button>
           </div>
        </div>
      </div>

      {error && (
        <div className="bg-red-50 text-red-600 p-4 rounded-xl flex items-center gap-2 border border-red-100">
          <AlertCircle size={20} />
          {error}
        </div>
      )}

      {plan && (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          {plan.map((dayPlan, index) => (
             <div key={index} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {dayPlan.meals.map((meal, mIndex) => (
                    <div key={mIndex} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-md transition-shadow group">
                       <div className="flex justify-between items-start mb-3">
                          <span className="text-xs font-bold uppercase tracking-wider text-indigo-500 bg-indigo-50 px-2 py-1 rounded-md">
                            {meal.meal}
                          </span>
                          <span className="text-sm font-semibold text-slate-600">{meal.calories} kcal</span>
                       </div>
                       <h3 className="text-lg font-bold text-slate-800 mb-2 group-hover:text-indigo-600 transition-colors">
                         {meal.description.split(/[,，]/)[0]} {/* Simple title extraction */}
                       </h3>
                       <p className="text-slate-500 text-sm mb-4 line-clamp-3">
                         {meal.description}
                       </p>
                       
                       <div className="flex items-center gap-4 pt-4 border-t border-slate-100 text-xs text-slate-400">
                          <div className="flex flex-col">
                             <span className="font-semibold text-slate-600">{meal.protein}</span>
                             <span>蛋白质</span>
                          </div>
                          <div className="w-px h-6 bg-slate-200"></div>
                          <div className="flex flex-col">
                             <span className="font-semibold text-slate-600">{meal.carbs}</span>
                             <span>碳水</span>
                          </div>
                          <div className="w-px h-6 bg-slate-200"></div>
                          <div className="flex flex-col">
                             <span className="font-semibold text-slate-600">{meal.fat}</span>
                             <span>脂肪</span>
                          </div>
                       </div>
                    </div>
                  ))}
                </div>
             </div>
          ))}
          
          <div className="mt-8 flex justify-center">
            <button className="flex items-center gap-2 text-indigo-600 font-medium hover:bg-indigo-50 px-6 py-2 rounded-full transition-colors">
               <Check size={20} />
               <span>保存到日历</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default MealPlanner;