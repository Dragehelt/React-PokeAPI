import { useQuery } from "@tanstack/react-query";

export const usePokemons = (page: number) => {
  const offset = (page - 1) * 20;

  return useQuery({
    queryKey: ["pokemonList", page],
    queryFn: async () => {
      const response = await fetch(
        "https://pokeapi.co/api/v2/pokemon/?limit=20&offset=" + offset
      );
      return response.json();
    },
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
};

export const usePokemonSearch = (search: string, enabled: boolean) => {
  return useQuery({
    queryKey: ["pokemonList", search],
    enabled: enabled,
    queryFn: async () => {
      const response = await fetch(
        "https://pokeapi.co/api/v2/pokemon/" + search
      );
      if (!response.ok) {
        return response.text;
      }
      return response.json();
    },
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
};

export const usePokemon = (url: string) => {
  return useQuery({
    queryKey: ["pokemon", url],
    queryFn: async () => {
      const response = await fetch(url);
      return response.json();
    },
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
};
