const fechaCatalogo = "2026-12-27";

const equipos = [
  {
    "marca": "Acer",
    "modelo": "Aspire Lite 15.6",
    "procesadorNombre": "AMD Ryzen 3",
    "gpu": "Integrada",
    "ram": 8,
    "disco": 256,
    "tipo": "SSD",
    "precio": 1669030,
    "tienda": "Alkosto",
    "url": "https://www.alkosto.com/computador-portatil-acer-aspire-lite-156-pulgadas-r74t-amd/p/4711721158524",
    "usos": [
      "Estudiar",
      "Oficina"
    ]
  },
  {
    "marca": "HP",
    "modelo": "15-fd1340la",
    "procesadorNombre": "Intel Core 3",
    "gpu": "Integrada",
    "ram": 8,
    "disco": 512,
    "tipo": "SSD",
    "precio": 1949000,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/73648662/laphp15-fd1340lac3-8g512gfhd15-6/73648662",
    "usos": [
      "Estudiar",
      "Oficina"
    ]
  },
  {
    "marca": "Lenovo",
    "modelo": "IdeaPad Slim 3",
    "procesadorNombre": "Intel Core i3",
    "gpu": "Integrada",
    "ram": 8,
    "disco": 512,
    "tipo": "SSD",
    "precio": 1999070,
    "tienda": "Ktronix",
    "url": "https://www.ktronix.com/computador-portatil-lenovo-ideapad-slim-3-156-pulgadas/p/198157552937",
    "usos": [
      "Estudiar",
      "Oficina"
    ]
  },
  {
    "marca": "ASUS",
    "modelo": "Vivobook 15.6 X1504MA",
    "procesadorNombre": "Intel Core 5 Serie 3",
    "gpu": "Integrada",
    "ram": 8,
    "disco": 512,
    "tipo": "SSD",
    "precio": 2149050,
    "tienda": "Alkosto",
    "url": "https://www.alkosto.com/computador-portatil-asus-vivobook-156-pulgadas-x1504ma/p/4711636625630",
    "usos": [
      "Estudiar",
      "Oficina"
    ]
  },
  {
    "marca": "HP",
    "modelo": "15\" fc0287la",
    "procesadorNombre": "AMD Ryzen 7",
    "gpu": "Integrada",
    "ram": 8,
    "disco": 512,
    "tipo": "SSD",
    "precio": 2299070,
    "tienda": "Ktronix",
    "url": "https://www.ktronix.com/computador-portatil-hp-15-pulgadas-fc0287la-amd-ryzen-7/p/199642458734",
    "usos": [
      "Estudiar",
      "Oficina",
      "Diseño"
    ]
  },
  {
    "marca": "Lenovo",
    "modelo": "IdeaPad Slim 3",
    "procesadorNombre": "Intel Core 5 13420H",
    "gpu": "Integrada",
    "ram": 24,
    "disco": 512,
    "tipo": "SSD",
    "precio": 3109900,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/150251939/portatil-ideapad-slim-3-i5-13420h-24gb-ram-512gb-ssd-15-3-fhd-green-light/150251940",
    "usos": [
      "Estudiar",
      "Oficina",
      "Diseño"
    ]
  },
  {
    "marca": "Lenovo",
    "modelo": "IdeaPad 3",
    "procesadorNombre": "AMD Ryzen 7 7735HS",
    "gpu": "Integrada",
    "ram": 24,
    "disco": 512,
    "tipo": "SSD",
    "precio": 3139900,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/153402910/portatil-lenovo-ip-3-15arp10-r7-7735hs-24-gb-512-gb-15/153402911",
    "usos": [
      "Estudiar",
      "Oficina",
      "Diseño"
    ]
  },
  {
    "marca": "HP",
    "modelo": "Victus 15",
    "procesadorNombre": "AMD Ryzen 7 7445HS",
    "gpu": "RTX 4050",
    "ram": 16,
    "disco": 512,
    "tipo": "SSD",
    "precio": 4070000,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/156842404/portatil-gamer-hp-victus-15-ryzen-7-7445hs-ram-16gb-ssd-512gb-rtx-4050-6gb/156842405",
    "usos": [
      "Juegos",
      "Diseño",
      "Oficina"
    ]
  },
  {
    "marca": "ASUS",
    "modelo": "TUF F 16 FX607VJB",
    "procesadorNombre": "Intel Core 5",
    "gpu": "RTX 3050",
    "ram": 8,
    "disco": 512,
    "tipo": "SSD",
    "precio": 4699050,
    "tienda": "Alkosto",
    "url": "https://www.alkosto.com/computador-portatil-gamer-asus-tuf-f-16-fx607vjb-intel/p/4711636573801",
    "usos": [
      "Juegos",
      "Diseño"
    ]
  },
  {
    "marca": "Lenovo",
    "modelo": "ThinkPad P16 G3",
    "procesadorNombre": "Intel Core Ultra 9",
    "gpu": "RTX PRO 4000",
    "ram": 64,
    "disco": 1000,
    "tipo": "SSD",
    "precio": 21729900,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/153421956/portatil-lenovo-thinkpad-p16-g3-ultra-9-nvidia-rtx-pro-4000/153421957",
    "usos": [
      "Diseño",
      "Oficina",
      "Juegos"
    ]
  },
  {
    "marca": "HP",
    "modelo": "Omen Max 16",
    "procesadorNombre": "Intel Core Ultra 9 290HX",
    "gpu": "RTX 5090",
    "ram": 64,
    "disco": 2000,
    "tipo": "SSD",
    "precio": 22990000,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/159074117/portatil-gamer-hp-omen-max-16-ultra-9-290HX-ram-ddr5-64gb-ssd-2tb-rtx-5090-24gb-16-2-5k/159074118",
    "usos": [
      "Juegos",
      "Diseño"
    ]
  },
  {
    "marca": "Acer",
    "modelo": "Predator Helios 18 AI",
    "procesadorNombre": "Intel Core Ultra 9 290HX",
    "gpu": "RTX 5090",
    "ram": 32,
    "disco": 2000,
    "tipo": "SSD",
    "precio": 24585000,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/158757442/portatil-gamer-predator-helios-18-ai-ultra-9-290hx-ram-32gb-ssd-2tb-rtx-5090-24gb/158757443",
    "usos": [
      "Juegos",
      "Diseño"
    ]
  }
];
