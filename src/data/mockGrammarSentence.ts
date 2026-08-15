export type GrammarRole = "subject" | "object" | "verb" | "particle";

export interface AlignedToken {
  id: string;
  ja: string;
  ko: string;
  role: GrammarRole;
}

export interface AlignedSentenceData {
  id: string;
  tokens: AlignedToken[];
  zh: string;
  en: string;
}

export const mockSentence: AlignedSentenceData = {
  id: "s1",
  tokens: [
    { id: "t1", ja: "私", ko: "저", role: "subject" },
    { id: "t2", ja: "は", ko: "는", role: "particle" },
    { id: "t3", ja: "学校", ko: "학교", role: "object" },
    { id: "t4", ja: "に", ko: "에", role: "particle" },
    { id: "t5", ja: "行きます", ko: "갑니다", role: "verb" },
  ],
  zh: "我去學校",
  en: "I go to school",
};
