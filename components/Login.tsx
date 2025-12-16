import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { LogIn, ArrowRight, Stethoscope } from 'lucide-react';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [name, setName] = useState(''); // Simple simulation: asking name on login for demo
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && name) {
      login(email, name);
      navigate('/');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center items-center p-4">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden">
        <div className="bg-emerald-600 p-8 text-center">
           <div className="bg-white/20 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 backdrop-blur-sm">
             <Stethoscope className="text-white" size={32} />
           </div>
           <h1 className="text-2xl font-bold text-white">欢迎回到 Dr. Ai 爱医生</h1>
           <p className="text-emerald-100 mt-2">您的个人AI健康管家</p>
        </div>
        
        <div className="p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">邮箱地址</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
                placeholder="例如: user@example.com"
              />
            </div>
            
            {/* Simulation Field */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">昵称 (模拟登录)</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
                placeholder="请输入您的名字"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-all shadow-md hover:shadow-lg"
            >
              <span>登录</span>
              <LogIn size={20} />
            </button>
          </form>

          <div className="mt-8 text-center text-sm text-slate-500">
            还没有账号？{' '}
            <Link to="/register" className="text-emerald-600 font-semibold hover:underline">
              立即注册
            </Link>
          </div>
        </div>
      </div>
      <p className="mt-8 text-slate-400 text-sm">© 2025 Dr. Ai Health</p>
    </div>
  );
};

export default Login;