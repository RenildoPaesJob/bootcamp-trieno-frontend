import {
  CalendarDays,
  ChartNoAxesColumn,
  Home,
  Sparkles,
  User,
} from "lucide-react";
import Link from "next/link";

export const BottomNav = () => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-zinc-200 bg-white pb-[env(safe-area-inset-bottom)]">
      <div className="mx-auto flex max-w-md items-center justify-between px-6 py-3">
        <Link
          href="/"
          className="flex flex-col items-center text-zinc-900"
        >
          <Home className="size-6" />
        </Link>
        <button className="flex flex-col items-center text-zinc-400">
          <CalendarDays className="size-6" />
        </button>
        <button className="-mt-7 flex size-14 items-center justify-center rounded-full bg-primary text-white shadow-lg">
          <Sparkles className="size-6" />
        </button>
        <button className="flex flex-col items-center text-zinc-400">
          <ChartNoAxesColumn className="size-6" />
        </button>
        <button className="flex flex-col items-center text-zinc-400">
          <User className="size-6" />
        </button>
      </div>
    </nav>
  );
};
