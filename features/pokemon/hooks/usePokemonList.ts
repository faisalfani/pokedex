import { useQuery, type UseQueryResult } from "@tanstack/react-query";
import {
  fetchPokemonList,
  FetchPokemonListParams,
  searchPokemonByName,
} from "@/features/pokemon/api/pokemonApi";
import { Pokemon } from "@/features/pokemon/types/pokemon";

export function usePokemonListPage(
  params: FetchPokemonListParams,
  enabled: boolean,
): UseQueryResult<Pokemon[], Error> {
  const { limit, offset } = params;

  return useQuery<Pokemon[], Error, Pokemon[], [string, number, number]>({
    queryKey: ["pokemon-list", limit, offset],
    queryFn: () => fetchPokemonList({ limit, offset }),
    enabled,
    staleTime: 60 * 1000,
    refetchOnWindowFocus: false,
  });
}

export function usePokemonSearchList(
  name: string,
  enabled: boolean,
): UseQueryResult<Pokemon[], Error> {
  return useQuery<Pokemon[], Error, Pokemon[], [string, string]>({
    queryKey: ["pokemon-search", name],
    queryFn: () => searchPokemonByName(name),
    enabled,
    staleTime: 60 * 1000,
    refetchOnWindowFocus: false,
  });
}
