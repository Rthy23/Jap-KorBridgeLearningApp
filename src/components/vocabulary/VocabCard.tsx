import { useRef, useState } from "react";
import { animate, motion, useMotionValue, useTransform } from "framer-motion";
import { ArrowLeftRight, Volume2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import type { VocabWord } from "@/data/mockVocabulary";

interface VocabCardProps {
  word: VocabWord;
  onSwipeNext: () => void;
  onSwipePrev: () => void;
  className?: string;
}

const SWIPE_THRESHOLD = 100;
const SWIPE_VELOCITY = 500;
const TAP_TOLERANCE = 6;

const VocabCard = ({ word, onSwipeNext, onSwipePrev, className }: VocabCardProps) => {
  const [flipped, setFlipped] = useState(false);
  const dragDistance = useRef(0);

  const x = useMotionValue(0);
  const rotate = useTransform(x, [-300, 0, 300], [-18, 0, 18]);
  const cardOpacity = useTransform(x, [-300, -150, 0, 150, 300], [0, 1, 1, 1, 0]);

  const handleDragStart = () => {
    dragDistance.current = 0;
  };

  const handleDrag = (_: unknown, info: { offset: { x: number } }) => {
    dragDistance.current = Math.max(dragDistance.current, Math.abs(info.offset.x));
  };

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

  const handleCardClick = () => {
    if (dragDistance.current < TAP_TOLERANCE) {
      setFlipped((prev) => !prev);
    }
  };

  const stopPropagation = (e: React.SyntheticEvent) => e.stopPropagation();

  return (
    <motion.div
      style={{ x, rotate, opacity: cardOpacity }}
      drag="x"
      dragElastic={0.6}
      dragConstraints={{ left: 0, right: 0 }}
      onDragStart={handleDragStart}
      onDrag={handleDrag}
      onDragEnd={handleDragEnd}
      onClick={handleCardClick}
      whileTap={{ cursor: "grabbing" }}
      className={cn(
        "relative h-[440px] w-full max-w-sm cursor-grab touch-none select-none [perspective:1200px]",
        className
      )}
    >
      <motion.div
        className="relative h-full w-full [transform-style:preserve-3d]"
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.5, ease: "easeInOut" }}
      >
        {/* Front face */}
        <div className="absolute inset-0 flex flex-col rounded-2xl border border-border bg-card p-6 shadow-lg [backface-visibility:hidden]">
          <div className="h-7">
            {word.isSinoCognate && (
              <Badge className="bg-accentGold px-3 py-1 text-xs font-semibold text-accentGold-foreground hover:bg-accentGold">
                漢字詞
              </Badge>
            )}
          </div>

          <div className="flex flex-1 items-center justify-center gap-3 px-1">
            {/* Japanese column */}
            <div className="flex-1 text-center">
              <p className="mb-3 text-xs font-medium text-accentJp">日本語</p>
              <p className="text-3xl font-semibold leading-[2.6] text-foreground">
                {word.japanese.segments.map((segment, i) =>
                  segment.reading ? (
                    <ruby key={i}>
                      {segment.text}
                      <rt className="text-xs font-normal text-muted-foreground">
                        {segment.reading}
                      </rt>
                    </ruby>
                  ) : (
                    <span key={i}>{segment.text}</span>
                  )
                )}
              </p>
            </div>

            <ArrowLeftRight className="h-5 w-5 shrink-0 text-primary" />

            {/* Korean column */}
            <div className="flex-1 text-center">
              <p className="mb-3 text-xs font-medium text-accentKr">한국어</p>
              <p className="text-3xl font-semibold text-foreground">{word.korean.hangul}</p>
              <p className="mt-2 text-lg text-muted-foreground">
                {word.korean.romanization}
              </p>
            </div>
          </div>

          <div className="space-y-1 text-center">
            <p className="text-sm text-muted-foreground/80">{word.zh}</p>
            <p className="text-sm text-muted-foreground/80">{word.en}</p>
          </div>

          <button
            type="button"
            aria-label="播放發音"
            onPointerDown={stopPropagation}
            onClick={(e) => {
              stopPropagation(e);
              // TODO: wire up real pronunciation playback
            }}
            className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-muted text-muted-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
          >
            <Volume2 className="h-5 w-5" />
          </button>
        </div>

        {/* Back face */}
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 rounded-2xl border border-border bg-card p-6 text-center shadow-lg [backface-visibility:hidden] [transform:rotateY(180deg)]">
          <p className="text-xs font-medium text-muted-foreground">例句</p>
          <div className="space-y-3">
            <p className="text-lg font-medium leading-relaxed text-foreground">
              {word.example.ja}
            </p>
            <p className="text-lg font-medium leading-relaxed text-accentKr">
              {word.example.ko}
            </p>
          </div>
          <p className="text-sm text-muted-foreground/80">{word.example.zh}</p>
          <p className="mt-2 text-xs text-muted-foreground">點擊卡片返回</p>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default VocabCard;
