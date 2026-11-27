const avatarColours = [
  "#b91c1c",
  "#c2410c",
  "#a16207",
  "#15803d",
  "#0f766e",
  "#1d4ed8",
  "#6d28d9",
  "#be185d",
];

const largestHash = 2147483647;

export function initialsFromName(name: string) {
  const words = name.trim().split(/\s+/).filter(Boolean);
  return words
    .slice(0, 2)
    .map((word) => Array.from(word)[0].toUpperCase())
    .join("");
}

function avatarColourFromName(name: string) {
  const normalisedName = name.trim().toLowerCase();
  let hash = 0;

  for (const character of normalisedName) {
    hash = (hash * 31 + (character.codePointAt(0) ?? 0)) % largestHash;
  }

  return avatarColours[hash % avatarColours.length];
}

export function avatarColour(name: string, savedColour?: string | null) {
  const trimmedColour = savedColour?.trim() ?? "";
  const isHexColour = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(trimmedColour);
  return isHexColour ? trimmedColour : avatarColourFromName(name);
}

export function isLightColour(hexColour: string) {
  const digits = hexColour.slice(1);
  const fullDigits = digits.length === 3 ? Array.from(digits, (digit) => digit + digit).join("") : digits;
  const [red, green, blue] = [0, 2, 4].map((start) => parseInt(fullDigits.slice(start, start + 2), 16));
  const perceivedBrightness = (red * 299 + green * 587 + blue * 114) / 1000;
  return perceivedBrightness > 150;
}
