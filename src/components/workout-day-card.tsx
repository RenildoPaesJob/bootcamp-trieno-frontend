import { Calendar, Clock, Dumbbell } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const WEEK_DAY_LABELS: Record<string, string> = {
  MONDAY: "SEGUNDA",
  TUESDAY: "TERÇA",
  WEDNESDAY: "QUARTA",
  THURSDAY: "QUINTA",
  FRIDAY: "SEXTA",
  SATURDAY: "SÁBADO",
  SUNDAY: "DOMINGO",
};

interface WorkoutDayCardProps {
  id: string;
  workoutPlanId: string;
  name: string;
  weekDay: string;
  estimatedDurationInSeconds: number;
  coverImageUrl: string | null;
  exercisesCount: number;
  href?: string;
}

export const WorkoutDayCard = ({
  name,
  weekDay,
  estimatedDurationInSeconds,
  coverImageUrl,
  exercisesCount,
  href = "#",
}: WorkoutDayCardProps) => {
  const durationInMinutes = Math.round(estimatedDurationInSeconds / 60);
  const weekDayLabel = WEEK_DAY_LABELS[weekDay] ?? weekDay;

  return (
    <Link href={href} className="block">
      <div className="relative h-52 overflow-hidden rounded-2xl">
        {coverImageUrl ? (
          <Image
            src={coverImageUrl}
            alt={name}
            fill
            className="object-cover"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-zinc-800 to-zinc-950" />
        )}
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 flex h-full flex-col justify-between p-5">
          <div className="flex w-fit items-center gap-1.5 rounded-full bg-zinc-800/80 px-3 py-1.5 text-xs font-medium text-white">
            <Calendar className="size-3.5" />
            {weekDayLabel}
          </div>
          <div>
            <h3 className="text-2xl font-bold text-white">{name}</h3>
            <div className="mt-1 flex items-center gap-3 text-sm text-zinc-300">
              <span className="flex items-center gap-1">
                <Clock className="size-3.5" />
                {durationInMinutes}min
              </span>
              <span className="flex items-center gap-1">
                <Dumbbell className="size-3.5" />
                {exercisesCount} exercícios
              </span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};
