import type { PokemonList } from "./../types/types";
import { usePokemon } from "../hooks/usePokemons";

function PokemonCard({ pokemon }: { pokemon: PokemonList }) {
  const {
    data: specificPokemon,
    isLoading,
    isError,
    isPending,
  } = usePokemon(pokemon.url);

  if (isError) {
    return <div>Error</div>;
  }

  if (isLoading || isPending) {
    return <div>Loading specific pokemon...</div>;
  }

  return (
    <div className="flex flex-col justify-centerborder-black border-2 rounded-xl shadow-xl bg-black/40 backdrop-blur">
      <img
        src={specificPokemon.sprites.other["official-artwork"].front_default}
        alt={specificPokemon.name}
      />
      <h3 className="text-white text-2xl font-bold text-center mb-2">
        {specificPokemon.name.toUpperCase()}
      </h3>
    </div>
  );
}

export default PokemonCard;
