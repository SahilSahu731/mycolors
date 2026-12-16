// Hand-picked starter palettes shown on /palettes. Add or edit freely.
export const paletteMoods = [
  "Warm",
  "Cool",
  "Pastel",
  "Bold",
  "Earthy",
  "Dark",
] as const;
export type PaletteMood = (typeof paletteMoods)[number];

export const curatedPalettes: {
  name: string;
  mood: PaletteMood;
  colors: string[];
}[] = [
  { name: "Apricot hour", mood: "Warm", colors: ["#ff795b", "#f6c85f", "#d7e7a9", "#9aaaf0", "#7963cf"] },
  { name: "Terracotta table", mood: "Warm", colors: ["#7a2e1f", "#c2562f", "#e89a5f", "#f4d6a8", "#fbf3e4"] },
  { name: "Citrus market", mood: "Warm", colors: ["#ff9f1c", "#ffbf69", "#ffe8c2", "#2ec4b6", "#cbf3f0"] },
  { name: "Late summer", mood: "Warm", colors: ["#e76f51", "#f4a261", "#e9c46a", "#2a9d8f", "#264653"] },
  { name: "Glacier", mood: "Cool", colors: ["#0b2545", "#13315c", "#3e7cb1", "#8db4e2", "#eef4fb"] },
  { name: "Sea glass", mood: "Cool", colors: ["#1b4d4f", "#2f7f7a", "#6fb7a8", "#b5e2d3", "#eef8f3"] },
  { name: "Night swim", mood: "Cool", colors: ["#1d1b4b", "#3a3897", "#5f7be8", "#8fd3fe", "#e2f6ff"] },
  { name: "Lavender fields", mood: "Cool", colors: ["#3c2a66", "#6b55b0", "#a594e0", "#d8cff5", "#f6f3fd"] },
  { name: "Sorbet", mood: "Pastel", colors: ["#ffc8dd", "#ffafcc", "#bde0fe", "#a2d2ff", "#cdb4db"] },
  { name: "Morning milk", mood: "Pastel", colors: ["#fdf0d5", "#f6d6ad", "#e8c1c5", "#c6def1", "#dbe7c9"] },
  { name: "Mint condition", mood: "Pastel", colors: ["#d8f3dc", "#b7e4c7", "#95d5b2", "#f1f7b5", "#fde2e4"] },
  { name: "Cloud nine", mood: "Pastel", colors: ["#e4c1f9", "#f6c6ea", "#fcf6bd", "#d0f4de", "#a9def9"] },
  { name: "Pop art", mood: "Bold", colors: ["#ff006e", "#fb5607", "#ffbe0b", "#3a86ff", "#8338ec"] },
  { name: "Signal", mood: "Bold", colors: ["#111111", "#e63946", "#f1faee", "#457b9d", "#1d3557"] },
  { name: "Electric garden", mood: "Bold", colors: ["#06d6a0", "#118ab2", "#073b4c", "#ffd166", "#ef476f"] },
  { name: "Arcade", mood: "Bold", colors: ["#f72585", "#7209b7", "#3a0ca3", "#4361ee", "#4cc9f0"] },
  { name: "Olive grove", mood: "Earthy", colors: ["#283618", "#606c38", "#dda15e", "#bc6c25", "#fefae0"] },
  { name: "Desert clay", mood: "Earthy", colors: ["#5e3023", "#895737", "#c08552", "#dab49d", "#f3e9dc"] },
  { name: "Forest floor", mood: "Earthy", colors: ["#2d3a2e", "#4f6d4a", "#8a9a5b", "#c9b98a", "#efe6d2"] },
  { name: "Stone & sage", mood: "Earthy", colors: ["#3f4238", "#6b705c", "#a5a58d", "#b7b7a4", "#ddbea9"] },
  { name: "Midnight studio", mood: "Dark", colors: ["#0d0d12", "#1f1f2e", "#3d3d5c", "#9d8df1", "#f2f2f7"] },
  { name: "Ember", mood: "Dark", colors: ["#120d0b", "#2b1a15", "#6b2d1f", "#d9541e", "#f5c26b"] },
  { name: "Deep forest", mood: "Dark", colors: ["#081c15", "#1b4332", "#2d6a4f", "#52b788", "#d8f3dc"] },
  { name: "Ink & gold", mood: "Dark", colors: ["#0f1626", "#1c2541", "#3a506b", "#c9a227", "#f5f1e3"] },
];
