const fechaCatalogo = "2026-11-26";

const vivobookGo = {
  marca: "ASUS",
  modelo: "Vivobook Go 15 E1504TA",
  procesadorNombre: "Intel N150",
  ram: 8,
  disco: 256,
  tipo: "SSD",
  precio: 1399050,
  tienda: "Ktronix",
  url: "https://www.ktronix.com/computador-portatil-asus-vivobook-go-156-pulgadas-e1504ta/p/4711636576710"
};

const vivobook16 = {
  marca: "ASUS",
  modelo: "Vivobook 16 X1607CA",
  procesadorNombre: "Intel Core Ultra 5 225H",
  ram: 16,
  disco: 512,
  tipo: "SSD",
  precio: 2399050,
  tienda: "Alkosto",
  url: "https://www.alkosto.com/computador-portatil-asus-vivobook-16-pulgadas-x1607ca/p/4711636049771"
};

const expertBook = {
  marca: "ASUS",
  modelo: "ExpertBook P1503CVAY",
  procesadorNombre: "Intel Core 5 210H",
  ram: 16,
  disco: 512,
  tipo: "SSD",
  precio: 2599050,
  tienda: "Alkosto",
  url: "https://www.alkosto.com/computador-portatil-asus-expertbook-p-156-pulgadas/p/4711636788595"
};

const macBookAir = {
  marca: "Apple",
  modelo: "MacBook Air 13 pulgadas M5",
  procesadorNombre: "Apple M5",
  ram: 16,
  disco: 512,
  tipo: "SSD",
  precio: 5819010,
  tienda: "Alkosto",
  url: "https://www.alkosto.com/macbokair13m5-10c-16-512g-azc/p/195950688672"
};

const proArt = {
  marca: "ASUS",
  modelo: "ProArt P16 H7607BA OLED",
  procesadorNombre: "NVIDIA RTX Spark N1X",
  ram: 32,
  disco: 1000,
  tipo: "SSD",
  precio: 14999050,
  tienda: "Alkosto",
  url: "https://www.alkosto.com/computador-portatil-asus-proart-p16-pulgadas-h7607ba-oled/p/4711636765152"
};

const tufA15 = {
  marca: "ASUS",
  modelo: "TUF Gaming A15 FA506NCQ",
  procesadorNombre: "AMD Ryzen 7 + RTX 3050",
  ram: 16,
  disco: 512,
  tipo: "SSD",
  precio: 3399050,
  tienda: "Ktronix",
  url: "https://www.ktronix.com/computador-portatil-gamer-asus-tuf-a-156-fa506ncq-amd/p/4711636438797"
};

const tuf16 = {
  marca: "ASUS",
  modelo: "TUF Gaming 16 FX607VU",
  procesadorNombre: "Intel Core 5 210H + RTX 4050",
  ram: 16,
  disco: 1000,
  tipo: "SSD",
  precio: 4999050,
  tienda: "Ktronix",
  url: "https://www.ktronix.com/computador-portatil-gamer-asus-tuf-16-fx607vu-intel-core-5/p/4711636168007"
};

const nitroV16S = {
  marca: "Acer",
  modelo: "Nitro V16S 78HC",
  procesadorNombre: "Intel Core 7 240H + RTX 5070",
  ram: 16,
  disco: 1000,
  tipo: "SSD",
  precio: 10999000,
  tienda: "Ktronix",
  url: "https://www.ktronix.com/computador-portatil-gamer-acer-nitro-v16s-16-78hc-intel/p/4711474827685"
};

const equipos = [
  { ...vivobookGo, usos: ["Estudiar", "Oficina"] },
  { ...vivobook16, usos: ["Estudiar", "Oficina", "Diseño"] },
  { ...expertBook, usos: ["Estudiar", "Oficina", "Diseño"] },
  { ...macBookAir, usos: ["Estudiar", "Oficina", "Diseño"] },
  { ...proArt,     usos: ["Diseño"] },
  { ...tufA15,     usos: ["Juegos"] },
  { ...tuf16,      usos: ["Juegos"] },
  { ...nitroV16S,  usos: ["Juegos"] }
];