import Link from 'next/link';
import { personalities } from './data/personalities';

const groups = [
  {
    name: '分析家',
    desc: '論理と創造性で世界を捉える',
    types: ['INTJ', 'INTP', 'ENTJ', 'ENTP'],
    gradient: 'from-purple-600 to-purple-800',
    lightBg: 'bg-purple-50',
    border: 'border-purple-200',
    text: 'text-purple-700',
  },
  {
    name: '外交官',
    desc: '共感と理想で人々を繋ぐ',
    types: ['INFJ', 'INFP', 'ENFJ', 'ENFP'],
    gradient: 'from-emerald-500 to-emerald-700',
    lightBg: 'bg-emerald-50',
    border: 'border-emerald-200',
    text: 'text-emerald-700',
  },
  {
    name: '番人',
    desc: '誠実さと責任感で社会を支える',
    types: ['ISTJ', 'ISFJ', 'ESTJ', 'ESFJ'],
    gradient: 'from-blue-500 to-blue-700',
    lightBg: 'bg-blue-50',
    border: 'border-blue-200',
    text: 'text-blue-700',
  },
  {
    name: '探検家',
    desc: '自由と実践で人生を楽しむ',
    types: ['ISTP', 'ISFP', 'ESTP', 'ESFP'],
    gradient: 'from-amber-500 to-amber-700',
    lightBg: 'bg-amber-50',
    border: 'border-amber-200',
    text: 'text-amber-700',
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-indigo-900 via-purple-900 to-indigo-800 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-72 h-72 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-300 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-4xl mx-auto px-6 py-24 text-center">
          <p className="text-indigo-300 text-sm font-semibold tracking-widest uppercase mb-4">
            性格診断テスト
          </p>
          <h1 className="text-5xl font-bold leading-tight mb-6">
            あなたは 16 タイプの
            <br />
            <span className="text-indigo-300">どれ？</span>
          </h1>
          <p className="text-lg text-indigo-200 max-w-xl mx-auto mb-10 leading-relaxed">
            20 の質問に答えるだけで、あなたの性格タイプがわかります。
            自分の強み・弱みを発見して、より豊かな人生のヒントを見つけましょう。
          </p>
          <Link
            href="/quiz"
            className="inline-block bg-white text-indigo-900 font-bold text-lg px-10 py-4 rounded-full hover:bg-indigo-50 transition-colors shadow-lg"
          >
            無料で診断する →
          </Link>
          <p className="mt-4 text-indigo-400 text-sm">所要時間：約 3 分 ・ 全 20 問</p>
        </div>
      </section>

      {/* Groups */}
      <section className="max-w-5xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-4">16 の性格タイプ</h2>
        <p className="text-center text-gray-500 mb-12">
          4 つのグループ、それぞれ 4 つのタイプから構成されています
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {groups.map((group) => (
            <div
              key={group.name}
              className={`rounded-2xl border ${group.border} ${group.lightBg} p-6 hover:shadow-md transition-shadow`}
            >
              <div className={`inline-block px-3 py-1 rounded-full text-xs font-bold text-white bg-gradient-to-r ${group.gradient} mb-4`}>
                {group.name}
              </div>
              <p className={`text-sm ${group.text} font-medium mb-4`}>{group.desc}</p>
              <div className="grid grid-cols-4 gap-2">
                {group.types.map((t) => {
                  const p = personalities[t];
                  return (
                    <div
                      key={t}
                      className="bg-white rounded-xl p-3 text-center shadow-sm border border-gray-100"
                    >
                      <div className="text-2xl mb-1">{p.emoji}</div>
                      <div className={`text-xs font-bold ${group.text}`}>{t}</div>
                      <div className="text-xs text-gray-500 mt-0.5">{p.name}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">診断の仕組み</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {[
              { step: '01', title: '質問に回答', desc: '20 問の質問に「同意」〜「反対」で答えます' },
              { step: '02', title: 'スコアを算出', desc: '4 つの軸（E/I・S/N・T/F・J/P）でスコアを計算' },
              { step: '03', title: '結果を確認', desc: 'あなたの性格タイプと詳細な解説を表示します' },
            ].map((item) => (
              <div key={item.step} className="flex flex-col items-center">
                <div className="w-14 h-14 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold text-lg mb-4">
                  {item.step}
                </div>
                <h3 className="font-bold text-gray-900 text-lg mb-2">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">さあ、診断を始めよう</h2>
        <p className="text-gray-500 mb-8">3 分で完了。登録不要・完全無料です</p>
        <Link
          href="/quiz"
          className="inline-block bg-indigo-600 text-white font-bold text-lg px-10 py-4 rounded-full hover:bg-indigo-700 transition-colors shadow-lg"
        >
          診断スタート →
        </Link>
      </section>

      <footer className="border-t border-gray-100 py-6 text-center text-gray-400 text-xs">
        16 タイプ性格診断 — MBTI® に基づいたオリジナル診断アプリ
      </footer>
    </div>
  );
}
