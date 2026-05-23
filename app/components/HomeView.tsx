'use client';

import { useState, useEffect } from 'react';
import { worldData, WorldKey, allDailyTips } from '../data/worldData';

interface Props {
  onSelectWorld: (key: WorldKey) => void;
}

const worldOrder: WorldKey[] = ['coffee', 'wine', 'pasta', 'steak'];

const worldDescriptions: Record<WorldKey, string> = {
  coffee: '원두 산지부터 추출까지\n커피를 아는 사람이 되세요',
  wine: '포도 품종부터 페어링까지\n와인 대화에 참여하세요',
  pasta: '알 덴테의 비밀부터\n정통 레시피까지',
  steak: '부위와 굽기부터 소스까지\n스테이크 문화를 이해하세요',
};

export default function HomeView({ onSelectWorld }: Props) {
  const [tipIndex, setTipIndex] = useState(0);

  useEffect(() => {
    const idx = Math.floor(Date.now() / 86400000) % allDailyTips.length;
    setTipIndex(idx);
  }, []);

  const dailyTip = allDailyTips[tipIndex];
  const tipWorld = worldData[dailyTip.world];

  return (
    <div className="min-h-screen bg-gradient-to-br from-stone-950 via-neutral-900 to-stone-950">
      <div className="max-w-2xl mx-auto px-4 py-10">
        {/* Hero */}
        <div className="text-center mb-10">
          <p className="text-white/40 text-xs tracking-widest uppercase mb-3">Taste World Series</p>
          <h1 className="text-4xl font-bold text-white mb-3 leading-tight">
            하루 만에<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-rose-400 to-amber-300">
              맛잘알
            </span>이 되는 법
          </h1>
          <p className="text-white/50 text-base">미식 교양 압축 여행 · 커피 · 와인 · 파스타 · 스테이크</p>
        </div>

        {/* Daily Tip */}
        <div
          className="rounded-2xl p-5 mb-8 border"
          style={{
            background: `linear-gradient(135deg, ${tipWorld.accentColor}15, transparent)`,
            borderColor: `${tipWorld.accentColor}30`,
          }}
        >
          <p className="text-xs text-white/40 mb-2 uppercase tracking-widest">오늘의 미식 지식</p>
          <div className="flex items-start gap-3">
            <span className="text-2xl">{tipWorld.icon}</span>
            <div>
              <p className="text-xs font-medium mb-1" style={{ color: tipWorld.accentColor }}>
                {tipWorld.title}
              </p>
              <p className="text-white/80 text-sm leading-relaxed">{dailyTip.tip}</p>
            </div>
          </div>
        </div>

        {/* World Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {worldOrder.map((key) => {
            const world = worldData[key];
            return (
              <button
                key={key}
                onClick={() => onSelectWorld(key)}
                className={`text-left bg-gradient-to-br ${world.gradient} rounded-2xl p-5 border border-white/10 hover:border-white/25 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] shadow-lg`}
              >
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-3xl">{world.icon}</span>
                  <h2 className="text-white font-bold text-lg">{world.title}</h2>
                </div>
                <p className="text-white/60 text-sm leading-relaxed mb-4 whitespace-pre-line">
                  {worldDescriptions[key]}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex gap-2">
                    <span className="text-xs bg-white/10 text-white/60 rounded-lg px-2 py-1">
                      지식카드 {world.knowledgeCards.length}
                    </span>
                    <span className="text-xs bg-white/10 text-white/60 rounded-lg px-2 py-1">
                      퀴즈 {world.quiz.length}
                    </span>
                  </div>
                  <span
                    className="text-xs font-semibold px-3 py-1.5 rounded-xl"
                    style={{ backgroundColor: world.accentColor, color: 'white' }}
                  >
                    탐험하기 →
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Footer */}
        <p className="text-center text-white/20 text-xs mt-10">
          Taste World Series · 맛잘알 미식 교양 앱
        </p>
      </div>
    </div>
  );
}
