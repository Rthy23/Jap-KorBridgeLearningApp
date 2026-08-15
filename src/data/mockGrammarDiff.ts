export interface GrammarDiffCardData {
  id: string;
  title: string;
  japanese: {
    rule: string;
    example: string;
  };
  korean: {
    rule: string;
    example: string;
  };
  keyDifference: string;
}

export const mockGrammarDiffs: GrammarDiffCardData[] = [
  {
    id: "g1",
    title: "終結語尾的禮貌程度",
    japanese: {
      rule: "動詞ます形表示禮貌，語尾變化相對單純",
      example: "会議があります。",
    },
    korean: {
      rule: "有多層敬語系統（해요體、합니다體等），依對象和場合需要切換",
      example: "회의가 있어요. / 회의가 있습니다.",
    },
    keyDifference:
      "韓語的敬語比日語更細緻分層，對長輩、對同輩、對晚輩的說法可能完全不同。",
  },
  {
    id: "g2",
    title: "否定形的位置",
    japanese: {
      rule: "否定通常放在動詞語尾，例如「食べません」",
      example: "肉を食べません。",
    },
    korean: {
      rule: "否定可用「안 + 動詞」放在動詞前，也可用「-지 않다」放在語尾",
      example: "고기를 안 먹어요. / 고기를 먹지 않아요.",
    },
    keyDifference:
      "韓語否定有前置與後置兩種形式，日語只有語尾變化這一種，選錯位置意思仍通但語感不同。",
  },
  {
    id: "g3",
    title: "主語的省略習慣",
    japanese: {
      rule: "口語中常省略主語，依語境判斷是誰在做動作",
      example: "（私は）明日行きます。",
    },
    korean: {
      rule: "同樣常省略主語，但助詞는/가的選用會標示話題與焦點的差異",
      example: "（저는）내일 가요.",
    },
    keyDifference:
      "兩者都會省略主語，但韓語多了는/가的語感層次，選錯助詞會讓語氣或強調點跑掉。",
  },
];
