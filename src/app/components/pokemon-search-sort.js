'use client';

import Button from './ui/button';

const POKEMON_TYPES = [
  'Tous',
  'Normal',
  'Fire',
  'Water',
  'Electric',
  'Grass',
  'Ice',
  'Fighting',
  'Poison',
  'Ground',
  'Flying',
  'Psychic',
  'Bug',
  'Rock',
  'Ghost',
  'Dragon',
  'Dark',
  'Steel',
  'Fairy',
];

export default function PokemonSearchSort({ 
  onSearch, 
  onSort, 
  onTypeFilter,
  searchValue, 
  sortValue,
  typeFilterValue 
}) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="flex-1">
          <input
            type="text"
            placeholder="Rechercher un Pokémon..."
            value={searchValue}
            onChange={(e) => onSearch(e.target.value)}
            className="w-full rounded-full border border-zinc-200 bg-white px-4 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-[var(--color-marinter)] focus:outline-none dark:border-zinc-700 dark:bg-zinc-800 dark:text-white dark:placeholder:text-zinc-500"
          />
        </div>
        <div className="flex-1 sm:flex-none">
          <select
            value={typeFilterValue}
            onChange={(e) => onTypeFilter(e.target.value)}
            className="w-full rounded-full border border-zinc-200 bg-white px-4 py-2 text-sm text-zinc-900 focus:border-[var(--color-marinter)] focus:outline-none dark:border-zinc-700 dark:bg-zinc-800 dark:text-white"
          >
            {POKEMON_TYPES.map((type) => (
              <option key={type} value={type === 'Tous' ? '' : type}>
                {type === 'Tous' ? 'Tous les types' : type}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="flex gap-2">
        <Button
          variant={sortValue === 'id' ? 'primary' : 'outline'}
          onClick={() => onSort('id')}
          className="text-xs"
        >
          Par ID
        </Button>
        <Button
          variant={sortValue === 'name-asc' ? 'primary' : 'outline'}
          onClick={() => onSort('name-asc')}
          className="text-xs"
        >
          A→Z
        </Button>
        <Button
          variant={sortValue === 'name-desc' ? 'primary' : 'outline'}
          onClick={() => onSort('name-desc')}
          className="text-xs"
        >
          Z→A
        </Button>
      </div>
    </div>
  );
}

