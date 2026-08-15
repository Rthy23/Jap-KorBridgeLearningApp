import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import BottomNav from "@/components/BottomNav";

interface AppShellProps {
  children: ReactNode;
  className?: string;
}

const AppShell = ({ children, className }: AppShellProps) => {
  return (
    <div className={cn("min-h-screen bg-background pb-24", className)}>
      {children}
      <BottomNav />
    </div>
  );
};

export default AppShell;
