// Index para imagens (Assets)
// Padrão: exporta um objeto Images com chaves em camelCase.

const assetNames = [
  "T-Shirt Cordeiro capa.jpg",
  "T-Shirt Cordeiro close.jpg",
  "T-Shirt Cordeiro estampa.jpg",
  "T-Shirt Cordeiro female.jpg",
  "T-Shirt Cordeiro frente  black.jpg",
  "T-Shirt gola alta Jesus black and white color.jpg",
  "T-Shirt gola alta Jesus capa.jpg",
  "T-Shirt gola alta Jesus logo.jpg",
  "T-Shirt Jesus Oversize capa.jpg",
  "T-Shirt Jesus Oversize close.jpg",
  "T-Shirt Jesus Oversize estampa male.jpg",
  "T-Shirt Jesus Saves black and white capa.jpg",
  "T-Shirt Jesus Saves black and white color.jpg",
  "T-Shirt Ovelha capa.jpg",
  "T-Shirt Ovelha female.jpg",
  "T-Shirt Ovelha male.jpg",
];

const toKey = (filename) => {
  const sanitized = filename
    .replace(/\.[^/.]+$/, "")
    .replace(/[^a-zA-Z0-9]+/g, " ")
    .trim()
    .split(" ")
    .map((word, i) => (i === 0 ? word.toLowerCase() : word[0].toUpperCase() + word.slice(1).toLowerCase()))
    .join("");

  return sanitized;
};

export const Images = Object.fromEntries(
  assetNames.map((name) => {
    const key = toKey(name);
    const url = new URL(`./${name}`, import.meta.url).href;
    return [key, url];
  })
);

export default Images;
