import { NavLink } from "react-router-dom";
import { BookOpen, Home, MessageSquare, User } from "lucide-react";
import { cn } from "@/lib/utils";

interface NavItem {
  to: string;
  label: string;
  icon: typeof Home;
  end?: boolean;
}

const navItems: NavItem[] = [
  { to: "/", label: "首頁", icon: Home, end: true },
  { to: "/vocabulary", label: "詞彙", icon: BookOpen },
  { to: "/grammar", label: "句型", icon: MessageSquare },
  { to: "/profile", label: "我的", icon: User },
];

const BottomNav = () => {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-card shadow-[0_-4px_20px_-8px_hsl(var(--primary)/0.15)]">
      <div className="mx-auto flex max-w-md items-stretch justify-around px-2 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))]">
        {navItems.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              cn(
                "flex min-h-[44px] flex-1 flex-col items-center justify-center gap-1 rounded-md py-1 text-muted-foreground transition-colors hover:text-foreground",
                isActive && "text-primary"
              )
            }
          >
            <Icon className="h-5 w-5" />
            <span className="text-xs font-medium">{label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
};

export default BottomNav;
