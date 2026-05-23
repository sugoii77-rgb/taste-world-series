'use client';

import { useState } from 'react';
import { KnowledgeCard } from '../data/worldData';

interface Props {
  cards: KnowledgeCard[];
  accentColor: string;
}

export default function KnowledgeCards({ cards, accentColor }: Props) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <section>
      <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
        <span>📚</span> 핵심 지식 카드
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {cards.map((card) => {
          const isOpen = expandedId === card.id;
          return (
            <button
              key={card.id}
              onClick={() => setExpandedId(isOpen ? null : card.id)}
              className="text-left bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 rounded-2xl p-5 transition-all duration-200 cursor-pointer"
            >
              <div className="flex items-start gap-3">
                <span className="text-2xl shrink-0">{card.emoji}</span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-bold text-white text-base leading-tight">{card.term}</h3>
                    <span className="text-white/40 text-sm shrink-0">{isOpen ? '▲' : '▼'}</span>
                  </div>
                  <p className="text-white/60 text-sm mt-1">{card.summary}</p>

                  {isOpen && (
                    <div className="mt-4 space-y-3">
                      <p className="text-white/80 text-sm leading-relaxed">{card.detail}</p>
                      <div
                        className="rounded-xl p-3 border-l-4"
                        style={{ borderColor: accentColor, backgroundColor: `${accentColor}15` }}
                      >
                        <p className="text-xs text-white/50 mb-1 font-medium">💬 전문가처럼 말하기</p>
                        <p className="text-white/90 text-sm italic leading-relaxed">{card.expertLine}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
