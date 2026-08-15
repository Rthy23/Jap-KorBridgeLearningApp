import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Frown, RotateCcw, XCircle, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import type { VocabWord } from "@/data/mockVocabulary";

interface ReviewSessionProps {
  words: VocabWord[];
}

type Rating = "forgot" | "hard" | "good" | "easy";

const ratingConfig: {
  key: Rating;
  label: string;
  icon: typeof XCircle;
  variant: "destructive" | "hard" | "good" | "easy";
}[] = [
  { key: "forgot", label: "忘記了", icon: XCircle, variant: "destructive" },
  { key: "hard", label: "有點難", icon: Frown, variant: "hard" },
  { key: "good", label: "還記得", icon: Check, variant: "good" },
  { key: "easy", label: "太簡單", icon: Zap, variant: "easy" },
];

const ReviewSession = ({ words }: ReviewSessionProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);

  const total = words.length;
  const isComplete = currentIndex >= total;
  const word = !isComplete ? words[currentIndex] : null;

  const handleRate = (_rating: Rating) => {
    // TODO: send review rating to spaced-repetition API
    setShowAnswer(false);
    setCurrentIndex((i) => i + 1);
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setShowAnswer(false);
  };

  if (isComplete) {
    return (
      <div className="flex flex-col items-center gap-4 py-16 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-ratingGood/15">
          <Check className="h-8 w-8 text-ratingGood" />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-foreground">本次複習已完成</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            共複習了 {total} 個詞彙
          </p>
        </div>
        <Button variant="outline" className="mt-2 gap-2" onClick={handleRestart}>
          <RotateCcw className="h-4 w-4" />
          重新開始
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Progress */}
      <div>
        <div className="mb-2 flex items-center justify-between text-sm text-muted-foreground">
          <span>本次複習</span>
          <span className="font-medium text-foreground">
            {currentIndex + 1}/{total}
          </span>
        </div>
        <Progress value={(currentIndex / total) * 100} />
      </div>

      {/* Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={word!.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.2 }}
          className="flex min-h-[320px] flex-col items-center justify-center gap-6 rounded-2xl border border-border bg-card p-6 text-center shadow-lg"
        >
          <p className="text-2xl font-medium leading-[2.4] text-muted-foreground">
            {word!.japanese.segments.map((segment, i) =>
              segment.reading ? (
                <ruby key={i}>
                  {segment.text}
                  <rt className="text-sm font-normal text-muted-foreground">
                    {segment.reading}
                  </rt>
                </ruby>
              ) : (
                <span key={i}>{segment.text}</span>
              )
            )}
          </p>

          {!showAnswer ? (
            <Button size="lg" onClick={() => setShowAnswer(true)}>
              顯示答案
            </Button>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className="flex flex-col items-center gap-2 border-t border-border pt-5"
            >
              <p className="text-5xl font-bold text-accentKr">
                {word!.korean.hangul}
              </p>
              <p className="text-lg tracking-wide text-muted-foreground">
                {word!.korean.romanization.join(" ")}
              </p>
              <p className="mt-2 text-sm text-muted-foreground/80">{word!.zh}</p>
              <p className="text-sm text-muted-foreground/80">{word!.en}</p>
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Self-assessment ratings */}
      {showAnswer && (
        <div className="grid grid-cols-4 gap-2">
          {ratingConfig.map(({ key, label, icon: Icon, variant }) => (
            <Button
              key={key}
              variant={variant}
              className="flex h-auto flex-col gap-1.5 py-3 text-xs font-medium"
              onClick={() => handleRate(key)}
            >
              <Icon className="h-4 w-4" />
              {label}
            </Button>
          ))}
        </div>
      )}
    </div>
  );
};

export default ReviewSession;
