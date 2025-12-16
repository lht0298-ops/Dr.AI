import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  AreaChart, Area 
} from 'recharts';
import { Flame, Footprints, Droplets, Moon } from 'lucide-react';
import { HealthMetric } from '../types';

// Mock Data
const data: HealthMetric[] = [
  { date: '周一', steps: 6500, caloriesBurned: 2100, waterIntake: 1800, sleepHours: 6.5 },
  { date: '周二', steps: 8200, caloriesBurned: 2400, waterIntake: 2200, sleepHours: 7.2 },
  { date: '周三', steps: 10500, caloriesBurned: 2800, waterIntake: 2500, sleepHours: 8.0 },
  { date: '周四', steps: 7800, caloriesBurned: 2250, waterIntake: 2000, sleepHours: 6.8 },
  { date: '周五', steps: 11200, caloriesBurned: 2900, waterIntake: 2700, sleepHours: 7.5 },
  { date: '周六', steps: 13500, caloriesBurned: 3100, waterIntake: 3000, sleepHours: 9.0 },
  { date: '周日', steps: 5000, caloriesBurned: 1800, waterIntake: 1500, sleepHours: 8.5 },
];

const StatCard: React.FC<{ 
  title: string; 
  value: string; 
  sub: string; 
  icon: React.ReactNode; 
  color: string;
}> = ({ title, value, sub, icon, color }) => (
  <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-start justify-between hover:shadow-md transition-shadow">
    <div>
      <p className="text-sm font-medium text-slate-500 mb-1">{title}</p>
      <h3 className="text-3xl font-bold text-slate-800 mb-1">{value}</h3>
      <p className={`text-sm font-medium ${color}`}>{sub}</p>
    </div>
    <div className={`p-3 rounded-xl ${color.replace('text-', 'bg-').replace('600', '100')} ${color}`}>
      {icon}
    </div>
  </div>
);

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Top Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard 
          title="步数" 
          value="8,245" 
          sub="比上周 +12%" 
          icon={<Footprints size={24} />} 
          color="text-emerald-600" 
        />
        <StatCard 
          title="卡路里" 
          value="2,140" 
          sub="状态良好" 
          icon={<Flame size={24} />} 
          color="text-orange-600" 
        />
        <StatCard 
          title="饮水" 
          value="1.8 L" 
          sub="距目标 -200ml" 
          icon={<Droplets size={24} />} 
          color="text-blue-600" 
        />
        <StatCard 
          title="睡眠" 
          value="7h 20m" 
          sub="质量不错" 
          icon={<Moon size={24} />} 
          color="text-indigo-600" 
        />
      </div>

      {/* Main Charts Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Activity Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold text-slate-800 mb-6">活动趋势</h3>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorSteps" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fill: '#94a3b8'}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8'}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  cursor={{ stroke: '#cbd5e1' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="steps" 
                  stroke="#10b981" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorSteps)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Calories Bar Chart */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold text-slate-800 mb-6">卡路里消耗</h3>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fill: '#94a3b8'}} dy={10} />
                <Tooltip 
                  cursor={{fill: '#f8fafc'}}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="caloriesBurned" fill="#f97316" radius={[6, 6, 0, 0]} barSize={20} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Quick Actions / Tips */}
      <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl p-6 text-white shadow-lg">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="mb-4 md:mb-0">
            <h3 className="text-xl font-bold mb-2">Dr. Ai 每日洞察</h3>
            <p className="opacity-90 max-w-xl">
              本周您的睡眠质量有所提升！保持7小时以上的睡眠与您周二和周六较高的步数呈正相关。请继续保持！
            </p>
          </div>
          <button className="bg-white text-indigo-600 px-6 py-2 rounded-full font-semibold hover:bg-opacity-90 transition-all shadow-md">
            查看详细分析
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;