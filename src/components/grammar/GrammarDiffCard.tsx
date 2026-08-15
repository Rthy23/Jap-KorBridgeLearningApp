import { animate, motion, useMotionValue, useTransform } from "framer-motion";
import { AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";
import type { GrammarDiffCardData } from "@/data/mockGrammarDiff";

interface GrammarDiffCardProps {
  diff: GrammarDiffCardData;
  onSwipeNext: () => void;
  onSwipePrev: () => void;
  className?: string;
}

const SWIPE_THRESHOLD = 100;
const SWIPE_VELOCITY = 500;

const GrammarDiffCard = ({
  diff,
  onSwipeNext,
  onSwipePrev,
  className,
}: GrammarDiffCardProps) => {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-300, 0, 300], [-10, 0, 10]);
  const cardOpacity = useTransform(x, [-300, -150, 0, 150, 300], [0, 1, 1, 1, 0]);

  const handleDragEnd = (
    _: unknown,
    info: { offset: { x: number }; velocity: { x: number } }
  ) => {
    const shouldGoPrev =
      info.offset.x > SWIPE_THRESHOLD || info.velocity.x > SWIPE_VELOCITY;
    const shouldGoNext =
      info.offset.x < -SWIPE_THRESHOLD || info.velocity.x < -SWIPE_VELOCITY;

    if (shouldGoPrev) {
      animate(x, 600, { type: "spring", stiffness: 300, damping: 30, onComplete: onSwipePrev });
    } else if (shouldGoNext) {
      animate(x, -600, { type: "spring", stiffness: 300, damping: 30, onComplete: onSwipeNext });
    } else {
      animate(x, 0, { type: "spring", stiffness: 400, damping: 30 });
    }
  };

  return (
    <motion.div
      style={{ x, rotate, opacity: cardOpacity }}
      drag="x"
      dragElastic={0.6}
      dragConstraints={{ left: 0, right: 0 }}
      onDragEnd={handleDragEnd}
      whileTap={{ cursor: "grabbing" }}
      className={cn(
        "w-full max-w-sm cursor-grab touch-none select-none rounded-2xl border border-border bg-card p-6 shadow-lg",
        className
      )}
    >
      <h3 className="text-center text-lg font-semibold text-foreground">
        {diff.title}
      </h3>

      <div className="mt-5 grid grid-cols-2 gap-3">
        {/* Japanese rule */}
        <div className="rounded-lg border border-accentJp/30 bg-accentJp/5 p-3">
          <p className="mb-2 text-xs font-semibold text-accentJp">日語規則</p>
          <p className="text-sm leading-relaxed text-foreground">{diff.japanese.rule}</p>
          <p className="mt-3 rounded-md bg-card px-2 py-1.5 text-base font-medium leading-snug text-foreground shadow-sm">
            {diff.japanese.example}
          </p>
        </div>

        {/* Korean rule */}
        <div className="rounded-lg border border-accentKr/30 bg-accentKr/5 p-3">
          <p className="mb-2 text-xs font-semibold text-accentKr">韓語規則</p>
          <p className="text-sm leading-relaxed text-foreground">{diff.korean.rule}</p>
          <p className="mt-3 rounded-md bg-card px-2 py-1.5 text-base font-medium leading-snug text-foreground shadow-sm">
            {diff.korean.example}
          </p>
        </div>
      </div>

      <div className="mt-4 flex gap-3 rounded-xl border border-accentGold/40 bg-accentGold/10 p-4">
        <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-accentGold" />
        <div>
          <p className="mb-1 text-sm font-semibold text-accentGold-foreground">
            關鍵差異
          </p>
          <p className="text-sm leading-relaxed text-foreground/90">
            {diff.keyDifference}
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default GrammarDiffCard;
