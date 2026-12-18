const fechaCatalogo = "2026-12-18";

const equipos = [
  {
    "marca": "ASUS",
    "modelo": "Vivobook 15.6\" X1504MA",
    "procesadorNombre": "Intel Core 5 Serie 3",
    "gpu": "Integrada",
    "ram": 8,
    "disco": 512,
    "tipo": "SSD",
    "precio": 1999050,
    "tienda": "Alkosto",
    "url": "https://www.alkosto.com/computador-portatil-asus-vivobook-156-pulgadas-x1504ma/p/4711636625630",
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
    "marca": "HP",
    "modelo": "Portátil 15\" fd1151la Táctil",
    "procesadorNombre": "Intel Core 5",
    "gpu": "Integrada",
    "ram": 8,
    "disco": 512,
    "tipo": "SSD",
    "precio": 2299070,
    "tienda": "Ktronix",
    "url": "https://www.ktronix.com/computador-portatil-hp-15-pulgadas-fd1151la-tactil-intel/p/826581474418",
    "usos": [
      "Estudiar",
      "Oficina"
    ]
  },
  {
    "marca": "HP",
    "modelo": "Portátil 15\" fc0287la",
    "procesadorNombre": "AMD Ryzen 7",
    "gpu": "Integrada",
    "ram": 8,
    "disco": 512,
    "tipo": "SSD",
    "precio": 2399070,
    "tienda": "Alkosto",
    "url": "https://www.alkosto.com/computador-portatil-hp-15-pulgadas-fc0287la-amd-ryzen-7/p/199642458734",
    "usos": [
      "Estudiar",
      "Oficina"
    ]
  },
  {
    "marca": "HP",
    "modelo": "Portátil 15-Fd1151La",
    "procesadorNombre": "Intel Core 5 120U",
    "gpu": "Integrada",
    "ram": 8,
    "disco": 512,
    "tipo": "SSD",
    "precio": 2299000,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/73729044/lapthp15-fd1151lac5-8g512fhdtou/73729044",
    "usos": [
      "Estudiar",
      "Oficina"
    ]
  },
  {
    "marca": "HP",
    "modelo": "Portátil 15.6” Full HD",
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
    "marca": "LENOVO",
    "modelo": "Ideapad Slim 3",
    "procesadorNombre": "Intel Core Ultra 5",
    "gpu": "Integrada",
    "ram": 16,
    "disco": 512,
    "tipo": "SSD",
    "precio": 2618070,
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
    "modelo": "PORTATIL IDEAPAD SLIM 3",
    "procesadorNombre": "Intel Core i5 13420H",
    "gpu": "Integrada",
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
    "modelo": "Portátil IdeaPad 3",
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
    "modelo": "Portátil Gamer VICTUS 15",
    "procesadorNombre": "AMD Ryzen 7 7445HS",
    "gpu": "RTX 4050",
    "ram": 16,
    "disco": 512,
    "tipo": "SSD",
    "precio": 3888000,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/156842404/portatil-gamer-hp-victus-15-ryzen-7-7445hs-ram-16gb-ssd-512gb-rtx-4050-6gb/156842405",
    "usos": [
      "Estudiar",
      "Oficina",
      "Diseño",
      "Juegos"
    ]
  },
  {
    "marca": "GIGABYTE",
    "modelo": "Portátil Gamer Gaming A16",
    "procesadorNombre": "Intel Core i7 13620H",
    "gpu": "RTX 5060",
    "ram": 16,
    "disco": 1000,
    "tipo": "SSD",
    "precio": 4752000,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/158757958/portatil-gamer-gigabyte-gaming-a16-core-i7-13620h-ram-16gb-ssd-1tb-rtx-5060-8gb/158757962",
    "usos": [
      "Estudiar",
      "Oficina",
      "Diseño",
      "Juegos"
    ]
  },
  {
    "marca": "ACER",
    "modelo": "Portátil TravelMate 15.6\"",
    "procesadorNombre": "Intel Core Ultra 7",
    "gpu": "Integrada",
    "ram": 16,
    "disco": 512,
    "tipo": "SSD",
    "precio": 5499030,
    "tienda": "Alkosto",
    "url": "https://www.alkosto.com/computador-portatil-acer-travelmate-156-pulgadas-76z2/p/4711474972996",
    "usos": [
      "Estudiar",
      "Oficina",
      "Diseño"
    ]
  },
  {
    "marca": "ASUS",
    "modelo": "Portatil Gamer Rog G16",
    "procesadorNombre": "AMD Ryzen 9 9955HX",
    "gpu": "RTX 5060",
    "ram": 32,
    "disco": 1000,
    "tipo": "SSD",
    "precio": 7739000,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/156108301/portatil-gamer-asus-rog-g14-ryzen-9-9955hx-ram-32gb-ssd-1tb-rtx-5060-16-wuxga-165hz/156108302",
    "usos": [
      "Estudiar",
      "Oficina",
      "Diseño",
      "Juegos"
    ]
  },
  {
    "marca": "HP",
    "modelo": "Portátil Gamer OMEN MAX 16",
    "procesadorNombre": "Intel Core Ultra 9 290HX",
    "gpu": "RTX 5090",
    "ram": 64,
    "disco": 2000,
    "tipo": "SSD",
    "precio": 22990000,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/159074117/portatil-gamer-hp-omen-max-16-ultra-9-290hx-ram-ddr5-64gb-ssd-2tb-rtx-5090-24gb-16-2-5k/159074118",
    "usos": [
      "Estudiar",
      "Oficina",
      "Diseño",
      "Juegos"
    ]
  },
  {
    "marca": "ACER",
    "modelo": "Portátil Gamer Predator Helios 18 AI",
    "procesadorNombre": "Intel Core Ultra 9 290HX",
    "gpu": "RTX 5090",
    "ram": 32,
    "disco": 2000,
    "tipo": "SSD",
    "precio": 24585000,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/158757442/portatil-gamer-predator-helios-18-ai-ultra-9-290hx-ram-32gb-ssd-2tb-rtx-5090-24gb/158757443",
    "usos": [
      "Estudiar",
      "Oficina",
      "Diseño",
      "Juegos"
    ]
  },
  {
    "marca": "LENOVO",
    "modelo": "ThinkPad P16s Gen 5",
    "procesadorNombre": "Intel Core Ultra 7",
    "gpu": "Integrada",
    "ram": 64,
    "disco": 1000,
    "tipo": "SSD",
    "precio": 23246900,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/160306422/lenovo-thinkpad-p16s-gen-5-laptop-16-intel-core-ultra-7-64gb-ram-1tb-ssd/160306423",
    "usos": [
      "Estudiar",
      "Oficina",
      "Diseño"
    ]
  },
  {
    "marca": "GIGABYTE",
    "modelo": "Portátil Gamer Aourus Master 16",
    "procesadorNombre": "Intel Core Ultra 9 275HX",
    "gpu": "RTX 5090",
    "ram": 64,
    "disco": 2000,
    "tipo": "SSD",
    "precio": 22440000,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/158759323/portatil-gamer-gigabyte-aourus-master-16-ultra-9-275hx-ram-64gb-ssd-2tb-rtx-5090-24gb/158759324",
    "usos": [
      "Estudiar",
      "Oficina",
      "Diseño",
      "Juegos"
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
    "precio": 24819900,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/160257230/microsoft-15-surface-laptop-ultra-para-negocios-64gb-2tb-nightfall/160257231",
    "usos": [
      "Estudiar",
      "Oficina",
      "Diseño"
    ]
  }
];
