import React from 'react';
import { Stethoscope, Brain, ShieldCheck, Heart, Users, Sparkles } from 'lucide-react';

const FeatureCard: React.FC<{ icon: React.ReactNode; title: string; desc: string; color: string }> = ({ icon, title, desc, color }) => (
  <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-start hover:shadow-md transition-shadow">
    <div className={`p-3 rounded-xl mb-4 ${color.replace('text-', 'bg-').replace('600', '100')} ${color}`}>
      {icon}
    </div>
    <h3 className="text-lg font-bold text-slate-800 mb-2">{title}</h3>
    <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
  </div>
);

const AboutUs: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Hero Section */}
      <div className="relative overflow-hidden rounded-3xl bg-slate-900 text-white p-8 md:p-12">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 opacity-20">
           <div className="w-96 h-96 bg-emerald-500 rounded-full blur-3xl"></div>
        </div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 opacity-20">
           <div className="w-80 h-80 bg-indigo-500 rounded-full blur-3xl"></div>
        </div>
        
        <div className="relative z-10 max-w-3xl">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-emerald-500 p-2 rounded-xl">
               <Stethoscope size={32} />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight">关于 Dr. Ai 爱医生</h1>
          </div>
          <p className="text-xl text-slate-300 leading-relaxed mb-8">
            我们的使命是利用先进的 AI 技术，让专业的健康管理变得触手可及、个性化且富有温度。
          </p>
          <div className="flex flex-wrap gap-4">
             <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full backdrop-blur-sm">
                <Brain size={18} className="text-emerald-400" />
                <span className="text-sm font-medium">Gemini AI 驱动</span>
             </div>
             <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full backdrop-blur-sm">
                <ShieldCheck size={18} className="text-indigo-400" />
                <span className="text-sm font-medium">数据安全隐私</span>
             </div>
          </div>
        </div>
      </div>

      {/* Core Values / Features */}
      <div>
        <h2 className="text-2xl font-bold text-slate-800 mb-6">核心功能与价值</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <FeatureCard 
             icon={<Brain size={24} />}
             color="text-indigo-600"
             title="智能健康顾问"
             desc="基于 Google Gemini 大模型，提供7x24小时的健康咨询、症状分析与个性化建议，就像拥有一位随身医生。"
          />
          <FeatureCard 
             icon={<Sparkles size={24} />}
             color="text-purple-600"
             title="细胞健康管理"
             desc="深入微观层面，通过分析生物标记物或生活方式，科学估算生物学年龄，制定抗衰老干预方案。"
          />
           <FeatureCard 
             icon={<Heart size={24} />}
             color="text-rose-600"
             title="疾病早筛与预防"
             desc="综合分析家族史、生活习惯与症状，识别潜在的重大疾病风险，提早干预，防患于未然。"
          />
          <FeatureCard 
             icon={<Users size={24} />}
             color="text-blue-600"
             title="个性化膳食"
             desc="告别枯燥的卡路里计算。根据您的口味偏好和营养目标，AI 自动生成美味又健康的每日食谱。"
          />
          <FeatureCard 
             icon={<ShieldCheck size={24} />}
             color="text-emerald-600"
             title="隐私至上"
             desc="我们深知健康数据的敏感性。所有数据传输均经过加密处理，严格遵守隐私保护标准。"
          />
        </div>
      </div>

      {/* Team/Disclaimer Section */}
      <div className="bg-slate-100 rounded-2xl p-8 border border-slate-200">
         <div className="max-w-3xl mx-auto text-center space-y-4">
            <h3 className="text-xl font-bold text-slate-800">免责声明</h3>
            <p className="text-slate-600 leading-relaxed">
               Dr. Ai 爱医生平台提供的所有分析、建议和报告均由人工智能生成，仅供参考，不构成专业的医疗诊断或治疗方案。
            </p>
            <p className="text-slate-600 leading-relaxed">
               在做出任何医疗决定之前，请务必咨询专业医生。对于急症或严重不适，请立即寻求紧急医疗援助。
            </p>
         </div>
      </div>

      {/* Footer info */}
      <div className="text-center text-slate-400 text-sm pb-8">
         <p>© 2025 Dr. Ai Health Technology. All rights reserved.</p>
         <p className="mt-2">Powered by Google Gemini API</p>
      </div>
    </div>
  );
};

export default AboutUs;