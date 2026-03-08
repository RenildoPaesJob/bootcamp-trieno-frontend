import { authClient } from "@/_lib/auth-client";
import { getHome } from "@/_lib/fetch-generated";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import dayjs from "dayjs";

export default async function Home() {
	const session = await authClient.getSession({
		fetchOptions: {
			headers: await headers(),
		}
	});

	if (!session?.data?.user) {
		redirect("/auth");
	}

	const data = await getHome(dayjs().format("YYYY-MM-DD"));

	console.log('🚀 ~ Home ~ data:', data)

	return (
		<div className="flex min-h-screen items-center justify-center bg-background">
			<p className="text-foreground">Bem-vindo, {session?.data?.user?.name}!</p>
		</div>
	);
}
