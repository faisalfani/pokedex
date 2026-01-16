import { gql } from 'graphql-request';

export const GET_POKEMON_LIST = gql`
  query GetPokemonList($limit: Int!, $offset: Int!) {
    pokemon_v2_pokemon(limit: $limit, offset: $offset, order_by: { id: asc }) {
      id
      name
      pokemon_v2_pokemontypes {
        pokemon_v2_type {
          name
        }
      }
      pokemon_v2_pokemonsprites {
        sprites
      }
    }
  }
`;

export const SEARCH_POKEMON = gql`
  query SearchPokemon($name: String!) {
    pokemon_v2_pokemon(where: { name: { _ilike: $name } }, limit: 20) {
      id
      name
      pokemon_v2_pokemontypes {
        pokemon_v2_type {
          name
        }
      }
      pokemon_v2_pokemonsprites {
        sprites
      }
    }
  }
`;

export const GET_POKEMON_DETAIL = gql`
  query GetPokemonDetail($name: String!) {
    pokemon_v2_pokemon(where: { name: { _eq: $name } }) {
      id
      name
      height
      weight
      pokemon_v2_pokemontypes {
        pokemon_v2_type {
          name
        }
      }
      pokemon_v2_pokemonstats {
        base_stat
        pokemon_v2_stat {
          name
        }
      }
      pokemon_v2_pokemonsprites {
        sprites
      }
    }
  }
`;

export const GET_ALL_POKEMON_NAMES = gql`
  query GetAllPokemonNames {
    pokemon_v2_pokemon(order_by: { id: asc }) {
      name
    }
  }
`;

export interface PokemonType {
  pokemon_v2_type: {
    name: string;
  };
}

export interface PokemonSprite {
  sprites: Record<string, unknown>;
}

export interface PokemonStat {
  base_stat: number;
  pokemon_v2_stat: {
    name: string;
  };
}

export interface Pokemon {
  id: number;
  name: string;
  height?: number;
  weight?: number;
  pokemon_v2_pokemontypes: PokemonType[];
  pokemon_v2_pokemonsprites: PokemonSprite[];
  pokemon_v2_pokemonstats?: PokemonStat[];
}

export interface PokemonListResponse {
  pokemon_v2_pokemon: Pokemon[];
}

export interface PokemonDetailResponse {
  pokemon_v2_pokemon: Pokemon[];
}

export interface PokemonNamesResponse {
  pokemon_v2_pokemon: { name: string }[];
}
