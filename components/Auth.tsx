
import React, { useState } from 'react';

interface AuthProps {
  onLogin: () => void;
}

const Auth: React.FC<AuthProps> = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate auth delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    if (!isLogin && formData.password !== formData.confirmPassword) {
      alert("密码不一致，请重新输入");
      setIsLoading(false);
      return;
    }
    
    setIsLoading(false);
    onLogin();
  };

  const toggleMode = () => {
    setIsLogin(!isLogin);
    setFormData({ email: '', password: '', confirmPassword: '' });
  };

  return (
    <div className="min-h-screen max-w-md mx-auto bg-white flex flex-col px-6 py-12 relative overflow-hidden">
      {/* Background Decorative Circles */}
      <div className="absolute -top-24 -right-24 w-64 h-64 bg-indigo-50 rounded-full blur-3xl opacity-60"></div>
      <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-purple-50 rounded-full blur-3xl opacity-60"></div>

      <div className="relative z-10 flex flex-col h-full">
        {/* Logo Section */}
        <div className="text-center mb-12 animate-in fade-in zoom-in duration-700">
          <div className="w-20 h-20 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-[2rem] mx-auto flex items-center justify-center shadow-xl shadow-indigo-200 mb-6 transform rotate-12 hover:rotate-0 transition-transform duration-500">
            <span className="text-4xl">🛡️</span>
          </div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight mb-2">活着吗</h1>
          <p className="text-slate-500 font-medium">
            {isLogin ? '欢迎回来，很高兴见到你平安' : '开启你的平安守护之旅'}
          </p>
        </div>

        {/* Form Section */}
        <div className="bg-white/70 backdrop-blur-md rounded-[2.5rem] p-8 shadow-2xl shadow-slate-200/50 border border-slate-100 animate-in slide-in-from-bottom-8 duration-700 delay-150">
          <div className="flex mb-8 bg-slate-100/50 p-1.5 rounded-2xl">
            <button
              onClick={() => setIsLogin(true)}
              className={`flex-1 py-2.5 text-sm font-bold rounded-xl transition-all duration-300 ${
                isLogin ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              登录
            </button>
            <button
              onClick={() => setIsLogin(false)}
              className={`flex-1 py-2.5 text-sm font-bold rounded-xl transition-all duration-300 ${
                !isLogin ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              注册
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <div className="flex justify-between items-center mb-2 px-1">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                  账号
                </label>
              </div>
              <input
                type="text"
                required
                className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all text-sm font-medium"
                placeholder="邮箱 / 手机号"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>

            <div>
              <div className="flex justify-between items-center mb-2 px-1">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                  密码
                </label>
                {isLogin && (
                  <button type="button" className="text-xs text-indigo-500 font-semibold hover:text-indigo-600">
                    忘记密码?
                  </button>
                )}
              </div>
              <input
                type="password"
                required
                className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all text-sm font-medium"
                placeholder="请输入密码"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              />
            </div>

            {!isLogin && (
              <div className="animate-in fade-in slide-in-from-top-4 duration-500">
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 px-1">
                  确认密码
                </label>
                <input
                  type="password"
                  required
                  className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all text-sm font-medium"
                  placeholder="请再次输入密码"
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                />
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className={`w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-4 rounded-2xl font-bold text-base shadow-xl shadow-indigo-100 hover:shadow-indigo-200 active:scale-[0.98] transition-all flex items-center justify-center ${
                isLoading ? 'opacity-70 cursor-not-allowed' : ''
              }`}
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : (
                isLogin ? '开启守护' : '即刻加入'
              )}
            </button>
          </form>

          <div className="mt-8">
            <div className="relative mb-8">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-100"></div>
              </div>
              <div className="relative flex justify-center text-xs">
                <span className="px-2 bg-white text-slate-400 font-medium">快捷登录</span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <button className="flex items-center justify-center py-3 border border-slate-100 rounded-xl hover:bg-slate-50 transition-colors group">
                <span className="text-xl group-hover:scale-110 transition-transform">💬</span>
              </button>
              <button className="flex items-center justify-center py-3 border border-slate-100 rounded-xl hover:bg-slate-50 transition-colors group">
                <span className="text-xl group-hover:scale-110 transition-transform">🌍</span>
              </button>
              <button className="flex items-center justify-center py-3 border border-slate-100 rounded-xl hover:bg-slate-50 transition-colors group">
                <span className="text-xl group-hover:scale-110 transition-transform">🍎</span>
              </button>
            </div>
          </div>
        </div>

        {/* Footer info */}
        <div className="mt-auto pt-10 text-center animate-in fade-in duration-1000 delay-500">
          <p className="text-[10px] text-slate-400 uppercase tracking-[0.2em] font-bold mb-4">
            Security & Privacy Guaranteed
          </p>
          <div className="flex justify-center space-x-4">
            <button className="text-xs text-slate-400 hover:text-indigo-500 font-medium underline underline-offset-4 decoration-slate-200">服务条款</button>
            <button className="text-xs text-slate-400 hover:text-indigo-500 font-medium underline underline-offset-4 decoration-slate-200">隐私权政策</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Auth;
