import { useQuery, UseQueryResult } from "@tanstack/react-query";
import { fetchAllPokemonNames } from "@/features/pokemon/api/pokemonApi";

export function usePokemonNames(): UseQueryResult<string[], Error> {
  return useQuery<string[], Error>({
    queryKey: ["pokemon-names"],
    queryFn: fetchAllPokemonNames,
    staleTime: Infinity,
    refetchOnWindowFocus: false,
  });
}
