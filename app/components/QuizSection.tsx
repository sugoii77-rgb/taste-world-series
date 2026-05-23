'use client';

import { useState, useEffect } from 'react';
import { QuizQuestion, WorldKey } from '../data/worldData';

interface Props {
  questions: QuizQuestion[];
  worldKey: WorldKey;
  accentColor: string;
}

const STORAGE_KEY_PREFIX = 'taste-world-quiz-';

export default function QuizSection({ questions, worldKey, accentColor }: Props) {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const [bestScore, setBestScore] = useState<number | null>(null);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY_PREFIX + worldKey);
      if (stored) setBestScore(parseInt(stored, 10));
    } catch {}
  }, [worldKey]);

  const answeredCount = Object.keys(answers).length;
  const correctCount = questions.filter(
    (q) => answers[q.id] !== undefined && answers[q.id] === q.correctIndex
  ).length;

  const handleAnswer = (questionId: string, optionIdx: number) => {
    if (revealed[questionId]) return;
    setAnswers((prev) => ({ ...prev, [questionId]: optionIdx }));
    setRevealed((prev) => ({ ...prev, [questionId]: true }));
  };

  const handleReset = () => {
    setAnswers({});
    setRevealed({});
  };

  const handleFinish = () => {
    const score = correctCount;
    try {
      const prev = localStorage.getItem(STORAGE_KEY_PREFIX + worldKey);
      if (!prev || score > parseInt(prev, 10)) {
        localStorage.setItem(STORAGE_KEY_PREFIX + worldKey, score.toString());
        setBestScore(score);
      }
    } catch {}
  };

  const allAnswered = answeredCount === questions.length;

  return (
    <section>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2">
          <span>🧠</span> 미식 퀴즈
        </h2>
        <div className="flex items-center gap-3">
          {bestScore !== null && (
            <span className="text-xs text-white/40">최고: {bestScore}/{questions.length}</span>
          )}
          {allAnswered && (
            <button
              onClick={() => { handleFinish(); handleReset(); }}
              className="text-xs text-white/60 hover:text-white border border-white/20 rounded-xl px-3 py-1.5 transition-colors"
            >
              다시 풀기
            </button>
          )}
        </div>
      </div>

      {allAnswered && (
        <div
          className="rounded-2xl p-5 mb-6 text-center border"
          style={{ backgroundColor: `${accentColor}20`, borderColor: `${accentColor}40` }}
        >
          <p className="text-3xl font-bold text-white mb-1">
            {correctCount} <span className="text-white/50 text-xl">/ {questions.length}</span>
          </p>
          <p className="text-white/60 text-sm">
            {correctCount === questions.length
              ? '완벽해요! 진짜 맛잘알이에요 🎉'
              : correctCount >= questions.length * 0.7
              ? '잘 했어요! 조금만 더 공부하면 전문가네요 👏'
              : '다시 도전해봐요. 지식 카드를 먼저 읽어보세요 📚'}
          </p>
        </div>
      )}

      <div className="space-y-5">
        {questions.map((q, qIdx) => {
          const userAnswer = answers[q.id];
          const isRevealed = revealed[q.id];

          return (
            <div key={q.id} className="bg-white/5 border border-white/10 rounded-2xl p-5">
              <p className="text-white font-medium mb-4">
                <span className="text-white/40 text-sm mr-2">Q{qIdx + 1}.</span>
                {q.question}
              </p>
              <div className="space-y-2">
                {q.options.map((option, optIdx) => {
                  let style = 'border-white/10 bg-white/5 text-white/70 hover:bg-white/10 hover:border-white/20';
                  if (isRevealed) {
                    if (optIdx === q.correctIndex) {
                      style = 'border-emerald-500/60 bg-emerald-500/15 text-emerald-300';
                    } else if (optIdx === userAnswer) {
                      style = 'border-red-500/60 bg-red-500/15 text-red-300';
                    } else {
                      style = 'border-white/5 bg-white/3 text-white/30';
                    }
                  }

                  return (
                    <button
                      key={optIdx}
                      onClick={() => handleAnswer(q.id, optIdx)}
                      disabled={isRevealed}
                      className={`w-full text-left rounded-xl px-4 py-3 border text-sm transition-all duration-150 ${style} disabled:cursor-default`}
                    >
                      <span className="text-white/30 mr-2">{String.fromCharCode(65 + optIdx)}.</span>
                      {option}
                    </button>
                  );
                })}
              </div>

              {isRevealed && (
                <div className="mt-3 rounded-xl bg-white/5 px-4 py-3">
                  <p className="text-xs text-white/40 mb-1">
                    {userAnswer === q.correctIndex ? '✅ 정답!' : '❌ 오답'}
                  </p>
                  <p className="text-white/70 text-sm">{q.explanation}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {!allAnswered && answeredCount > 0 && (
        <p className="text-center text-white/40 text-sm mt-4">
          {answeredCount} / {questions.length} 완료
        </p>
      )}
    </section>
  );
}
