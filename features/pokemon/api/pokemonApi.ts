import { graphqlClient } from "@/lib/graphql/client";
import {
  GET_POKEMON_LIST,
  SEARCH_POKEMON,
  GET_POKEMON_DETAIL,
  GET_ALL_POKEMON_NAMES,
} from "@/features/pokemon/api/pokemonQueries";
import {
  Pokemon,
  PokemonStat,
  PokemonDetailResponse,
  PokemonListResponse,
  PokemonNamesResponse,
} from "@/features/pokemon/types/pokemon";

export interface FetchPokemonListParams {
  limit: number;
  offset: number;
}

export async function fetchPokemonList(
  params: FetchPokemonListParams,
): Promise<Pokemon[]> {
  const { limit, offset } = params;
  const data = await graphqlClient.request<PokemonListResponse>(
    GET_POKEMON_LIST,
    { limit, offset },
  );

  return data.pokemon_v2_pokemon.map((pokemon) => {
    const types = pokemon.pokemon_v2_pokemontypes.map((t) => ({
      name: t.pokemon_v2_type.name,
    }));

    const sprite = pokemon.pokemon_v2_pokemonsprites[0] ?? null;

    const stats: PokemonStat[] = [];

    return {
      id: pokemon.id,
      name: pokemon.name,
      height: pokemon.height,
      weight: pokemon.weight,
      types,
      stats,
      sprite,
    };
  });
}

export async function searchPokemonByName(name: string): Promise<Pokemon[]> {
  const data = await graphqlClient.request<PokemonListResponse>(
    SEARCH_POKEMON,
    { name: `%${name.toLowerCase()}%` },
  );

  return data.pokemon_v2_pokemon.map((pokemon) => {
    const types = pokemon.pokemon_v2_pokemontypes.map((t) => ({
      name: t.pokemon_v2_type.name,
    }));

    const sprite = pokemon.pokemon_v2_pokemonsprites[0] ?? null;

    const stats: PokemonStat[] = [];

    return {
      id: pokemon.id,
      name: pokemon.name,
      height: pokemon.height,
      weight: pokemon.weight,
      types,
      stats,
      sprite,
    };
  });
}

export async function fetchPokemonDetail(name: string): Promise<Pokemon | null> {
  const data = await graphqlClient.request<PokemonDetailResponse>(
    GET_POKEMON_DETAIL,
    { name },
  );

  const pokemon = data.pokemon_v2_pokemon[0];
  if (!pokemon) {
    return null;
  }

  const types = pokemon.pokemon_v2_pokemontypes.map((t) => ({
    name: t.pokemon_v2_type.name,
  }));

  const stats = pokemon.pokemon_v2_pokemonstats.map((stat) => ({
    name: stat.pokemon_v2_stat.name,
    base_stat: stat.base_stat,
  }));

  const sprite = pokemon.pokemon_v2_pokemonsprites[0] ?? null;

  return {
    id: pokemon.id,
    name: pokemon.name,
    height: pokemon.height,
    weight: pokemon.weight,
    types,
    stats,
    sprite,
  };
}

export async function fetchAllPokemonNames(): Promise<string[]> {
  const data = await graphqlClient.request<PokemonNamesResponse>(
    GET_ALL_POKEMON_NAMES,
  );

  return data.pokemon_v2_pokemon.map((pokemon) => pokemon.name);
}
