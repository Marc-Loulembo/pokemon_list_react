import PokedexWrapper from "./components/pokedex-wrapper";
import Navigation from "./components/navigation";

export default async function Home() {

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-4xl flex-col gap-10 rounded-3xl bg-white px-8 py-14 shadow-lg dark:bg-zinc-900">
        <div className="flex items-center justify-between">
          <div className="flex flex-col gap-4">
            <p className="text-sm font-semibold uppercase tracking-[0.4em] text-[var(--color-marinter)]">
              My Pokedex
            </p>
            <h1 className="text-4xl font-bold text-zinc-900 dark:text-white">
              Attrape-les tous
            </h1>
            <p className="text-base text-zinc-600 dark:text-zinc-300">
              Pokemon API 
            </p>
          </div>
          <Navigation />
        </div>
        
        <PokedexWrapper />
      </main>
    </div>
  );
}
