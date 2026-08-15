import { MessageSquare } from "lucide-react";
import AppShell from "@/components/layouts/AppShell";

const Grammar = () => {
  return (
    <AppShell className="mx-auto flex max-w-md flex-col items-center justify-center px-4 py-16 text-center">
      <MessageSquare className="mb-4 h-12 w-12 text-primary/60" />
      <h1 className="text-2xl font-semibold text-foreground">句型</h1>
      <p className="mt-2 text-base text-muted-foreground">句型頁面即將推出</p>
    </AppShell>
  );
};

export default Grammar;
