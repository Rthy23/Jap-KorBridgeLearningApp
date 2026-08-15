import AppShell from "@/components/layouts/AppShell";
import AlignedSentence from "@/components/grammar/AlignedSentence";
import GrammarDiffDeck from "@/components/grammar/GrammarDiffDeck";
import { Card, CardContent } from "@/components/ui/card";
import { mockSentence } from "@/data/mockGrammarSentence";
import { mockGrammarDiffs } from "@/data/mockGrammarDiff";

const Grammar = () => {
  return (
    <AppShell className="mx-auto max-w-md px-4 py-8">
      <h1 className="mb-6 text-xl font-semibold text-foreground">句型</h1>

      <Card className="mb-8">
        <CardContent className="pt-6">
          <AlignedSentence sentence={mockSentence} />
        </CardContent>
      </Card>

      <h2 className="mb-4 text-base font-semibold text-foreground">
        日韓文法差異
      </h2>
      <GrammarDiffDeck diffs={mockGrammarDiffs} />
    </AppShell>
  );
};

export default Grammar;
