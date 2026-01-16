import { useQuery, UseQueryResult } from "@tanstack/react-query";
import { fetchPokemonDetail } from "@/features/pokemon/api/pokemonApi";
import { Pokemon } from "@/features/pokemon/types/pokemon";

export function usePokemonDetail(
  name: string,
): UseQueryResult<Pokemon | null, Error> {
  return useQuery<Pokemon | null, Error>({
    queryKey: ["pokemon-detail", name],
    queryFn: () => fetchPokemonDetail(name),
    enabled: Boolean(name),
    staleTime: 60 * 1000,
    refetchOnWindowFocus: false,
  });
}
