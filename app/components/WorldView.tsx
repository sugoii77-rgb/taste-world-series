'use client';

import { useState } from 'react';
import { WorldData } from '../data/worldData';
import KnowledgeCards from './KnowledgeCards';
import ExpertPhrases from './ExpertPhrases';
import QuizSection from './QuizSection';
import FlashCards from './FlashCards';

type Tab = 'knowledge' | 'expert' | 'quiz' | 'flash';

interface Props {
  world: WorldData;
  onBack: () => void;
}

const tabs: { key: Tab; label: string; emoji: string }[] = [
  { key: 'knowledge', label: '지식', emoji: '📚' },
  { key: 'expert', label: '표현', emoji: '🗣️' },
  { key: 'quiz', label: '퀴즈', emoji: '🧠' },
  { key: 'flash', label: '카드', emoji: '🃏' },
];

export default function WorldView({ world, onBack }: Props) {
  const [activeTab, setActiveTab] = useState<Tab>('knowledge');

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <div className={`bg-gradient-to-br ${world.gradient} pt-safe`}>
        <div className="max-w-2xl mx-auto px-4">
          <div className="flex items-center gap-3 pt-4 pb-2">
            <button
              onClick={onBack}
              className="text-white/60 hover:text-white transition-colors text-sm flex items-center gap-1"
            >
              ← 홈
            </button>
          </div>
          <div className="pb-6 pt-2">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-4xl">{world.icon}</span>
              <h1 className="text-2xl font-bold text-white">{world.title}</h1>
            </div>
            <p className="text-white/60 text-sm">{world.tagline}</p>
          </div>
        </div>

        {/* Tab Bar */}
        <div className="max-w-2xl mx-auto px-4">
          <div className="flex gap-1 bg-black/20 rounded-2xl p-1">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`flex-1 flex flex-col items-center gap-0.5 py-2 rounded-xl transition-all text-xs font-medium ${
                  activeTab === tab.key
                    ? 'bg-white/15 text-white'
                    : 'text-white/40 hover:text-white/60'
                }`}
              >
                <span>{tab.emoji}</span>
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 bg-stone-950">
        <div className="max-w-2xl mx-auto px-4 py-8">
          {activeTab === 'knowledge' && (
            <KnowledgeCards cards={world.knowledgeCards} accentColor={world.accentColor} />
          )}
          {activeTab === 'expert' && (
            <ExpertPhrases phrases={world.expertPhrases} accentColor={world.accentColor} />
          )}
          {activeTab === 'quiz' && (
            <QuizSection questions={world.quiz} worldKey={world.key} accentColor={world.accentColor} />
          )}
          {activeTab === 'flash' && (
            <FlashCards flashcards={world.flashcards} accentColor={world.accentColor} />
          )}
        </div>
      </div>
    </div>
  );
}
