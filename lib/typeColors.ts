const KNOWN_TYPES = [
  "normal",
  "fire",
  "water",
  "electric",
  "grass",
  "ice",
  "fighting",
  "poison",
  "ground",
  "flying",
  "psychic",
  "bug",
  "rock",
  "ghost",
  "dragon",
  "dark",
  "steel",
  "fairy",
] as const;

type KnownType = (typeof KNOWN_TYPES)[number];

function normalizeType(type: string): KnownType {
  const lower = type.toLowerCase();
  return (KNOWN_TYPES as readonly string[]).includes(lower)
    ? (lower as KnownType)
    : "normal";
}

export function getTypeColor(type: string) {
  const key = normalizeType(type);
  return `type-${key}`;
}

export function getTypeHeaderBg(type: string) {
  const key = normalizeType(type);
  return `type-header-${key}`;
}
