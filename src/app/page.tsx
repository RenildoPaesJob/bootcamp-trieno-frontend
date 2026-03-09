import { authClient } from "@/_lib/auth-client";
import { getHome } from "@/_lib/fetch-generated";
import { BottomNav } from "@/components/bottom-nav";
import { ConsistencySection } from "@/components/consistency-section";
import { HeroSection } from "@/components/hero-section";
import { WorkoutDayCard } from "@/components/workout-day-card";
import dayjs from "dayjs";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export default async function Home() {
	const session = await authClient.getSession({
		fetchOptions: {
			headers: await headers(),
		},
	});

	if (!session?.data?.user) {
		redirect("/auth");
	}

	const today = dayjs().format("YYYY-MM-DD");
	const response = await getHome(today);

	console.log('🚀 ~ Home ~ response:', response)


	if (response.status !== 200) {
		return (
			<div className="flex min-h-screen items-center justify-center bg-background">
				<p className="text-muted-foreground">
					Nenhum plano de treino ativo encontrado.
				</p>
			</div>
		);
	}

	const { todayWorkoutDay, consistencyByDay, workoutStreak } = response.data;

	return (
		<div className="min-h-screen bg-background pb-24">
			<HeroSection userName={session.data.user.name} />

			<div className="mt-6 space-y-6">
				<ConsistencySection
					consistencyByDay={consistencyByDay}
					workoutStreak={workoutStreak}
					currentDate={today}
				/>

				<section className="px-6">
					<div className="flex items-center justify-between">
						<h2 className="text-lg font-bold text-zinc-900">Treino de Hoje</h2>
						<button className="text-sm font-medium text-primary">
							Ver treinos
						</button>
					</div>
					<div className="mt-3">
						{todayWorkoutDay ? (
							<WorkoutDayCard
								id={todayWorkoutDay.id}
								workoutPlanId={todayWorkoutDay.workoutPlanId}
								name={todayWorkoutDay.name}
								weekDay={todayWorkoutDay.weekDay}
								estimatedDurationInSeconds={
									todayWorkoutDay.estimatedDurationInSeconds
								}
								coverImageUrl={todayWorkoutDay.coverImageUrl}
								exercisesCount={todayWorkoutDay.exercisesCount}
								href="#"
							/>
						) : (
							<div className="flex h-52 items-center justify-center rounded-2xl border border-zinc-200 bg-zinc-50">
								<p className="text-sm text-muted-foreground">
									Nenhum treino programado para hoje.
								</p>
							</div>
						)}
					</div>
				</section>
			</div>

			<BottomNav />
		</div>
	);
}
