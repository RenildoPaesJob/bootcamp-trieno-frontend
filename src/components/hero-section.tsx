import Image from "next/image";

interface HeroSectionProps {
  userName: string;
}

export const HeroSection = ({ userName }: HeroSectionProps) => {
  return (
    <section className="relative h-72 overflow-hidden rounded-b-3xl">
      <Image
        src="/login-hero2.jpg"
        alt="Hero"
        fill
        className="object-cover"
        priority
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20" />
      <div className="relative z-10 flex h-full flex-col justify-between p-6">
        <h1 className="text-lg font-bold text-white">FIT.AI</h1>
        <div className="flex items-end justify-between">
          <div>
            <p className="text-2xl font-bold text-white">Olá, {userName}</p>
            <p className="text-sm text-zinc-300">Bora treinar hoje?</p>
          </div>
          <button className="rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-white">
            Bora!
          </button>
        </div>
      </div>
    </section>
  );
};
