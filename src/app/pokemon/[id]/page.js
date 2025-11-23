import PokemonDetailPage from "../../page/pokemon-detail";

export default async function Page({ params }) {
  const { id } = await params;
  return <PokemonDetailPage pokemonId={id} />;
}

