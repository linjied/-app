
import React, { useState, useEffect, useCallback } from 'react';
import Layout from './components/Layout';
import Auth from './components/Auth';
import CheckInCard from './components/CheckInCard';
import { UserStatus, Post, EmergencyContact, ViewType } from './types';
import { getSafetyAdvice } from './services/geminiService';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeView, setActiveView] = useState<ViewType>('dashboard');
  const [status, setStatus] = useState<UserStatus>({
    lastCheckIn: new Date(Date.now() - 86400000).toISOString(),
    streakCount: 5,
    totalCheckIns: 120,
    isInactiveWarning: false,
  });
  const [contacts, setContacts] = useState<EmergencyContact[]>([
    { id: '1', name: '李阿姨', relationship: '母亲', phone: '138****0000', isNotified: false },
    { id: '2', name: '张三', relationship: '好友', phone: '139****1111', isNotified: false },
  ]);
  const [posts, setPosts] = useState<Post[]>([
    { id: '1', author: '我自己', content: '今天阳光很好，去公园走了一圈，感觉很不错！', timestamp: '2小时前', likes: 5, image: 'https://picsum.photos/400/200?random=1' },
    { id: '2', author: '小王', content: '打卡，今天依然元气满满。', timestamp: '5小时前', likes: 12, image: 'https://picsum.photos/400/200?random=2' },
  ]);
  const [safetyTip, setSafetyTip] = useState("");

  // Check for inactivity (1 week warning)
  useEffect(() => {
    if (!isAuthenticated) return;
    const lastDate = new Date(status.lastCheckIn);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - lastDate.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays >= 7) {
      setStatus(prev => ({ ...prev, isInactiveWarning: true }));
    }
  }, [status.lastCheckIn, isAuthenticated]);

  useEffect(() => {
    if (!isAuthenticated) return;
    const fetchTip = async () => {
      const tip = await getSafetyAdvice();
      setSafetyTip(tip);
    };
    fetchTip();
  }, [isAuthenticated]);

  const handleCheckIn = useCallback(() => {
    const now = new Date();
    setStatus(prev => ({
      ...prev,
      lastCheckIn: now.toISOString(),
      streakCount: prev.streakCount + 1,
      totalCheckIns: prev.totalCheckIns + 1,
      isInactiveWarning: false
    }));
    alert("打卡成功！获得今日平安勋章 🎖️");
  }, []);

  const handleAddPost = (content: string) => {
    const newPost: Post = {
      id: Date.now().toString(),
      author: '我自己',
      content,
      timestamp: '刚刚',
      likes: 0,
    };
    setPosts([newPost, ...posts]);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setActiveView('dashboard');
  };

  if (!isAuthenticated) {
    return <Auth onLogin={() => setIsAuthenticated(true)} />;
  }

  const renderDashboard = () => (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      {status.isInactiveWarning && (
        <div className="bg-rose-50 border-2 border-rose-500 rounded-2xl p-4 mb-6 animate-bounce">
          <div className="flex items-center space-x-3 text-rose-600 font-bold mb-1">
            <span>⚠️</span>
            <h3>断更预警</h3>
          </div>
          <p className="text-sm text-rose-500">
            你已经超过 7 天没有确认平安了。系统已准备好通知你的紧急联系人。请立即打卡！
          </p>
        </div>
      )}

      <CheckInCard 
        streak={status.streakCount} 
        onCheckIn={handleCheckIn} 
        lastCheckIn={status.lastCheckIn} 
      />

      <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-4 mb-6">
        <div className="flex items-center space-x-2 mb-2 text-indigo-600 font-semibold">
          <span>💡</span>
          <h4>每日安全锦囊</h4>
        </div>
        <p className="text-sm text-slate-600">{safetyTip || "努力加载锦囊中..."}</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white p-4 rounded-2xl border flex flex-col items-center">
          <span className="text-2xl mb-1">📅</span>
          <span className="text-lg font-bold">{status.totalCheckIns}</span>
          <span className="text-xs text-slate-400">累计确认</span>
        </div>
        <div className="bg-white p-4 rounded-2xl border flex flex-col items-center">
          <span className="text-2xl mb-1">🏆</span>
          <span className="text-lg font-bold">{Math.floor(status.streakCount / 7)}</span>
          <span className="text-xs text-slate-400">周连达成</span>
        </div>
      </div>
    </div>
  );

  const renderFeed = () => (
    <div className="space-y-6">
      <div className="bg-white border rounded-2xl p-4 shadow-sm">
        <textarea 
          placeholder="分享此刻的平安与喜悦..."
          className="w-full p-2 text-sm focus:outline-none resize-none h-20"
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              if (e.currentTarget.value.trim()) {
                handleAddPost(e.currentTarget.value);
                e.currentTarget.value = '';
              }
            }
          }}
        />
        <div className="flex justify-between items-center mt-2 border-t pt-2">
          <button className="text-xl">🖼️</button>
          <button 
            className="bg-indigo-600 text-white px-4 py-1.5 rounded-full text-sm font-medium"
            onClick={(e) => {
              const textarea = e.currentTarget.parentElement?.previousElementSibling as HTMLTextAreaElement;
              if (textarea.value.trim()) {
                handleAddPost(textarea.value);
                textarea.value = '';
              }
            }}
          >
            发表
          </button>
        </div>
      </div>

      {posts.map(post => (
        <div key={post.id} className="bg-white border rounded-2xl overflow-hidden shadow-sm">
          <div className="p-4 flex items-center space-x-3">
            <div className="w-10 h-10 bg-slate-200 rounded-full" />
            <div>
              <h5 className="font-bold text-sm">{post.author}</h5>
              <p className="text-xs text-slate-400">{post.timestamp}</p>
            </div>
          </div>
          <div className="px-4 pb-4">
            <p className="text-sm text-slate-700 mb-3">{post.content}</p>
            {post.image && (
              <img src={post.image} alt="post" className="rounded-xl w-full h-48 object-cover mb-3" />
            )}
            <div className="flex items-center space-x-4 text-slate-400">
              <button className="flex items-center space-x-1 hover:text-rose-500 transition-colors">
                <span>❤️</span>
                <span className="text-xs">{post.likes}</span>
              </button>
              <button className="flex items-center space-x-1">
                <span>💬</span>
                <span className="text-xs">回复</span>
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );

  const renderSafety = () => (
    <div className="space-y-6">
      <div className="bg-rose-500 rounded-3xl p-6 text-white shadow-lg">
        <h2 className="text-xl font-bold mb-2">一键SOS</h2>
        <p className="text-rose-100 text-sm mb-6">点击下方按钮，将立即发送你的位置给所有紧急联系人。</p>
        <button className="w-full bg-white text-rose-600 py-4 rounded-2xl font-black text-2xl shadow-xl hover:bg-rose-50 transition-colors">
          紧急求助
        </button>
      </div>

      <div className="bg-white border rounded-2xl p-4 shadow-sm">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold">紧急联系人</h3>
          <button className="text-indigo-600 text-sm font-medium">+ 添加</button>
        </div>
        <div className="space-y-4">
          {contacts.map(contact => (
            <div key={contact.id} className="flex justify-between items-center p-3 bg-slate-50 rounded-xl">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center text-lg">
                  👤
                </div>
                <div>
                  <h6 className="font-bold text-sm">{contact.name} ({contact.relationship})</h6>
                  <p className="text-xs text-slate-500">{contact.phone}</p>
                </div>
              </div>
              <button className="text-slate-400">⚙️</button>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-amber-50 border border-amber-100 rounded-2xl p-4">
        <h4 className="font-bold text-amber-800 mb-1">守护逻辑</h4>
        <p className="text-xs text-amber-700 leading-relaxed">
          若你连续 24 小时未打卡，我们将通过 App 发送提醒；若超过 7 天未确认平安，我们将自动拨打或短信通知上述紧急联系人。
        </p>
      </div>
    </div>
  );

  const renderProfile = () => (
    <div className="space-y-6">
      <div className="flex flex-col items-center py-8">
        <div className="w-24 h-24 bg-indigo-100 rounded-full border-4 border-white shadow-md flex items-center justify-center text-4xl mb-4">
          😎
        </div>
        <h3 className="text-xl font-bold">平安守护者</h3>
        <p className="text-sm text-slate-500 mt-1">ID: 88886666</p>
      </div>

      <div className="bg-white border rounded-3xl overflow-hidden shadow-sm">
        <div className="p-4 border-b flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <span className="text-xl">🏆</span>
            <span className="text-sm font-medium">我的荣誉勋章</span>
          </div>
          <span className="text-indigo-600 text-xs">查看全部 &gt;</span>
        </div>
        <div className="p-4 flex space-x-4 overflow-x-auto">
          {['🏅 初心', '🥈 守护者', '🥇 铁杆', '💎 钻石'].map((m, i) => (
            <div key={i} className="flex flex-col items-center space-y-1 flex-shrink-0">
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl ${i < 3 ? 'bg-indigo-50 border-2 border-indigo-200' : 'bg-slate-50 opacity-40'}`}>
                {m.split(' ')[0]}
              </div>
              <span className="text-[10px] text-slate-600">{m.split(' ')[1]}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <button className="w-full bg-white p-4 rounded-2xl border flex justify-between items-center">
          <span className="text-sm font-medium">消息通知设置</span>
          <span className="text-slate-400">&gt;</span>
        </button>
        <button className="w-full bg-white p-4 rounded-2xl border flex justify-between items-center">
          <span className="text-sm font-medium">隐私与安全</span>
          <span className="text-slate-400">&gt;</span>
        </button>
        <button 
          onClick={handleLogout}
          className="w-full bg-white p-4 rounded-2xl border flex justify-between items-center text-rose-500 hover:bg-rose-50 transition-colors"
        >
          <span className="text-sm font-medium">退出登录</span>
        </button>
      </div>
    </div>
  );

  return (
    <Layout activeView={activeView} setActiveView={setActiveView}>
      {activeView === 'dashboard' && renderDashboard()}
      {activeView === 'feed' && renderFeed()}
      {activeView === 'safety' && renderSafety()}
      {activeView === 'profile' && renderProfile()}
    </Layout>
  );
};

export default App;
