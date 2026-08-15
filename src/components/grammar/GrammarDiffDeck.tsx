import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import GrammarDiffCard from "@/components/grammar/GrammarDiffCard";
import type { GrammarDiffCardData } from "@/data/mockGrammarDiff";
import { cn } from "@/lib/utils";

interface GrammarDiffDeckProps {
  diffs: GrammarDiffCardData[];
}

const GrammarDiffDeck = ({ diffs }: GrammarDiffDeckProps) => {
  const [index, setIndex] = useState(0);
  const diff = diffs[index];

  const goNext = () => setIndex((i) => (i + 1) % diffs.length);
  const goPrev = () => setIndex((i) => (i - 1 + diffs.length) % diffs.length);

  return (
    <div className="flex flex-col items-center gap-5">
      <GrammarDiffCard
        key={diff.id}
        diff={diff}
        onSwipeNext={goNext}
        onSwipePrev={goPrev}
      />

      <div className="flex items-center gap-2">
        {diffs.map((d, i) => (
          <span
            key={d.id}
            className={cn(
              "h-1.5 w-1.5 rounded-full bg-muted-foreground/30",
              i === index && "w-4 bg-primary"
            )}
          />
        ))}
      </div>

      <div className="flex items-center gap-6 text-sm text-muted-foreground">
        <ChevronLeft className="h-4 w-4" />
        <span>左右滑動瀏覽差異卡</span>
        <ChevronRight className="h-4 w-4" />
      </div>
    </div>
  );
};

export default GrammarDiffDeck;
