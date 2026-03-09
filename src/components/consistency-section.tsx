import { Flame } from "lucide-react";
import dayjs from "dayjs";

const WEEK_DAY_LABELS = ["S", "T", "Q", "Q", "S", "S", "D"];

interface ConsistencyDay {
  date: string;
  workoutDayCompleted: boolean;
  workoutDayStarted: boolean;
}

interface ConsistencySectionProps {
  consistencyByDay: Record<
    string,
    {
      workoutDayCompleted: boolean;
      workoutDayStarted: boolean;
    }
  >;
  workoutStreak: number;
  currentDate: string;
}

export const ConsistencySection = ({
  consistencyByDay,
  workoutStreak,
  currentDate,
}: ConsistencySectionProps) => {
  const today = dayjs(currentDate);
  const todayStr = today.format("YYYY-MM-DD");

  // Sort dates and reorder Monday to Sunday
  const sortedDates = Object.keys(consistencyByDay).sort();
  const days: ConsistencyDay[] = sortedDates.map((date) => ({
    date,
    ...consistencyByDay[date],
  }));

  // Reorder: move Sunday (first, day 0) to end → Monday-Sunday
  const sundayEntry = days.find(
    (d) => dayjs(d.date).day() === 0,
  );
  const weekDays = [
    ...days.filter((d) => dayjs(d.date).day() !== 0),
    ...(sundayEntry ? [sundayEntry] : []),
  ];

  // Sort by day of week (1=Mon, 2=Tue, ..., 0=Sun at end)
  weekDays.sort((a, b) => {
    const dayA = dayjs(a.date).day() || 7;
    const dayB = dayjs(b.date).day() || 7;
    return dayA - dayB;
  });

  return (
    <section className="px-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-zinc-900">Consistência</h2>
        <button className="text-sm font-medium text-primary">
          Ver histórico
        </button>
      </div>
      <div className="mt-3 flex items-center gap-3">
        <div className="flex flex-1 items-center justify-between rounded-xl border border-zinc-100 bg-white p-3 shadow-sm">
          {weekDays.map((day, index) => {
            const isToday = day.date === todayStr;
            const isCompleted = day.workoutDayCompleted;
            const isStarted = day.workoutDayStarted;

            return (
              <div
                key={day.date}
                className="flex flex-col items-center gap-1.5"
              >
                <div
                  className={`flex size-8 items-center justify-center rounded-lg ${
                    isCompleted
                      ? "bg-primary"
                      : isStarted
                        ? "bg-primary/40"
                        : isToday
                          ? "border-2 border-zinc-300 bg-white"
                          : "border border-zinc-200 bg-white"
                  }`}
                />
                <span className="text-xs text-zinc-400">
                  {WEEK_DAY_LABELS[index]}
                </span>
              </div>
            );
          })}
        </div>
        <div className="flex flex-col items-center justify-center rounded-xl bg-orange-50 px-4 py-3">
          <div className="flex items-center gap-1">
            <Flame className="size-5 text-orange-500" />
            <span className="text-lg font-bold text-zinc-900">
              {workoutStreak}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
