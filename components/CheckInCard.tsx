
import React, { useState, useEffect } from 'react';
import { getDailyEncouragement } from '../services/geminiService';

interface CheckInCardProps {
  streak: number;
  onCheckIn: () => void;
  lastCheckIn: string;
}

const CheckInCard: React.FC<CheckInCardProps> = ({ streak, onCheckIn, lastCheckIn }) => {
  const [encouragement, setEncouragement] = useState("加载中...");
  const isCheckedInToday = new Date(lastCheckIn).toDateString() === new Date().toDateString();

  useEffect(() => {
    const fetchMsg = async () => {
      const msg = await getDailyEncouragement(streak);
      setEncouragement(msg);
    };
    fetchMsg();
  }, [streak]);

  return (
    <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-3xl p-6 text-white shadow-lg mb-6">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h2 className="text-2xl font-bold">你好，平安</h2>
          <p className="text-indigo-100 text-sm mt-1">连续守护第 <span className="text-yellow-300 text-lg">{streak}</span> 天</p>
        </div>
        <div className="bg-white/20 p-3 rounded-2xl backdrop-blur-sm">
          <span className="text-2xl">🛡️</span>
        </div>
      </div>
      
      <p className="text-sm italic text-white/90 mb-6 bg-black/10 p-3 rounded-lg border border-white/10">
        "{encouragement}"
      </p>

      <button
        disabled={isCheckedInToday}
        onClick={onCheckIn}
        className={`w-full py-4 rounded-2xl font-bold text-lg transition-all transform active:scale-95 flex items-center justify-center space-x-2 ${
          isCheckedInToday 
            ? 'bg-emerald-500 cursor-default shadow-none' 
            : 'bg-white text-indigo-600 shadow-xl hover:bg-slate-50'
        }`}
      >
        <span>{isCheckedInToday ? '✅ 今日已打卡' : '✋ 点击打卡 (确认平安)'}</span>
      </button>

      {isCheckedInToday && (
        <p className="text-center text-xs text-indigo-100 mt-4 animate-pulse">
          平安就是给家人最好的礼物 🎁
        </p>
      )}
    </div>
  );
};

export default CheckInCard;
