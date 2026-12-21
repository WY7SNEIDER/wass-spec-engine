const fechaCatalogo = "2026-12-21";

const equipos = [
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
    "marca": "LENOVO",
    "modelo": "V14 G4 AMN",
    "procesadorNombre": "Ryzen 3 7320U",
    "gpu": "Integrada",
    "ram": 16,
    "disco": 256,
    "tipo": "SSD",
    "precio": 1599900,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/158125998/portatil-lenovo-v14-g4-amn-ryzen-3-7320u-14-full-hd-ram-16gb-lpddr5-ssd-256gb-m-2-rj45/158126000",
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
    "marca": "HP",
    "modelo": "Portátil 15.6",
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
    "modelo": "IdeaPad Slim 3",
    "procesadorNombre": "i5 13420H",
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
    "procesadorNombre": "Ryzen 7 7735HS",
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
    "modelo": "Victus 15",
    "procesadorNombre": "RYZEN 7 7445HS",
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
    "modelo": "Gaming A16",
    "procesadorNombre": "Core i7 13620H",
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
    "marca": "ASUS",
    "modelo": "Rog G16",
    "procesadorNombre": "Ryzen 9 9955HX",
    "gpu": "RTX 5060",
    "ram": 32,
    "disco": 1000,
    "tipo": "SSD",
    "precio": 7739000,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/156108301/portatil-gamer-asus-rog-g14-ryzen-9-9955hx-ram-32gb-ssd-1tb-rtx-5060-16-wuxga-165hz/156108302",
    "usos": [
      "Juegos",
      "Diseño"
    ]
  },
  {
    "marca": "LENOVO",
    "modelo": "ThinkPad P16 G3",
    "procesadorNombre": "Ultra 9",
    "gpu": "NVIDIA RTX PRO 4000",
    "ram": 64,
    "disco": 2000,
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
    "marca": "HP",
    "modelo": "Omen Max 16",
    "procesadorNombre": "Ultra 9 290HX",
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
    "marca": "ACER",
    "modelo": "Predator Helios 18 AI",
    "procesadorNombre": "Ultra 9 290HX",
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
