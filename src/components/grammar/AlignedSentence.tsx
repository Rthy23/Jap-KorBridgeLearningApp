import { cn } from "@/lib/utils";
import type { AlignedSentenceData, GrammarRole } from "@/data/mockGrammarSentence";

interface RoleStyle {
  label: string;
  border: string;
  text: string;
  bg: string;
  swatch: string;
}

const roleStyles: Record<GrammarRole, RoleStyle> = {
  subject: {
    label: "主詞",
    border: "border-roleSubject",
    text: "text-foreground",
    bg: "bg-card",
    swatch: "border-roleSubject",
  },
  object: {
    label: "受詞",
    border: "border-roleObject",
    text: "text-foreground",
    bg: "bg-card",
    swatch: "border-roleObject",
  },
  verb: {
    label: "動詞",
    border: "border-roleVerb",
    text: "text-foreground",
    bg: "bg-card",
    swatch: "border-roleVerb",
  },
  particle: {
    label: "助詞",
    border: "border-dashed border-roleParticle",
    text: "text-muted-foreground",
    bg: "bg-muted/40",
    swatch: "border-dashed border-roleParticle",
  },
};

const roleOrder: GrammarRole[] = ["subject", "object", "verb", "particle"];

interface AlignedSentenceProps {
  sentence: AlignedSentenceData;
  className?: string;
}

const AlignedSentence = ({ sentence, className }: AlignedSentenceProps) => {
  return (
    <div className={cn("w-full", className)}>
      {/* Legend */}
      <div className="mb-4 flex flex-wrap items-center gap-3">
        {roleOrder.map((role) => (
          <div key={role} className="flex items-center gap-1.5">
            <span
              className={cn(
                "h-3 w-3 rounded-sm border-2",
                roleStyles[role].swatch
              )}
            />
            <span className="text-xs text-muted-foreground">
              {roleStyles[role].label}
            </span>
          </div>
        ))}
      </div>

      {/* Aligned token grid */}
      <div className="overflow-x-auto pb-2">
        <div className="flex min-w-max gap-2.5 px-1">
          {sentence.tokens.map((token) => {
            const style = roleStyles[token.role];
            return (
              <div key={token.id} className="flex flex-col items-center gap-2">
                <div
                  className={cn(
                    "flex min-w-[3.25rem] items-center justify-center rounded-lg border-2 px-3 py-2.5 text-lg font-semibold",
                    style.border,
                    style.text,
                    style.bg
                  )}
                >
                  {token.ja}
                </div>
                <div
                  className={cn(
                    "flex min-w-[3.25rem] items-center justify-center rounded-lg border-2 px-3 py-2.5 text-lg font-semibold",
                    style.border,
                    style.text,
                    style.bg
                  )}
                >
                  {token.ko}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Sentence-level translations */}
      <div className="mt-4 space-y-1 border-t border-border pt-4 text-center">
        <p className="text-base text-foreground">{sentence.zh}</p>
        <p className="text-sm text-muted-foreground">{sentence.en}</p>
      </div>
    </div>
  );
};

export default AlignedSentence;
