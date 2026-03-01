export type Dimension = 'EI' | 'SN' | 'TF' | 'JP';
export type Trait = 'E' | 'I' | 'S' | 'N' | 'T' | 'F' | 'J' | 'P';

export type Question = {
  id: number;
  text: string;
  dimension: Dimension;
  trait: Trait;
};

// 各次元5問ずつ、計20問
// trait: 「同意する」ときに示す傾向
export const questions: Question[] = [
  // ── E/I (外向型 vs 内向型) ──
  {
    id: 1,
    text: '初対面の人とでも、すぐに打ち解けて会話を楽しめる',
    dimension: 'EI',
    trait: 'E',
  },
  {
    id: 2,
    text: '一人でいる時間の方が、大勢でいる時間よりもリフレッシュできる',
    dimension: 'EI',
    trait: 'I',
  },
  {
    id: 3,
    text: 'パーティーや集まりの後は、充実感よりも疲れを感じることが多い',
    dimension: 'EI',
    trait: 'I',
  },
  {
    id: 4,
    text: 'グループでアイデアを出し合いながら作業するのが好きだ',
    dimension: 'EI',
    trait: 'E',
  },
  {
    id: 5,
    text: '自分の考えや感情を、周囲の人に積極的に伝える方だ',
    dimension: 'EI',
    trait: 'E',
  },

  // ── S/N (感覚型 vs 直観型) ──
  {
    id: 6,
    text: '具体的な事実やデータよりも、全体的な直感を信じることが多い',
    dimension: 'SN',
    trait: 'N',
  },
  {
    id: 7,
    text: '実用的で現実的なアプローチの方が、理論的な議論より好きだ',
    dimension: 'SN',
    trait: 'S',
  },
  {
    id: 8,
    text: '新しいアイデアや可能性について想像を膨らませるのが好きだ',
    dimension: 'SN',
    trait: 'N',
  },
  {
    id: 9,
    text: '物事を扱う際は、概念や意味よりも具体的な細部に注目する',
    dimension: 'SN',
    trait: 'S',
  },
  {
    id: 10,
    text: '将来のビジョンより、現在の現実的な問題に集中する傾向がある',
    dimension: 'SN',
    trait: 'S',
  },

  // ── T/F (思考型 vs 感情型) ──
  {
    id: 11,
    text: '決断をする際は、感情よりも論理や客観的な分析を重視する',
    dimension: 'TF',
    trait: 'T',
  },
  {
    id: 12,
    text: '他人が悩んでいると、すぐに感情的に寄り添いたいと思う',
    dimension: 'TF',
    trait: 'F',
  },
  {
    id: 13,
    text: 'たとえ相手が傷ついても、正直な意見を伝えることが大切だと思う',
    dimension: 'TF',
    trait: 'T',
  },
  {
    id: 14,
    text: 'グループの和を保つために、自分の意見を調整することが多い',
    dimension: 'TF',
    trait: 'F',
  },
  {
    id: 15,
    text: '批評や批判は感情的にならず、客観的に受け止められる',
    dimension: 'TF',
    trait: 'T',
  },

  // ── J/P (判断型 vs 知覚型) ──
  {
    id: 16,
    text: '物事は計画を立ててから取り組む方が、安心できる',
    dimension: 'JP',
    trait: 'J',
  },
  {
    id: 17,
    text: '締め切りや予定があっても、直前まで柔軟に対応することが多い',
    dimension: 'JP',
    trait: 'P',
  },
  {
    id: 18,
    text: '自分の身の回りは、整理整頓されている方が落ち着く',
    dimension: 'JP',
    trait: 'J',
  },
  {
    id: 19,
    text: '計画を立てるより、その場その場で対応する方が得意だ',
    dimension: 'JP',
    trait: 'P',
  },
  {
    id: 20,
    text: 'タスクは優先順位を決めて、順番に片付けていく方だ',
    dimension: 'JP',
    trait: 'J',
  },
];

// 回答 (1〜5) からスコアへの変換
// trait が "正" の次元文字 (E,S,T,J) のとき:  contribution = 3 - answer (+2 〜 -2)
// trait が "負" の次元文字 (I,N,F,P) のとき:  contribution = answer - 3 (-2 〜 +2)
// 合計が正 → 正方向の性格 (E,S,T,J)、合計が負 → 負方向 (I,N,F,P)
const POSITIVE_TRAITS = new Set<Trait>(['E', 'S', 'T', 'J']);

export type Scores = {
  EI: number;
  SN: number;
  TF: number;
  JP: number;
};

export function calculateScores(answers: Record<number, number>): Scores {
  const scores: Scores = { EI: 0, SN: 0, TF: 0, JP: 0 };

  for (const question of questions) {
    const answer = answers[question.id];
    if (answer === undefined) continue;

    const isPositive = POSITIVE_TRAITS.has(question.trait);
    const contribution = isPositive ? 3 - answer : answer - 3;
    scores[question.dimension] += contribution;
  }

  return scores;
}

export function scoresToType(scores: Scores): string {
  const e = scores.EI >= 0 ? 'E' : 'I';
  const s = scores.SN >= 0 ? 'S' : 'N';
  const t = scores.TF >= 0 ? 'T' : 'F';
  const j = scores.JP >= 0 ? 'J' : 'P';
  return `${e}${s}${t}${j}`;
}

// 各次元の「最初の文字(E,S,T,J)」の割合を 0〜100 で返す
export function scoresToPercentages(scores: Scores) {
  const maxScore = 10; // 5問 × 最大2点
  const clamp = (v: number) => Math.max(0, Math.min(100, v));

  const eScore = clamp(((scores.EI + maxScore) / (maxScore * 2)) * 100);
  const sScore = clamp(((scores.SN + maxScore) / (maxScore * 2)) * 100);
  const tScore = clamp(((scores.TF + maxScore) / (maxScore * 2)) * 100);
  const jScore = clamp(((scores.JP + maxScore) / (maxScore * 2)) * 100);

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
