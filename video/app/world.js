/** Quiénes son y qué tienen antes de que empiece la película. */
export const PASSWORD = "giftiva-local";

export const PEOPLE = {
  ana: {
    name: "Ana",
    art: "woman-curly-hair-medium",
    color: "#ffd3e0",
    profile: {
      color: "frambuesa",
      about: "Tengo medias para tres vidas",
      size_top: "M",
      size_pants: "40",
      size_shoes: "38",
    },
    birthdayIn: 5,
    likes: [
      ["Marvel", "preset:clapperboard"],
      ["Plantas", "preset:sprout"],
      ["Café", "preset:coffee"],
    ],
  },
  beto: {
    name: "Beto",
    art: "man-beard-medium-light",
    color: "#cfdcff",
    profile: { color: "azul" },
    birthdayIn: 41,
    likes: [["Básquet", null]],
  },
  caro: {
    name: "Caro",
    art: "woman-red-hair-light",
    color: "#cdeed3",
    profile: { color: "verde" },
    birthdayIn: 23,
    likes: [["Yoga", null]],
  },
  dani: {
    name: "Dani",
    art: "man-medium",
    color: "#e2d2fb",
    profile: { color: "violeta" },
    birthdayIn: 90,
    likes: [["Ajedrez", null]],
  },
};

export const PRODUCTS = {
  camera: { art: "camera", color: ["#fff0b8", "#ffc94d"] },
  plant: { art: "potted-plant", color: ["#e3f7e3", "#a9e0a4"] },
  headphones: { art: "headphone", color: ["#ffe0ea", "#ff9fbe"] },
  shoes: { art: "running-shoe", color: ["#ffe9d2", "#ffbf8a"] },
  books: { art: "books", color: ["#fff6dc", "#ffdf8f"] },
  guitar: { art: "guitar", color: ["#e4f0ff", "#9cc8ff"] },
  pottery: { art: "amphora", color: ["#efe4ff", "#c9aaff"] },
};

/** De lo más viejo a lo más nuevo: así quedan ordenados en las listas. */
export const GIFTS = [
  ["beto", "beto", "shoes", "Zapatillas", 95000, "Deportes"],
  ["caro", "caro", "guitar", "Guitarra", 180000, "Música"],
  ["ana", "ana", "books", "Saga de Tierramar", 42000, "Libros"],
  ["ana", "ana", "plant", "Una monstera", 18500, "Plantas"],
  ["ana", "ana", "headphones", "Auriculares", 89000, "Música"],
];

export const EVENTS = [
  {
    owner: "caro",
    name: "Casamiento de Caro",
    inDays: 19,
    guests: ["ana", "beto", "dani"],
  },
  {
    owner: "beto",
    name: "Asado de fin de año",
    inDays: 7,
    guests: ["ana", "caro", "dani"],
  },
];
