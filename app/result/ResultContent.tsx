'use client';

import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { personalities } from '../data/personalities';

// URLパラメータからスコアを読み取る
function parseScores(params: ReturnType<typeof useSearchParams>) {
  const ei = parseInt(params.get('ei') ?? '0', 10);
  const sn = parseInt(params.get('sn') ?? '0', 10);
  const tf = parseInt(params.get('tf') ?? '0', 10);
  const jp = parseInt(params.get('jp') ?? '0', 10);
  return { EI: ei, SN: sn, TF: tf, JP: jp };
}

function clamp(v: number) {
  return Math.max(0, Math.min(100, v));
}

function scoresToPercentages(scores: { EI: number; SN: number; TF: number; JP: number }) {
  const max = 10;
  const eScore = clamp(((scores.EI + max) / (max * 2)) * 100);
  const sScore = clamp(((scores.SN + max) / (max * 2)) * 100);
  const tScore = clamp(((scores.TF + max) / (max * 2)) * 100);
  const jScore = clamp(((scores.JP + max) / (max * 2)) * 100);

  return {
    E: Math.round(eScore),
    I: Math.round(100 - eScore),
    S: Math.round(sScore),
    N: Math.round(100 - sScore),
    T: Math.round(tScore),
    F: Math.round(100 - tScore),
    J: Math.round(jScore),
    P: Math.round(100 - jScore),
  };
}

type DimBarProps = {
  leftLabel: string;
  rightLabel: string;
  leftPct: number;
  rightPct: number;
  isLeft: boolean;
  accentClass: string;
};

function DimBar({ leftLabel, rightLabel, leftPct, rightPct, isLeft, accentClass }: DimBarProps) {
  return (
    <div className="mb-5">
      <div className="flex justify-between text-sm font-semibold text-gray-700 mb-1.5">
        <span className={isLeft ? 'text-indigo-700 font-bold' : ''}>
          {leftLabel} {leftPct}%
        </span>
        <span className={!isLeft ? 'text-indigo-700 font-bold' : ''}>
          {rightPct}% {rightLabel}
        </span>
      </div>
      <div className="h-3 bg-gray-100 rounded-full overflow-hidden flex">
        <div
          className={`h-full rounded-l-full ${accentClass} transition-all duration-700`}
          style={{ width: `${leftPct}%` }}
        />
        <div className="flex-1 bg-gray-100" />
      </div>
    </div>
  );
}

export default function ResultContent() {
  const searchParams = useSearchParams();
  const typeCode = (searchParams.get('type') ?? 'INTJ').toUpperCase();
  const scores = parseScores(searchParams);
  const pct = scoresToPercentages(scores);

  const personality = personalities[typeCode];

  if (!personality) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center px-6">
        <p className="text-2xl font-bold text-gray-700 mb-4">結果が見つかりません</p>
        <Link href="/quiz" className="text-indigo-600 underline">
          診断をやり直す
        </Link>
      </div>
    );
  }

  const type = personality.type;
  const e = type[0] === 'E';
  const s = type[1] === 'S';
  const t = type[2] === 'T';
  const j = type[3] === 'J';

  const dimBars = [
    {
      leftLabel: '外向型 (E)',
      rightLabel: '(I) 内向型',
      leftPct: pct.E,
      rightPct: pct.I,
      isLeft: e,
      accent: 'bg-indigo-500',
    },
    {
      leftLabel: '感覚型 (S)',
      rightLabel: '(N) 直観型',
      leftPct: pct.S,
      rightPct: pct.N,
      isLeft: s,
      accent: 'bg-violet-500',
    },
    {
      leftLabel: '思考型 (T)',
      rightLabel: '(F) 感情型',
      leftPct: pct.T,
      rightPct: pct.F,
      isLeft: t,
      accent: 'bg-purple-500',
    },
    {
      leftLabel: '判断型 (J)',
      rightLabel: '(P) 知覚型',
      leftPct: pct.J,
      rightPct: pct.P,
      isLeft: j,
      accent: 'bg-fuchsia-500',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <section className={`${personality.bgClass} border-b ${personality.borderClass}`}>
        <div className="max-w-2xl mx-auto px-6 py-16 text-center">
          <div className={`inline-block px-4 py-1.5 rounded-full text-white text-sm font-bold mb-6 ${personality.badgeBg}`}>
            {personality.group}
          </div>
          <div className="text-7xl mb-4">{personality.emoji}</div>
          <h1 className={`text-6xl font-black tracking-tight mb-3 ${personality.textClass}`}>
            {personality.type}
          </h1>
          <h2 className="text-3xl font-bold text-gray-900 mb-3">{personality.name}</h2>
          <p className="text-gray-600 text-lg font-medium italic">「{personality.tagline}」</p>
        </div>
      </section>

      <div className="max-w-2xl mx-auto px-6 py-10 space-y-8">
        {/* Dimension percentages */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-5">あなたの傾向</h3>
          {dimBars.map((bar) => (
            <DimBar
              key={bar.leftLabel}
              leftLabel={bar.leftLabel}
              rightLabel={bar.rightLabel}
              leftPct={bar.leftPct}
              rightPct={bar.rightPct}
              isLeft={bar.isLeft}
              accentClass={bar.accent}
            />
          ))}
        </div>

        {/* Description */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-3">タイプの説明</h3>
          <p className="text-gray-700 leading-relaxed">{personality.description}</p>
        </div>

        {/* Strengths & Weaknesses */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
              <span className="text-emerald-500">✓</span> 強み
            </h3>
            <ul className="space-y-2">
              {personality.strengths.map((str) => (
                <li key={str} className="flex items-start gap-2 text-gray-700 text-sm">
                  <span className="text-emerald-400 mt-0.5 flex-shrink-0">●</span>
                  {str}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
              <span className="text-rose-400">△</span> 弱み・課題
            </h3>
            <ul className="space-y-2">
              {personality.weaknesses.map((w) => (
                <li key={w} className="flex items-start gap-2 text-gray-700 text-sm">
                  <span className="text-rose-300 mt-0.5 flex-shrink-0">●</span>
                  {w}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Retry / Home */}
        <div className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-2xl p-6 text-white text-center">
          <p className="font-bold text-xl mb-1">あなたは「{personality.name}」タイプ</p>
          <p className="text-indigo-200 text-sm mb-6">
            {personality.type} — {personality.tagline}
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/quiz"
              className="px-6 py-3 bg-white/20 hover:bg-white/30 text-white font-bold rounded-full transition-colors border border-white/30"
            >
              もう一度診断する
            </Link>
            <Link
              href="/"
              className="px-6 py-3 bg-white text-indigo-700 font-bold rounded-full hover:bg-indigo-50 transition-colors"
            >
              全タイプを見る
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
