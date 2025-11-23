const FALLBACK_SPRITE = "/next.svg";

export function capitalize(value = "") {
  return value ? value.charAt(0).toUpperCase() + value.slice(1) : "";
}

export function formatStatLabel(statName = "") {
  if (!statName) return "";
  if (statName === "hp") return "HP";
  return statName.replace(/-/g, " ").toUpperCase();
}

export function getOfficialSprite(sprites) {
  return (
    sprites?.other?.["official-artwork"]?.front_default ||
    sprites?.front_default ||
    FALLBACK_SPRITE
  );
}

const TYPE_COLORS = {
  normal: "#A8A77A",
  fire: "#EE8130",
  water: "#6390F0",
  electric: "#F7D02C",
  grass: "#7AC74C",
  ice: "#96D9D6",
  fighting: "#C22E28",
  poison: "#A33EA1",
  ground: "#E2BF65",
  flying: "#A98FF3",
  psychic: "#F95587",
  bug: "#A6B91A",
  rock: "#B6A136",
  ghost: "#735797",
  dragon: "#6F35FC",
  dark: "#705746",
  steel: "#B7B7CE",
  fairy: "#D685AD",
};

export function getTypeColor(typeName = "") {
  return TYPE_COLORS[typeName.toLowerCase()] || "var(--color-marinter)";
}

export function formatPokemonData(pokemon) {
  if (!pokemon) {
    return null;
  }

  return {
    id: String(pokemon.id),
    name: capitalize(pokemon.name),
    sprite: getOfficialSprite(pokemon.sprites),
    types: pokemon.types.map(({ type }) => capitalize(type.name)),
    height: (pokemon.height / 10).toFixed(1),
    weight: (pokemon.weight / 10).toFixed(1),
    stats: pokemon.stats.map(({ stat, base_stat }) => ({
      id: stat.name,
      label: formatStatLabel(stat.name),
      value: base_stat,
    })),
    moves: pokemon.moves?.map(({ move }) => capitalize(move.name)) || [],
  };
}

export function extractEvolutionChain(chain) {
  if (!chain) return [];
  
  const evolutions = [];
  
  function traverseChain(chainLink) {
    if (!chainLink || !chainLink.species) return;
    
    evolutions.push(chainLink.species.name);
    
    if (chainLink.evolves_to && chainLink.evolves_to.length > 0) {
      chainLink.evolves_to.forEach(evolution => {
        traverseChain(evolution);
      });
    }
  }
  
  traverseChain(chain);
  return evolutions;
}

