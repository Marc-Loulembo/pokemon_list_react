const API_URL = "https://pokeapi.co/api/v2/pokemon";
const SPECIES_API_URL = "https://pokeapi.co/api/v2/pokemon-species";
const EVOLUTION_API_URL = "https://pokeapi.co/api/v2/evolution-chain";

async function request(endpoint = "", fetchOptions = {}) {
  const response = await fetch(`${API_URL}${endpoint}`, {
    ...fetchOptions,
    cache: "no-store",
  });

  if (!response.ok) {
    const error = new Error(`Erreur HTTP ${response.status}: ${response.statusText}`);
    error.status = response.status;
    error.statusText = response.statusText;
    
    try {
      const errorData = await response.json();
      error.details = errorData;
    } catch {}
    
    throw error;
  }

  return response.json();
}

export async function fetchPokemon(identifier) {
  if (!identifier) {
    throw new Error("Un identifiant ou nom de Pokémon est requis");
  }

  try {
    return await request(`/${identifier}`);
  } catch (error) {
    if (error.status === 404) {
      console.error(`Pokémon "${identifier}" introuvable`);
    } else if (error.status === 429) {
      console.error("Trop de requêtes, veuillez patienter");
    } else {
      console.error("Erreur lors de la récupération d'un Pokémon:", error);
    }
    throw error;
  }
}

export async function fetchPokemonWithRetry(identifier, maxRetries = 3) {
  for (let attempt = 0; attempt < maxRetries; attempt++) {
    try {
      return await fetchPokemon(identifier);
    } catch (error) {
      const isLastAttempt = attempt === maxRetries - 1;
      const isRetryableError = error.status === 500 || error.status === 429;
      
      if (isRetryableError && !isLastAttempt) {
        const delay = 1000 * Math.pow(2, attempt);
        console.log(`Retry ${attempt + 1}/${maxRetries} pour ${identifier} dans ${delay}ms`);
        await new Promise(resolve => setTimeout(resolve, delay));
        continue;
      }
      
      throw error;
    }
  }
}

export async function fetchPokemonList({ limit = 9, offset = 0 } = {}) {
  const searchParams = new URLSearchParams({
    limit: String(limit),
    offset: String(offset),
  });

  try {
    return await request(`?${searchParams.toString()}`);
  } catch (error) {
    console.error("Erreur lors de la récupération de la liste des Pokémon:", error);
    throw error;
  }
}

async function requestSpecies(endpoint = "", fetchOptions = {}) {
  const response = await fetch(`${SPECIES_API_URL}${endpoint}`, {
    ...fetchOptions,
    cache: "no-store",
  });

  if (!response.ok) {
    const error = new Error(`Erreur HTTP ${response.status}: ${response.statusText}`);
    error.status = response.status;
    error.statusText = response.statusText;
    throw error;
  }

  return response.json();
}

async function requestEvolution(endpoint = "", fetchOptions = {}) {
  const response = await fetch(`${EVOLUTION_API_URL}${endpoint}`, {
    ...fetchOptions,
    cache: "no-store",
  });

  if (!response.ok) {
    const error = new Error(`Erreur HTTP ${response.status}: ${response.statusText}`);
    error.status = response.status;
    error.statusText = response.statusText;
    throw error;
  }

  return response.json();
}

export async function fetchPokemonSpecies(identifier) {
  try {
    return await requestSpecies(`/${identifier}`);
  } catch (error) {
    console.error("Erreur lors de la récupération de la species:", error);
    throw error;
  }
}

export async function fetchEvolutionChain(chainId) {
  try {
    return await requestEvolution(`/${chainId}`);
  } catch (error) {
    console.error("Erreur lors de la récupération de la chaîne d'évolution:", error);
    throw error;
  }
}