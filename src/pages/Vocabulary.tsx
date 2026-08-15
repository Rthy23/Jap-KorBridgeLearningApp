import AppShell from "@/components/layouts/AppShell";
import VocabCardDeck from "@/components/vocabulary/VocabCardDeck";
import { mockVocabulary } from "@/data/mockVocabulary";

const Vocabulary = () => {
  return (
    <AppShell className="mx-auto max-w-md px-4 py-8">
      <h1 className="mb-6 text-xl font-semibold text-foreground">詞彙</h1>
      <VocabCardDeck words={mockVocabulary} />
    </AppShell>
  );
};

export default Vocabulary;
