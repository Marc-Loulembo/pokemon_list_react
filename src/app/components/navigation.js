'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";
import Button from "./ui/button";
import { useFavorites } from "../hooks/useFavorites";

export default function Navigation() {
  const pathname = usePathname();
  const { favorites } = useFavorites();

  return (
    <nav className="flex items-center gap-2">
      <Link href="/">
        <Button
          variant={pathname === "/" ? "primary" : "outline"}
          className="text-xs"
        >
          Liste
        </Button>
      </Link>
      <Link href="/favorites">
        <Button
          variant={pathname === "/favorites" ? "primary" : "outline"}
          className="text-xs relative"
        >
          Favoris
          {favorites.length > 0 && (
            <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
              {favorites.length}
            </span>
          )}
        </Button>
      </Link>
      <Link href="/duel">
        <Button
          variant={pathname === "/duel" ? "primary" : "outline"}
          className="text-xs"
        >
          Duel
        </Button>
      </Link>
    </nav>
  );
}


