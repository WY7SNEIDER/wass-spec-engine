const fechaCatalogo = "2026-12-20";

const equipos = [
  {
    "marca": "ACER",
    "modelo": "ASPIRE LITE 15.6\" R74T",
    "procesadorNombre": "AMD Ryzen 3",
    "gpu": "Integrada",
    "ram": 8,
    "disco": 256,
    "tipo": "SSD",
    "precio": 1669030,
    "tienda": "Ktronix",
    "url": "https://www.ktronix.com/computador-portatil-acer-aspire-lite-156-pulgadas-r74t-amd/p/4711721158524",
    "usos": [
      "Estudiar",
      "Oficina"
    ]
  },
  {
    "marca": "ACER",
    "modelo": "Aspire",
    "procesadorNombre": "Intel Core 3",
    "gpu": "Integrada",
    "ram": 8,
    "disco": 512,
    "tipo": "SSD",
    "precio": 1629000,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/73581704/port-14-wuxga-c3-30lc-8gb-512gb/73581704",
    "usos": [
      "Estudiar",
      "Oficina"
    ]
  },
  {
    "marca": "HP",
    "modelo": "15\" fd0131la Táctil",
    "procesadorNombre": "Intel Core i3",
    "gpu": "Integrada",
    "ram": 8,
    "disco": 512,
    "tipo": "SSD",
    "precio": 1849070,
    "tienda": "Alkosto",
    "url": "https://www.alkosto.com/computador-portatil-hp-15-pulgadas-fd0131la-tactil-intel/p/198990787213",
    "usos": [
      "Estudiar",
      "Oficina"
    ]
  },
  {
    "marca": "ASUS",
    "modelo": "Vivobook 14",
    "procesadorNombre": "Intel Core 5 120U",
    "gpu": "Integrada",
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
    "marca": "ACER",
    "modelo": "ASPIRE LITE 15.6\" R0T1",
    "procesadorNombre": "AMD Ryzen 5",
    "gpu": "Integrada",
    "ram": 8,
    "disco": 512,
    "tipo": "SSD",
    "precio": 1899030,
    "tienda": "Alkosto",
    "url": "https://www.alkosto.com/computador-portatil-acer-aspire-lite-156-pulgadas-r0t1-amd/p/4711721158463",
    "usos": [
      "Estudiar",
      "Oficina"
    ]
  },
  {
    "marca": "ASUS",
    "modelo": "Vivobook 15.6\" X1504MA",
    "procesadorNombre": "Intel Core 5 Serie 3",
    "gpu": "Integrada",
    "ram": 8,
    "disco": 512,
    "tipo": "SSD",
    "precio": 1999050,
    "tienda": "Ktronix",
    "url": "https://www.ktronix.com/computador-portatil-asus-vivobook-156-pulgadas-x1504ma/p/4711636625630",
    "usos": [
      "Estudiar",
      "Oficina"
    ]
  },
  {
    "marca": "HP",
    "modelo": "15.6” Full HD",
    "procesadorNombre": "AMD Ryzen 7 7730U",
    "gpu": "Integrada",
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
    "marca": "HP",
    "modelo": "15\" fd1151la Táctil",
    "procesadorNombre": "Intel Core 5",
    "gpu": "Integrada",
    "ram": 8,
    "disco": 512,
    "tipo": "SSD",
    "precio": 2299070,
    "tienda": "Alkosto",
    "url": "https://www.alkosto.com/computador-portatil-hp-15-pulgadas-fd1151la-tactil-intel/p/826581474418",
    "usos": [
      "Estudiar",
      "Oficina"
    ]
  },
  {
    "marca": "LENOVO",
    "modelo": "Ideapad Slim 3",
    "procesadorNombre": "Intel Core 5 13420H",
    "gpu": "Integrada",
    "ram": 24,
    "disco": 512,
    "tipo": "SSD",
    "precio": 2729900,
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
    "gpu": "Integrada",
    "ram": 24,
    "disco": 512,
    "tipo": "SSD",
    "precio": 2999900,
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
    "modelo": "VICTUS 15",
    "procesadorNombre": "AMD Ryzen 7 7445HS",
    "gpu": "RTX 4050",
    "ram": 16,
    "disco": 512,
    "tipo": "SSD",
    "precio": 3888000,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/156842404/portatil-gamer-hp-victus-15-ryzen-7-7445hs-ram-16gb-ssd-512gb-rtx-4050-6gb/156842405",
    "usos": [
      "Juegos",
      "Diseño"
    ]
  },
  {
    "marca": "GIGABYTE",
    "modelo": "GAMING A16",
    "procesadorNombre": "Intel Core i7 13620H",
    "gpu": "RTX 5060",
    "ram": 16,
    "disco": 1000,
    "tipo": "SSD",
    "precio": 4752000,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/158757958/portatil-gamer-gigabyte-gaming-a16-core-i7-13620h-ram-16gb-ssd-1tb-rtx-5060-8gb/158757962",
    "usos": [
      "Juegos",
      "Diseño"
    ]
  },
  {
    "marca": "ACER",
    "modelo": "TravelMate 15.6\" 76Z2",
    "procesadorNombre": "Intel Core Ultra 7",
    "gpu": "Integrada",
    "ram": 16,
    "disco": 512,
    "tipo": "SSD",
    "precio": 5499030,
    "tienda": "Alkosto",
    "url": "https://www.alkosto.com/computador-portatil-acer-travelmate-156-pulgadas-76z2/p/4711474972996",
    "usos": [
      "Oficina",
      "Diseño"
    ]
  },
  {
    "marca": "LENOVO",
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
      "Oficina"
    ]
  },
  {
    "marca": "GIGABYTE",
    "modelo": "AOURUS MASTER 16",
    "procesadorNombre": "Intel Core Ultra 9 275HX",
    "gpu": "RTX 5090",
    "ram": 64,
    "disco": 2000,
    "tipo": "SSD",
    "precio": 22440000,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/158759323/portatil-gamer-gigabyte-aourus-master-16-ultra-9-275hx-ram-64gb-ssd-2tb-rtx-5090-24gb/158759324",
    "usos": [
      "Juegos",
      "Diseño"
    ]
  },
  {
    "marca": "HP",
    "modelo": "OMEN MAX 16",
    "procesadorNombre": "Intel Core Ultra 9 290HX",
    "gpu": "RTX 5090",
    "ram": 64,
    "disco": 2000,
    "tipo": "SSD",
    "precio": 22990000,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/159074117/portatil-gamer-hp-omen-max-16-ultra-9-290hx-ram-ddr5-64gb-ssd-2tb-rtx-5090-24gb-16-2-5k/159074118",
    "usos": [
      "Juegos",
      "Diseño"
    ]
  },
  {
    "marca": "ACER",
    "modelo": "PREDATOR HELIOS 18 AI",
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
  },
  {
    "marca": "MICROSOFT",
    "modelo": "Surface Laptop Ultra para Negocios",
    "procesadorNombre": "Intel Core Ultra",
    "gpu": "Integrada",
    "ram": 64,
    "disco": 2000,
    "tipo": "SSD",
    "precio": 24700900,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/160257230/microsoft-15-surface-laptop-ultra-para-negocios-64gb-2tb-nightfall/160257231",
    "usos": [
      "Oficina",
      "Diseño"
    ]
  }
];
