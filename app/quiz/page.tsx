'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { questions, calculateScores, scoresToType } from '../data/questions';
import Link from 'next/link';

const ANSWER_OPTIONS = [
  { value: 1, label: '強く同意', short: '強く同意' },
  { value: 2, label: 'やや同意', short: 'やや同意' },
  { value: 3, label: 'どちらでもない', short: 'どちらとも' },
  { value: 4, label: 'やや反対', short: 'やや反対' },
  { value: 5, label: '強く反対', short: '強く反対' },
];

export default function QuizPage() {
  const router = useRouter();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [selected, setSelected] = useState<number | null>(null);

  const question = questions[currentIndex];
  const total = questions.length;
  const progress = ((currentIndex) / total) * 100;
  const isLast = currentIndex === total - 1;
  const canGoNext = selected !== null;

  function handleSelect(value: number) {
    setSelected(value);
  }

  function handleNext() {
    if (selected === null) return;
    const newAnswers = { ...answers, [question.id]: selected };
    setAnswers(newAnswers);

    if (isLast) {
      const scores = calculateScores(newAnswers);
      const type = scoresToType(scores);
      const params = new URLSearchParams({
        type,
        ei: String(scores.EI),
        sn: String(scores.SN),
        tf: String(scores.TF),
        jp: String(scores.JP),
      });
      router.push(`/result?${params.toString()}`);
    } else {
      const nextQ = questions[currentIndex + 1];
      setSelected(answers[nextQ.id] ?? null);
      setCurrentIndex(currentIndex + 1);
    }
  }

  function handleBack() {
    if (currentIndex === 0) return;
    const prevQ = questions[currentIndex - 2] ?? null;
    const prevIndex = currentIndex - 1;
    const prevQuestion = questions[prevIndex];
    setSelected(answers[prevQuestion.id] ?? null);
    setCurrentIndex(prevIndex);
  }

  const dimensionLabel: Record<string, { left: string; right: string }> = {
    EI: { left: '外向的', right: '内向的' },
    SN: { left: '感覚的', right: '直観的' },
    TF: { left: '論理的', right: '感情的' },
    JP: { left: '計画的', right: '柔軟的' },
  };
  const dim = dimensionLabel[question.dimension];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 flex flex-col">
      {/* Header */}
      <header className="border-b border-gray-100 bg-white/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-2xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="text-indigo-600 text-sm font-medium hover:text-indigo-800">
            ← ホームへ
          </Link>
          <span className="text-gray-500 text-sm">
            {currentIndex + 1} / {total}
          </span>
        </div>
        {/* Progress bar */}
        <div className="h-1 bg-gray-100">
          <div
            className="h-1 bg-indigo-500 transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </header>

      {/* Main */}
      <main className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-xl">
          {/* Dimension badge */}
          <div className="flex items-center gap-3 mb-6">
            <span className="text-xs font-semibold text-indigo-500 bg-indigo-50 border border-indigo-100 px-3 py-1 rounded-full">
              {dim.left} ↔ {dim.right}
            </span>
            <span className="text-xs text-gray-400">
              {currentIndex + 1} / {total}
            </span>
          </div>

          {/* Question */}
          <h2 className="text-2xl font-bold text-gray-900 leading-relaxed mb-10">
            {question.text}
          </h2>

          {/* Answer options */}
          <div className="space-y-3">
            {ANSWER_OPTIONS.map((option) => {
              const isChosen = selected === option.value;
              return (
                <button
                  key={option.value}
                  onClick={() => handleSelect(option.value)}
                  className={`w-full text-left px-5 py-4 rounded-xl border-2 font-medium text-base transition-all duration-150 ${
                    isChosen
                      ? 'border-indigo-500 bg-indigo-50 text-indigo-900 shadow-md'
                      : 'border-gray-200 bg-white text-gray-700 hover:border-indigo-200 hover:bg-indigo-50/30'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-5 h-5 rounded-full border-2 flex-shrink-0 flex items-center justify-center ${
                        isChosen ? 'border-indigo-500 bg-indigo-500' : 'border-gray-300'
                      }`}
                    >
                      {isChosen && (
                        <div className="w-2 h-2 rounded-full bg-white" />
                      )}
                    </div>
                    <span>{option.label}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-8">
            <button
              onClick={handleBack}
              disabled={currentIndex === 0}
              className="px-6 py-3 rounded-xl text-gray-500 font-medium border border-gray-200 hover:bg-gray-50 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            >
              ← 前の質問
            </button>
            <button
              onClick={handleNext}
              disabled={!canGoNext}
              className="px-8 py-3 rounded-xl bg-indigo-600 text-white font-bold hover:bg-indigo-700 disabled:opacity-30 disabled:cursor-not-allowed transition-colors shadow-sm"
            >
              {isLast ? '結果を見る ✓' : '次の質問 →'}
            </button>
          </div>
        </div>
      </main>

      {/* Footer dots */}
      <div className="pb-8 flex justify-center gap-1.5">
        {questions.map((_, i) => (
          <div
            key={i}
            className={`rounded-full transition-all duration-200 ${
              i < currentIndex
                ? 'w-2 h-2 bg-indigo-400'
                : i === currentIndex
                ? 'w-3 h-3 bg-indigo-600'
                : 'w-2 h-2 bg-gray-200'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
