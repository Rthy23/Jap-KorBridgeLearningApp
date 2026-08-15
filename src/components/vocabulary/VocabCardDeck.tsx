import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import VocabCard from "@/components/vocabulary/VocabCard";
import type { VocabWord } from "@/data/mockVocabulary";
import { cn } from "@/lib/utils";

interface VocabCardDeckProps {
  words: VocabWord[];
}

const VocabCardDeck = ({ words }: VocabCardDeckProps) => {
  const [index, setIndex] = useState(0);
  const word = words[index];

  const goNext = () => setIndex((i) => (i + 1) % words.length);
  const goPrev = () => setIndex((i) => (i - 1 + words.length) % words.length);

  return (
    <div className="flex flex-col items-center gap-5">
      <VocabCard key={word.id} word={word} onSwipeNext={goNext} onSwipePrev={goPrev} />

      <div className="flex items-center gap-2">
        {words.map((w, i) => (
          <span
            key={w.id}
            className={cn(
              "h-1.5 w-1.5 rounded-full bg-muted-foreground/30",
              i === index && "w-4 bg-primary"
            )}
          />
        ))}
      </div>

      <div className="flex items-center gap-6 text-sm text-muted-foreground">
        <ChevronLeft className="h-4 w-4" />
        <span>左右滑動或點擊卡片翻面</span>
        <ChevronRight className="h-4 w-4" />
      </div>
    </div>
  );
};

export default VocabCardDeck;
