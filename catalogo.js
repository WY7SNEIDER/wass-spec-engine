const fechaCatalogo = "2026-12-18";

const equipos = [
  {
    "marca": "HP",
    "modelo": "Portátil 14",
    "procesadorNombre": "AMD Athlon Silver 7120U",
    "ram": 8,
    "disco": 512,
    "tipo": "SSD",
    "precio": 1249900,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/154548462/portatil-hp-14-amd-athlon-silver-7120u-8gb-lpddr5-ssd-512gb-pcie-copilot-color-dorado/154548463",
    "usos": [
      "Estudiar",
      "Oficina"
    ]
  },
  {
    "marca": "ASUS",
    "modelo": "Vivobook 15.6",
    "procesadorNombre": "Intel Core 5 Serie 3",
    "ram": 8,
    "disco": 512,
    "tipo": "SSD",
    "precio": 1799050,
    "tienda": "Alkosto",
    "url": "https://www.alkosto.com/computador-portatil-asus-vivobook-156-pulgadas-x1504ma/p/4711636625630",
    "usos": [
      "Estudiar",
      "Oficina"
    ]
  },
  {
    "marca": "ASUS",
    "modelo": "Vivobook 14",
    "procesadorNombre": "Intel Core 5 120U",
    "ram": 8,
    "disco": 512,
    "tipo": "SSD",
    "precio": 1699990,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/156926256/portatil-asus-vivobook-14-intel-core-5-120u-ram-8gb-ssd-512gb-led-fhd-14/156926257",
    "usos": [
      "Estudiar",
      "Oficina"
    ]
  },
  {
    "marca": "HP",
    "modelo": "Portátil 15",
    "procesadorNombre": "Intel Core 3",
    "ram": 8,
    "disco": 512,
    "tipo": "SSD",
    "precio": 1909900,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/73648662/laphp15-fd1340lac3-8g512gfhd15-6/73648662",
    "usos": [
      "Estudiar",
      "Oficina"
    ]
  },
  {
    "marca": "LENOVO",
    "modelo": "Ideapad Slim 3",
    "procesadorNombre": "Intel Core 5",
    "ram": 8,
    "disco": 512,
    "tipo": "SSD",
    "precio": 2099070,
    "tienda": "Alkosto",
    "url": "https://www.alkosto.com/computador-portatil-lenovo-ideapad-slim-3-14-pulgadas-oled/p/199276486547",
    "usos": [
      "Estudiar",
      "Oficina"
    ]
  },
  {
    "marca": "HP",
    "modelo": "Portátil 15",
    "procesadorNombre": "Intel Core 5",
    "ram": 8,
    "disco": 512,
    "tipo": "SSD",
    "precio": 2099070,
    "tienda": "Alkosto",
    "url": "https://www.alkosto.com/computador-portatil-hp-15-pulgadas-fd1151la-tactil-intel/p/826581474418",
    "usos": [
      "Estudiar",
      "Oficina"
    ]
  },
  {
    "marca": "HP",
    "modelo": "Portátil 15",
    "procesadorNombre": "AMD Ryzen 7",
    "ram": 8,
    "disco": 512,
    "tipo": "SSD",
    "precio": 2199070,
    "tienda": "Alkosto",
    "url": "https://www.alkosto.com/computador-portatil-hp-15-pulgadas-fc0287la-amd-ryzen-7/p/199642458734",
    "usos": [
      "Estudiar",
      "Oficina",
      "Diseño"
    ]
  },
  {
    "marca": "HP",
    "modelo": "Portátil 15.6",
    "procesadorNombre": "AMD Ryzen 7 7730U",
    "ram": 16,
    "disco": 512,
    "tipo": "SSD",
    "precio": 2199990,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/127619966/portatil-hp-amd-ryzen-7-7730u-ssd-512gb-ram-16gb-led-15-6-full-hd/127619968",
    "usos": [
      "Estudiar",
      "Oficina",
      "Diseño"
    ]
  },
  {
    "marca": "LENOVO",
    "modelo": "Ideapad Slim 3",
    "procesadorNombre": "Intel Core Ultra 5",
    "ram": 16,
    "disco": 512,
    "tipo": "SSD",
    "precio": 2418070,
    "tienda": "Alkosto",
    "url": "https://www.alkosto.com/computador-portatil-lenovo-ideapad-slim-3-14-pulgadas-oled/p/199276692870",
    "usos": [
      "Estudiar",
      "Oficina",
      "Diseño"
    ]
  },
  {
    "marca": "LENOVO",
    "modelo": "Ideapad Slim 3",
    "procesadorNombre": "Intel Core i5 13420H",
    "ram": 24,
    "disco": 512,
    "tipo": "SSD",
    "precio": 2563900,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/150251939/portatil-ideapad-slim-3-i5-13420h-24gb-ram-512gb-ssd-15-3-fhd-green-light/150251940",
    "usos": [
      "Estudiar",
      "Oficina",
      "Diseño"
    ]
  },
  {
    "marca": "LENOVO",
    "modelo": "IdeaPad 3",
    "procesadorNombre": "AMD Ryzen 7 7735HS",
    "ram": 24,
    "disco": 512,
    "tipo": "SSD",
    "precio": 2999900,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/153402910/portatil-lenovo-ip-3-15arp10-r7-7735hs-24-gb-512-gb-15/153402911",
    "usos": [
      "Estudiar",
      "Oficina",
      "Diseño",
      "Juegos"
    ]
  },
  {
    "marca": "HP",
    "modelo": "Victus 15",
    "procesadorNombre": "AMD Ryzen 7 7445HS",
    "ram": 16,
    "disco": 512,
    "tipo": "SSD",
    "precio": 3888000,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/156842404/portatil-gamer-hp-victus-15-ryzen-7-7445hs-ram-16gb-ssd-512gb-rtx-4050-6gb/156842405",
    "usos": [
      "Diseño",
      "Juegos"
    ]
  },
  {
    "marca": "GIGABYTE",
    "modelo": "Gaming A16",
    "procesadorNombre": "Intel Core i7 13620H",
    "ram": 16,
    "disco": 1000,
    "tipo": "SSD",
    "precio": 4752000,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/158757958/portatil-gamer-gigabyte-gaming-a16-core-i7-13620h-ram-16gb-ssd-1tb-rtx-5060-8gb/158757962",
    "usos": [
      "Diseño",
      "Juegos"
    ]
  },
  {
    "marca": "ACER",
    "modelo": "TravelMate 15.6",
    "procesadorNombre": "Intel Core Ultra 7",
    "ram": 16,
    "disco": 512,
    "tipo": "SSD",
    "precio": 5299030,
    "tienda": "Alkosto",
    "url": "https://www.alkosto.com/computador-portatil-acer-travelmate-156-pulgadas-76z2/p/4711474972996",
    "usos": [
      "Oficina",
      "Diseño"
    ]
  },
  {
    "marca": "ASUS",
    "modelo": "Rog G16",
    "procesadorNombre": "AMD Ryzen 9 9955HX",
    "ram": 32,
    "disco": 1000,
    "tipo": "SSD",
    "precio": 7739000,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/156108301/portatil-gamer-asus-rog-g14-ryzen-9-9955hx-ram-32gb-ssd-1tb-rtx-5060-16-wuxga-165hz/156108302",
    "usos": [
      "Diseño",
      "Juegos"
    ]
  },
  {
    "marca": "GIGABYTE",
    "modelo": "Aourus Master 16",
    "procesadorNombre": "Intel Core Ultra 9 275HX",
    "ram": 64,
    "disco": 2000,
    "tipo": "SSD",
    "precio": 22440000,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/158759323/portatil-gamer-gigabyte-aourus-master-16-ultra-9-275hx-ram-64gb-ssd-2tb-rtx-5090-24gb/158759324",
    "usos": [
      "Diseño",
      "Juegos"
    ]
  },
  {
    "marca": "HP",
    "modelo": "Omen Max 16",
    "procesadorNombre": "Intel Core Ultra 9 290HX",
    "ram": 64,
    "disco": 2000,
    "tipo": "SSD",
    "precio": 22990000,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/159074117/portatil-gamer-hp-omen-max-16-ultra-9-290HX-ram-ddr5-64gb-ssd-2tb-rtx-5090-24gb-16-2-5k/159074118",
    "usos": [
      "Diseño",
      "Juegos"
    ]
  },
  {
    "marca": "ACER",
    "modelo": "Predator Helios 18 AI",
    "procesadorNombre": "Intel Core Ultra 9 290HX",
    "ram": 32,
    "disco": 2000,
    "tipo": "SSD",
    "precio": 24585000,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/158757442/portatil-gamer-predator-helios-18-ai-ultra-9-290hx-ram-32gb-ssd-2tb-rtx-5090-24gb/158757443",
    "usos": [
      "Diseño",
      "Juegos"
    ]
  }
];
