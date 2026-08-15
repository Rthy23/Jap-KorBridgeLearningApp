import AppShell from "@/components/layouts/AppShell";
import ReviewSession from "@/components/review/ReviewSession";
import { mockVocabulary } from "@/data/mockVocabulary";

const Review = () => {
  return (
    <AppShell className="mx-auto max-w-md px-4 py-8">
      <h1 className="mb-6 text-xl font-semibold text-foreground">今日複習</h1>
      <ReviewSession words={mockVocabulary} />
    </AppShell>
  );
};

export default Review;
