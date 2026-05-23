'use client';

import { useState } from 'react';
import { Flashcard } from '../data/worldData';

interface Props {
  flashcards: Flashcard[];
  accentColor: string;
}

export default function FlashCards({ flashcards, accentColor }: Props) {
  const [flipped, setFlipped] = useState<Record<string, boolean>>({});
  const [currentIdx, setCurrentIdx] = useState(0);
  const [mode, setMode] = useState<'grid' | 'single'>('single');

  const handleFlip = (id: string) => {
    setFlipped((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const current = flashcards[currentIdx];
  const isFlipped = flipped[current?.id] ?? false;

  const prev = () => {
    setCurrentIdx((i) => Math.max(0, i - 1));
    setFlipped({});
  };
  const next = () => {
    setCurrentIdx((i) => Math.min(flashcards.length - 1, i + 1));
    setFlipped({});
  };

  return (
    <section>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2">
          <span>🃏</span> 플래시카드
        </h2>
        <div className="flex gap-2">
          <button
            onClick={() => setMode('single')}
            className={`text-xs px-3 py-1.5 rounded-xl border transition-colors ${
              mode === 'single'
                ? 'text-white border-white/30 bg-white/10'
                : 'text-white/40 border-white/10 hover:border-white/20'
            }`}
          >
            한장씩
          </button>
          <button
            onClick={() => setMode('grid')}
            className={`text-xs px-3 py-1.5 rounded-xl border transition-colors ${
              mode === 'grid'
                ? 'text-white border-white/30 bg-white/10'
                : 'text-white/40 border-white/10 hover:border-white/20'
            }`}
          >
            전체보기
          </button>
        </div>
      </div>

      {mode === 'single' && current && (
        <div className="flex flex-col items-center gap-6">
          <p className="text-white/40 text-sm">
            {currentIdx + 1} / {flashcards.length} — 카드를 클릭하면 뒤집혀요
          </p>

          <div
            className="w-full max-w-sm cursor-pointer"
            style={{ perspective: '1000px' }}
            onClick={() => handleFlip(current.id)}
          >
            <div
              className="relative w-full transition-all duration-500"
              style={{
                transformStyle: 'preserve-3d',
                transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
                height: '220px',
              }}
            >
              {/* Front */}
              <div
                className="absolute inset-0 rounded-2xl border flex flex-col items-center justify-center p-6"
                style={{
                  backfaceVisibility: 'hidden',
                  backgroundColor: `${accentColor}20`,
                  borderColor: `${accentColor}50`,
                }}
              >
                <p className="text-xs text-white/40 mb-3 uppercase tracking-widest">용어</p>
                <p className="text-white text-xl font-bold text-center">{current.front}</p>
                <p className="text-white/30 text-xs mt-4">클릭해서 뒤집기 →</p>
              </div>

              {/* Back */}
              <div
                className="absolute inset-0 rounded-2xl border flex flex-col items-center justify-center p-6"
                style={{
                  backfaceVisibility: 'hidden',
                  transform: 'rotateY(180deg)',
                  backgroundColor: '#1a1a1a',
                  borderColor: 'rgba(255,255,255,0.15)',
                }}
              >
                <p className="text-xs text-white/40 mb-3 uppercase tracking-widest">설명</p>
                <p className="text-white/90 text-sm leading-relaxed text-center">{current.back}</p>
              </div>
            </div>
          </div>

          <div className="flex gap-4">
            <button
              onClick={prev}
              disabled={currentIdx === 0}
              className="px-5 py-2.5 rounded-xl border border-white/10 text-white/60 hover:text-white hover:border-white/30 disabled:opacity-30 disabled:cursor-not-allowed transition-colors text-sm"
            >
              ← 이전
            </button>
            <button
              onClick={next}
              disabled={currentIdx === flashcards.length - 1}
              className="px-5 py-2.5 rounded-xl border border-white/10 text-white/60 hover:text-white hover:border-white/30 disabled:opacity-30 disabled:cursor-not-allowed transition-colors text-sm"
            >
              다음 →
            </button>
          </div>
        </div>
      )}

      {mode === 'grid' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {flashcards.map((card) => {
            const isF = flipped[card.id] ?? false;
            return (
              <div
                key={card.id}
                className="cursor-pointer"
                style={{ perspective: '800px' }}
                onClick={() => handleFlip(card.id)}
              >
                <div
                  className="relative transition-all duration-500"
                  style={{
                    transformStyle: 'preserve-3d',
                    transform: isF ? 'rotateY(180deg)' : 'rotateY(0deg)',
                    height: '140px',
                  }}
                >
                  <div
                    className="absolute inset-0 rounded-2xl border flex flex-col items-center justify-center p-4"
                    style={{
                      backfaceVisibility: 'hidden',
                      backgroundColor: `${accentColor}15`,
                      borderColor: `${accentColor}40`,
                    }}
                  >
                    <p className="text-white font-semibold text-sm text-center">{card.front}</p>
                  </div>
                  <div
                    className="absolute inset-0 rounded-2xl border flex flex-col items-center justify-center p-4"
                    style={{
                      backfaceVisibility: 'hidden',
                      transform: 'rotateY(180deg)',
                      backgroundColor: '#1f1f1f',
                      borderColor: 'rgba(255,255,255,0.1)',
                    }}
                  >
                    <p className="text-white/80 text-xs text-center leading-relaxed">{card.back}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
