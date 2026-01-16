export interface PokemonType {
  name: string;
}

export interface PokemonSprite {
  sprites: {
    front_default: string | null;
    other?: {
      official_artwork?: {
        front_default?: string | null;
      } | null;
    } | null;
  } | null;
}

export interface PokemonStat {
  name: string;
  base_stat: number;
}

export interface Pokemon {
  id: number;
  name: string;
  height: number;
  weight: number;
  types: PokemonType[];
  stats: PokemonStat[];
  sprite: PokemonSprite | null;
}

export interface PokemonListResponse {
  pokemon_v2_pokemon: Array<{
    id: number;
    name: string;
    height: number;
    weight: number;
    pokemon_v2_pokemontypes: Array<{
      pokemon_v2_type: {
        name: string;
      };
    }>;
    pokemon_v2_pokemonsprites: Array<PokemonSprite>;
  }>;
}

export interface PokemonDetailResponse {
  pokemon_v2_pokemon: Array<{
    id: number;
    name: string;
    height: number;
    weight: number;
    pokemon_v2_pokemontypes: Array<{
      pokemon_v2_type: {
        name: string;
      };
    }>;
    pokemon_v2_pokemonstats: Array<{
      base_stat: number;
      pokemon_v2_stat: {
        name: string;
      };
    }>;
    pokemon_v2_pokemonsprites: Array<PokemonSprite>;
  }>;
}

export interface PokemonNamesResponse {
  pokemon_v2_pokemon: Array<{
    name: string;
  }>;
}
