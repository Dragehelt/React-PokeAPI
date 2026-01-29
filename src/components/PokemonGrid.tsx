import { useState } from "react";
import type { PokemonList } from "../types/types";
import PokemonCard from "./PokemonCard";
import { usePokemons } from "../hooks/usePokemons";

function PokemonGrid() {
  const [page, setPage] = useState(1);
  const { data: pokemons, isLoading, isPending, isError } = usePokemons(page);

  if (isError) {
    <div className="flex justify-center items-center h-screen">
      <div className="bg-red-500 text-white p-4 rounded shadow-lg">
        <p className="text-xl font-bold">
          An error occurred while fetching the data.
        </p>
        <p>Please try again later</p>
      </div>
    </div>;
  }

  return (
    <div>
      <video
        autoPlay
        loop
        muted
        className="fixed top-0 left-0 w-full h-full object-cover -z-10"
      >
        <source src="videos/may_waterfall.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      {isLoading || isPending ? (
        <div className="text-center text-white h-screen">
          <h2 className="text-xl font-semibold">Loading...</h2>
          <p>Please wait while we fetch the data...</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 mx-4 pt-10 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {pokemons.results.map((pokemon: PokemonList) => (
            <PokemonCard key={pokemon.name} pokemon={pokemon} />
          ))}
        </div>
      )}
      <div className="flex justify-center py-5 space-x-4">
        <div className="flex items-center space-x-4 bg-black/40 p-2 rounded backdrop-blur border-2">
          <button
            onClick={() => setPage(page - 1)}
            disabled={page === 1}
            className="px-4 py-2 bg-green-700 text-white rounded cursor-pointer disabled:bg-gray-600 disabled:cursor-not-allowed"
          >
            Previous page
          </button>
          <p className="px-4 py-2 text-2xl font-bold text-white ">{page}</p>
          <button
            onClick={() => setPage(page + 1)}
            className="px-4 py-2 bg-green-700 text-white rounded cursor-pointer"
          >
            Next page
          </button>
        </div>
      </div>
    </div>
  );
}

export default PokemonGrid;
