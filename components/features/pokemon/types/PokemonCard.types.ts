export type PokemonListItem = {
  name: string;
  url: string; // e.g. https://pokeapi.co/api/v2/pokemon/1/
  id?: number;
  types?: string[]; // optional, when provided we skip extra fetch
};

export interface PokemonCardProps {
  pokemon: PokemonListItem;
}
