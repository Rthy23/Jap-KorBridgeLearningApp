export interface VocabSegment {
  /** Displayed text (kanji or kana) */
  text: string;
  /** Furigana reading, only present for kanji segments */
  reading?: string;
}

export interface VocabExample {
  ja: string;
  ko: string;
  zh: string;
}

export interface VocabWord {
  id: string;
  /** Sino-Japanese / Sino-Korean cognate vocabulary (漢字詞) */
  isSinoCognate?: boolean;
  japanese: {
    segments: VocabSegment[];
  };
  korean: {
    hangul: string;
    /** Romanization split per hangul syllable, joined with spaces when rendered */
    romanization: string[];
  };
  zh: string;
  en: string;
  example: VocabExample;
}

export const mockVocabulary: VocabWord[] = [
  {
    id: "1",
    isSinoCognate: true,
    japanese: { segments: [{ text: "勉強", reading: "べんきょう" }] },
    korean: { hangul: "공부", romanization: ["gong", "bu"] },
    zh: "學習",
    en: "study",
    example: {
      ja: "毎日日本語を勉強しています。",
      ko: "저는 매일 한국어를 공부하고 있어요.",
      zh: "我每天都在學習日語。",
    },
  },
  {
    id: "2",
    isSinoCognate: true,
    japanese: { segments: [{ text: "図書館", reading: "としょかん" }] },
    korean: { hangul: "도서관", romanization: ["do", "seo", "gwan"] },
    zh: "圖書館",
    en: "library",
    example: {
      ja: "図書館で本を借りました。",
      ko: "도서관에서 책을 빌렸어요.",
      zh: "我在圖書館借了書。",
    },
  },
  {
    id: "3",
    isSinoCognate: false,
    japanese: {
      segments: [
        { text: "食", reading: "た" },
        { text: "べる" },
      ],
    },
    korean: { hangul: "먹다", romanization: ["meok", "da"] },
    zh: "吃",
    en: "to eat",
    example: {
      ja: "朝ごはんを食べる。",
      ko: "아침을 먹어요.",
      zh: "吃早餐。",
    },
  },
  {
    id: "4",
    isSinoCognate: true,
    japanese: { segments: [{ text: "家族", reading: "かぞく" }] },
    korean: { hangul: "가족", romanization: ["ga", "jok"] },
    zh: "家人",
    en: "family",
    example: {
      ja: "私の家族は四人です。",
      ko: "제 가족은 네 명이에요.",
      zh: "我家有四個人。",
    },
  },
  {
    id: "5",
    isSinoCognate: false,
    japanese: {
      segments: [
        { text: "見", reading: "み" },
        { text: "る" },
      ],
    },
    korean: { hangul: "보다", romanization: ["bo", "da"] },
    zh: "看",
    en: "to see / watch",
    example: {
      ja: "映画を見るのが好きです。",
      ko: "저는 영화 보는 것을 좋아해요.",
      zh: "我喜歡看電影。",
    },
  },
];
