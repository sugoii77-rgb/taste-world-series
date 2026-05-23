'use client';

import { useState } from 'react';

interface Props {
  phrases: string[];
  accentColor: string;
}

export default function ExpertPhrases({ phrases, accentColor }: Props) {
  const [copied, setCopied] = useState<number | null>(null);

  const handleCopy = (text: string, idx: number) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(idx);
      setTimeout(() => setCopied(null), 1500);
    });
  };

  return (
    <section>
      <h2 className="text-2xl font-bold text-white mb-2 flex items-center gap-2">
        <span>🗣️</span> Quick Expert 문장
      </h2>
      <p className="text-white/50 text-sm mb-6">오늘 바로 써먹을 수 있는 전문가 표현 5가지</p>
      <div className="space-y-3">
        {phrases.map((phrase, idx) => (
          <div
            key={idx}
            className="flex items-start gap-3 bg-white/5 border border-white/10 rounded-2xl p-4 group"
          >
            <span
              className="text-sm font-bold shrink-0 w-6 h-6 rounded-full flex items-center justify-center mt-0.5"
              style={{ backgroundColor: accentColor, color: 'white' }}
            >
              {idx + 1}
            </span>
            <p className="text-white/80 text-sm leading-relaxed flex-1 italic">
              &ldquo;{phrase}&rdquo;
            </p>
            <button
              onClick={() => handleCopy(phrase, idx)}
              className="shrink-0 text-white/30 hover:text-white/70 transition-colors text-xs mt-0.5"
              title="복사"
            >
              {copied === idx ? '✓' : '📋'}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
