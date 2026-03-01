export type PersonalityGroup = '分析家' | '外交官' | '番人' | '探検家';

export type PersonalityType = {
  type: string;
  name: string;
  tagline: string;
  description: string;
  strengths: string[];
  weaknesses: string[];
  group: PersonalityGroup;
  // Tailwind クラス (背景・テキスト・ボーダー)
  bgClass: string;
  textClass: string;
  borderClass: string;
  badgeBg: string;
  emoji: string;
};

export const personalities: Record<string, PersonalityType> = {
  // ── 分析家 (Analysts) ── 紫系
  INTJ: {
    type: 'INTJ',
    name: '建築家',
    tagline: '独自のビジョンで世界を再設計する',
    description:
      'INTJは、戦略的思考と強い意志を兼ね備えた知的な戦略家です。複雑な問題を深く分析し、長期的なビジョンを描くことが得意で、目標に向かって着実に前進します。常に「なぜ？」を問い続け、知識と理解を深めることに情熱を注ぎます。',
    strengths: ['戦略的思考', '自立した判断力', '旺盛な知識欲', '強い意志と決断力', '高い基準と完璧主義'],
    weaknesses: ['感情表現が苦手', '他者への過度な批判', '社交場での不慣れ', '意固地になりやすい'],
    group: '分析家',
    bgClass: 'bg-purple-50',
    textClass: 'text-purple-700',
    borderClass: 'border-purple-200',
    badgeBg: 'bg-purple-600',
    emoji: '🏛️',
  },
  INTP: {
    type: 'INTP',
    name: '論理学者',
    tagline: '真理を追い求める革新的な思索家',
    description:
      'INTPは、知識と理論への深い情熱を持つ革新的な思索家です。複雑なアイデアを分析し、論理的な枠組みを構築することを楽しみ、真実を追求し続けます。独創的なアイデアと緻密な論理を組み合わせて、難解な問題に取り組みます。',
    strengths: ['高い論理的思考力', '旺盛な創造性', '客観的な視点', '深い知的好奇心', '鋭い分析力'],
    weaknesses: ['実行力の不足', '社交的スキルの弱さ', '感情への無関心', '先延ばし癖'],
    group: '分析家',
    bgClass: 'bg-purple-50',
    textClass: 'text-purple-700',
    borderClass: 'border-purple-200',
    badgeBg: 'bg-purple-600',
    emoji: '🔬',
  },
  ENTJ: {
    type: 'ENTJ',
    name: '指揮官',
    tagline: '生まれながらのリーダー',
    description:
      'ENTJは、強いリーダーシップと戦略的思考を持つ天性のリーダーです。目標に向かって人々を率い、効率的な組織を作り上げることが得意です。課題を見つけたらすぐに行動に移し、最善の解決策を追求します。',
    strengths: ['強いリーダーシップ', '高い自信と決断力', '戦略的思考', '優れた効率性', '目標達成への執念'],
    weaknesses: ['傲慢に見られやすい', '忍耐力の欠如', '他者の感情への配慮不足', '他者への過度な要求'],
    group: '分析家',
    bgClass: 'bg-purple-50',
    textClass: 'text-purple-700',
    borderClass: 'border-purple-200',
    badgeBg: 'bg-purple-600',
    emoji: '👑',
  },
  ENTP: {
    type: 'ENTP',
    name: '討論者',
    tagline: 'アイデアを戦わせる知的な挑戦者',
    description:
      'ENTPは、知的な議論と新しいアイデアを愛する革新的な思想家です。あらゆる可能性を探求し、既成概念に挑戦することを楽しみます。素早い思考と鋭い洞察力で、あらゆる角度から問題を分析します。',
    strengths: ['高い革新性と創造性', '多才で柔軟な思考', '優れた論理的思考', '魅力的な話術', '変化への適応力'],
    weaknesses: ['議論好きすぎる傾向', 'ルーティンへの不満', '集中力の散漫', '実行力の欠如'],
    group: '分析家',
    bgClass: 'bg-purple-50',
    textClass: 'text-purple-700',
    borderClass: 'border-purple-200',
    badgeBg: 'bg-purple-600',
    emoji: '⚡',
  },

  // ── 外交官 (Diplomats) ── 緑系
  INFJ: {
    type: 'INFJ',
    name: '提唱者',
    tagline: '静かに世界を変える理想主義者',
    description:
      'INFJは、深い洞察力と強い理想を持つ希少な性格タイプです。人々の感情を鋭く察し、世界をより良くするために静かに、しかし粘り強く行動します。他者の可能性を引き出すことに喜びを感じます。',
    strengths: ['鋭い洞察力', '深い共感力', '豊かな創造性', '粘り強さ', '強い道徳観と原則'],
    weaknesses: ['完璧主義による燃え尽き', '秘密主義的な面', '過度な感受性', '批判への傷つきやすさ'],
    group: '外交官',
    bgClass: 'bg-emerald-50',
    textClass: 'text-emerald-700',
    borderClass: 'border-emerald-200',
    badgeBg: 'bg-emerald-600',
    emoji: '🌿',
  },
  INFP: {
    type: 'INFP',
    name: '仲介者',
    tagline: '常に善を信じる詩的な理想主義者',
    description:
      'INFPは、豊かな想像力と深い感情を持つ詩的な理想主義者です。常に人の善を信じ、意義のある人生と真の自己表現を追求します。内なる価値観と理想に忠実であり続けることを大切にします。',
    strengths: ['深い共感力と思いやり', '豊かな創造性', '強い理想主義', '価値観への忠実さ', '情熱的な取り組み'],
    weaknesses: ['非現実的な期待を持つ', '感情の起伏が激しい', '優柔不断になりやすい', '批判への過剰反応'],
    group: '外交官',
    bgClass: 'bg-emerald-50',
    textClass: 'text-emerald-700',
    borderClass: 'border-emerald-200',
    badgeBg: 'bg-emerald-600',
    emoji: '🌸',
  },
  ENFJ: {
    type: 'ENFJ',
    name: '主人公',
    tagline: '人々を鼓舞するカリスマ的リーダー',
    description:
      'ENFJは、カリスマ性と強い共感力を持つ天性のリーダーです。人々を感化し、コミュニティを結束させる力を持ちます。他者の成長と成功を支援することに深い喜びを見出します。',
    strengths: ['高いカリスマ性', '深い共感力', '優れた信頼性', '強い熱意と情熱', '卓越したコミュニケーション力'],
    weaknesses: ['自己犠牲しすぎる傾向', '過度な感受性', '強い承認欲求', '優柔不断になる場面'],
    group: '外交官',
    bgClass: 'bg-emerald-50',
    textClass: 'text-emerald-700',
    borderClass: 'border-emerald-200',
    badgeBg: 'bg-emerald-600',
    emoji: '✨',
  },
  ENFP: {
    type: 'ENFP',
    name: '広報運動家',
    tagline: '情熱と可能性に溢れた自由な魂',
    description:
      'ENFPは、熱狂的なエネルギーと豊かな創造性を持つ自由な魂です。人とのつながりを大切にし、世界に無限の可能性を見出します。好奇心旺盛で、あらゆる経験から意味を見つけようとします。',
    strengths: ['旺盛な好奇心', '鋭い観察眼', '溢れるエネルギー', '楽観的な思考', '豊かな創造性と表現力'],
    weaknesses: ['集中力の散漫', '組織力の低さ', '実行力の弱さ', '過度な感情移入'],
    group: '外交官',
    bgClass: 'bg-emerald-50',
    textClass: 'text-emerald-700',
    borderClass: 'border-emerald-200',
    badgeBg: 'bg-emerald-600',
    emoji: '🌈',
  },

  // ── 番人 (Sentinels) ── 青系
  ISTJ: {
    type: 'ISTJ',
    name: '管理者',
    tagline: '信頼と誠実さを体現する守護者',
    description:
      'ISTJは、責任感と誠実さを持つ信頼できる実践者です。ルールと伝統を重んじ、着実に任務を果たします。細部への注意力と組織的なアプローチで、どんな状況でも安定した成果を生み出します。',
    strengths: ['高い誠実さ', '優れた信頼性', '強い忍耐力', '揺るぎない意志', '緻密な論理的思考'],
    weaknesses: ['頑固さと変化への抵抗', '感情表現の苦手さ', '過度な完璧主義', '批判を受け入れにくい'],
    group: '番人',
    bgClass: 'bg-blue-50',
    textClass: 'text-blue-700',
    borderClass: 'border-blue-200',
    badgeBg: 'bg-blue-600',
    emoji: '🛡️',
  },
  ISFJ: {
    type: 'ISFJ',
    name: '擁護者',
    tagline: '静かに守り支え続ける守護天使',
    description:
      'ISFJは、温かさと献身的な気持ちを持つ忠実な守護者です。大切な人たちをサポートすることに深い喜びを見出します。実務的なサポートと感情的な共感の両方を提供できる稀有な存在です。',
    strengths: ['深い思いやり', '高い信頼性', '鋭い観察力', '強い責任感', '実践的な問題解決力'],
    weaknesses: ['自分のニーズを後回しにする', '変化への強い抵抗', '批判への傷つきやすさ', '過度な完璧主義'],
    group: '番人',
    bgClass: 'bg-blue-50',
    textClass: 'text-blue-700',
    borderClass: 'border-blue-200',
    badgeBg: 'bg-blue-600',
    emoji: '🤝',
  },
  ESTJ: {
    type: 'ESTJ',
    name: '幹部',
    tagline: '秩序と伝統を守るリーダーシップ',
    description:
      'ESTJは、強い責任感と優れた組織力を持つ実践的な管理者です。規則と秩序を重んじ、コミュニティをまとめる力を持ちます。明確な目標を設定し、効率的に物事を進める能力に優れています。',
    strengths: ['卓越した組織力', '高い誠実さと責任感', '強い意志と決断力', '直接的なコミュニケーション', '信頼できるリーダーシップ'],
    weaknesses: ['頑固さと変化への抵抗', '感情への配慮不足', '批判的になりすぎる傾向', '柔軟性の欠如'],
    group: '番人',
    bgClass: 'bg-blue-50',
    textClass: 'text-blue-700',
    borderClass: 'border-blue-200',
    badgeBg: 'bg-blue-600',
    emoji: '📋',
  },
  ESFJ: {
    type: 'ESFJ',
    name: '領事官',
    tagline: '思いやりで人々を結びつける社交家',
    description:
      'ESFJは、思いやりと社交性を持つ温かい支援者です。他者の幸福を深く気にかけ、調和のとれた環境を作ることが得意です。人々の感情に敏感で、誰もが居心地よく感じられる空間を生み出します。',
    strengths: ['深い思いやり', '高い社交性', '強い信頼性', '協力的な姿勢', '実践的なサポート力'],
    weaknesses: ['強い承認欲求', '批判への敏感すぎる反応', '変化への抵抗', '他者の影響を受けやすい'],
    group: '番人',
    bgClass: 'bg-blue-50',
    textClass: 'text-blue-700',
    borderClass: 'border-blue-200',
    badgeBg: 'bg-blue-600',
    emoji: '💙',
  },

  // ── 探検家 (Explorers) ── 黄色/オレンジ系
  ISTP: {
    type: 'ISTP',
    name: '巨匠',
    tagline: 'あらゆる道具を使いこなす職人',
    description:
      'ISTPは、論理的思考と実践的なスキルを持つ孤独な職人です。機械やシステムの仕組みを理解することに情熱を持ち、手を動かして問題を解決します。冷静な観察眼と大胆な行動力を兼ね備えています。',
    strengths: ['楽観的で現実的', '創造的な問題解決', '卓越した実用的スキル', '自発的な行動力', '冷静な危機対応'],
    weaknesses: ['感情的つながりの構築が苦手', '頑固になることがある', '長期計画が苦手', 'ルールへの不満'],
    group: '探検家',
    bgClass: 'bg-amber-50',
    textClass: 'text-amber-700',
    borderClass: 'border-amber-200',
    badgeBg: 'bg-amber-600',
    emoji: '🔧',
  },
  ISFP: {
    type: 'ISFP',
    name: '冒険家',
    tagline: '感性豊かで自由を愛する芸術家',
    description:
      'ISFPは、豊かな感性と独自の美的センスを持つ芸術家です。現在の瞬間を大切にしながら、自分の価値観に忠実に生きます。穏やかで温かな内面と、意外な大胆さを兼ね備えた魅力的な存在です。',
    strengths: ['自然な魅力と温かさ', '豊かな感受性', '旺盛な創造性', '旺盛な好奇心', '深い思いやり'],
    weaknesses: ['自己批判が強い', '目標が不明確になりやすい', '計画力の不足', '競争場面での苦手意識'],
    group: '探検家',
    bgClass: 'bg-amber-50',
    textClass: 'text-amber-700',
    borderClass: 'border-amber-200',
    badgeBg: 'bg-amber-600',
    emoji: '🎨',
  },
  ESTP: {
    type: 'ESTP',
    name: '起業家',
    tagline: '瞬時に状況を読む行動の達人',
    description:
      'ESTPは、エネルギッシュで実践的な行動主義者です。リスクを楽しみ、その場の状況を素早く読んで対応する能力に優れています。現実的な問題解決と人々の動機を理解する鋭い直感を持ちます。',
    strengths: ['大胆さとエネルギー', '直接的なコミュニケーション', '高い社交性', '鋭い観察眼', '実用的な問題解決力'],
    weaknesses: ['リスクを過小評価する傾向', '計画を立てることが苦手', '他者の感情への不注意', '長期目標への集中力の欠如'],
    group: '探検家',
    bgClass: 'bg-amber-50',
    textClass: 'text-amber-700',
    borderClass: 'border-amber-200',
    badgeBg: 'bg-amber-600',
    emoji: '🚀',
  },
  ESFP: {
    type: 'ESFP',
    name: 'エンターテイナー',
    tagline: '人生を祭りにする天性の芸人',
    description:
      'ESFPは、自然と注目を集め、周囲を楽しませる天性のエンターテイナーです。人生を喜びに満ちた舞台として楽しみ、美しいものや心躍る経験を愛します。他者を幸せにすることに純粋な喜びを感じます。',
    strengths: ['大胆さと自発性', '豊かな美的センス', '実用的なサポート力', '鋭い観察眼', '温かく豊かな人間関係'],
    weaknesses: ['長期計画が非常に苦手', '感情的な不安定さ', '退屈な業務への集中力不足', '批判への過敏な反応'],
    group: '探検家',
    bgClass: 'bg-amber-50',
    textClass: 'text-amber-700',
    borderClass: 'border-amber-200',
    badgeBg: 'bg-amber-600',
    emoji: '🎭',
  },
};

export const groupColors: Record<PersonalityGroup, { bg: string; text: string; border: string; badge: string }> = {
  '分析家': { bg: 'bg-purple-100', text: 'text-purple-800', border: 'border-purple-300', badge: 'bg-purple-600' },
  '外交官': { bg: 'bg-emerald-100', text: 'text-emerald-800', border: 'border-emerald-300', badge: 'bg-emerald-600' },
  '番人':   { bg: 'bg-blue-100',   text: 'text-blue-800',   border: 'border-blue-300',   badge: 'bg-blue-600'   },
  '探検家': { bg: 'bg-amber-100',  text: 'text-amber-800',  border: 'border-amber-300',  badge: 'bg-amber-600'  },
};
