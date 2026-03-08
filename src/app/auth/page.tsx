"use client";

import { useRouter } from "next/navigation";
import Image from "next/image";

import { authClient } from "@/_lib/auth-client";
import { Button } from "@/components/ui/button";
import { GoogleIcon } from "@/components/icons/google-icon";

export default function AuthPage() {
	const router = useRouter();
	const { data: session, isPending } = authClient.useSession();

	if (isPending) {
		return null;
	}

	if (session) {
		router?.replace("/");
		return null;
	}

	const handleGoogleSignIn = () => {
		authClient.signIn.social({
			provider: "google",
			callbackURL: process.env.NEXT_PUBLIC_BASE_URL,
		});
	};

	return (
		<div className="dark flex min-h-screen flex-col bg-background">
			<header className="px-6 py-4">
				<span className="text-sm text-muted-foreground">Login</span>
			</header>

			<div className="flex flex-1 flex-col items-center">
				<h1 className="mb-4 text-2xl font-bold tracking-tight text-foreground">
					FIT.AI
				</h1>

				<div className="relative w-full max-w-md aspect-square">
					<Image
						src="/login-hero.jpg"
						alt="Atleta treinando"
						fill
						className="object-cover"
						priority
					/>
				</div>

				<div className="flex w-full max-w-md flex-1 flex-col items-center justify-between rounded-t-3xl bg-primary px-6 pt-10 pb-6">
					<div className="flex flex-col items-center gap-8">
						<h2 className="text-center text-2xl font-bold leading-tight text-primary-foreground">
							O app que vai{"\n"}transformar a forma{"\n"}como
							você treina.
						</h2>

						<Button
							variant="secondary"
							size="lg"
							className="h-12 w-full max-w-xs gap-3 rounded-full text-sm font-medium"
							onClick={handleGoogleSignIn}
						>
							<GoogleIcon className="size-5" />
							Fazer login com Google
						</Button>
					</div>

					<p className="mt-8 text-center text-xs text-primary-foreground/60">
						©2026 Copyright FIT.AI. Todos os direitos reservados.
					</p>
				</div>
			</div>
		</div>
	);
}
