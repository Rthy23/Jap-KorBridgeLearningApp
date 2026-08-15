import AppShell from "@/components/layouts/AppShell";
import AlignedSentence from "@/components/grammar/AlignedSentence";
import { Card, CardContent } from "@/components/ui/card";
import { mockSentence } from "@/data/mockGrammarSentence";

const Grammar = () => {
  return (
    <AppShell className="mx-auto max-w-md px-4 py-8">
      <h1 className="mb-6 text-xl font-semibold text-foreground">句型</h1>
      <Card>
        <CardContent className="pt-6">
          <AlignedSentence sentence={mockSentence} />
        </CardContent>
      </Card>
    </AppShell>
  );
};

export default Grammar;
