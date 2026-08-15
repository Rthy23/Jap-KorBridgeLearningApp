import { BookOpen, ChevronRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import AppShell from "@/components/layouts/AppShell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const Index = () => {
  return (
    <AppShell className="mx-auto max-w-md px-4 py-6">
      <header className="mb-6 flex items-center justify-between">
        <div>
          <p className="text-sm text-muted-foreground">你好，歡迎回來</p>
          <h1 className="text-xl font-semibold text-foreground">日語橋接韓語</h1>
        </div>
        <Sparkles className="h-6 w-6 text-primary" />
      </header>

      <section className="space-y-6">
        <Card className="border-primary/10 bg-muted/40">
          <CardHeader className="pb-2">
            <p className="text-sm font-medium text-muted-foreground">
              今日待複習
            </p>
            <CardTitle className="text-sm font-medium text-muted-foreground">
              詞彙
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="flex items-baseline gap-2">
              <span className="text-5xl font-bold tabular-nums text-primary">
                12
              </span>
              <span className="text-lg text-muted-foreground">個詞彙</span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Badge className="bg-accentJp px-4 py-1.5 text-lg font-semibold text-accentJp-foreground">
                日本語
              </Badge>
              <Badge className="bg-accentKr px-4 py-1.5 text-lg font-semibold text-accentKr-foreground">
                한국어
              </Badge>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-3">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <BookOpen className="h-4 w-4" />
            <span>上次學到：日常問候語</span>
          </div>
          <Button asChild size="lg" className="w-full text-base font-semibold">
            <Link to="/review">
              繼續學習
              <ChevronRight className="h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>
    </AppShell>
  );
};

export default Index;
