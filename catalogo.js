const fechaCatalogo = "2026-12-24";

const equipos = [
  {
    "marca": "HP",
    "modelo": "Portátil 14\" Athlon Silver",
    "procesadorNombre": "AMD Athlon Silver 7120U",
    "gpu": "Integrada",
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
    "marca": "Lenovo",
    "modelo": "V14 G4 AMN",
    "procesadorNombre": "AMD Ryzen 3 7320U",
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
    "marca": "Acer",
    "modelo": "Aspire Lite R74T",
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
    "marca": "Acer",
    "modelo": "Aspire Acer",
    "procesadorNombre": "AMD Ryzen 3",
    "gpu": "Integrada",
    "ram": 8,
    "disco": 512,
    "tipo": "SSD",
    "precio": 1799000,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/73656109/port-15-6-fhd-r3-r251-8gb-512gb/73656109",
    "usos": [
      "Estudiar",
      "Oficina"
    ]
  },
  {
    "marca": "HP",
    "modelo": "Portátil 15-FD0242LA",
    "procesadorNombre": "Intel Core i3 100U",
    "gpu": "Integrada",
    "ram": 16,
    "disco": 512,
    "tipo": "SSD",
    "precio": 1799900,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/157543688/portatil-hp-15-fd0242la-intel-core-3-100u-16gb-512gb-ssd-15-6-full-hd/157543689",
    "usos": [
      "Estudiar",
      "Oficina"
    ]
  },
  {
    "marca": "HP",
    "modelo": "Portátil 15\" fd0131la",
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
    "marca": "Acer",
    "modelo": "Aspire Lite R0T1",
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
    "tienda": "Alkosto",
    "url": "https://www.alkosto.com/computador-portatil-asus-vivobook-156-pulgadas-x1504ma/p/4711636625630",
    "usos": [
      "Estudiar",
      "Oficina"
    ]
  },
  {
    "marca": "HP",
    "modelo": "Portátil 15\" fd1151la",
    "procesadorNombre": "Intel Core 5",
    "gpu": "Integrada",
    "ram": 8,
    "disco": 512,
    "tipo": "SSD",
    "precio": 2199070,
    "tienda": "Alkosto",
    "url": "https://www.alkosto.com/computador-portatil-hp-15-pulgadas-fd1151la-tactil-intel/p/826581474418",
    "usos": [
      "Estudiar",
      "Oficina"
    ]
  },
  {
    "marca": "HP",
    "modelo": "Portátil 15.6” Ryzen 7",
    "procesadorNombre": "AMD Ryzen 7 7730U",
    "gpu": "Integrada",
    "ram": 16,
    "disco": 512,
    "tipo": "SSD",
    "precio": 2299990,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/127619966/portatil-hp-amd-ryzen-7-7730u-ssd-512gb-ram-16gb-led-15-6-full-hd/127619968",
    "usos": [
      "Estudiar",
      "Oficina",
      "Diseño"
    ]
  },
  {
    "marca": "Lenovo",
    "modelo": "IdeaPad Slim 3",
    "procesadorNombre": "Intel Core 5",
    "gpu": "Integrada",
    "ram": 16,
    "disco": 512,
    "tipo": "SSD",
    "precio": 2499900,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/73717840/portatil-lenovo-slim3-15irh10-i5/73717840",
    "usos": [
      "Estudiar",
      "Oficina"
    ]
  },
  {
    "marca": "Lenovo",
    "modelo": "IdeaPad Slim 3",
    "procesadorNombre": "Intel Core i5 13420H",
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
    "marca": "Lenovo",
    "modelo": "IdeaPad 3 Ryzen 7",
    "procesadorNombre": "AMD Ryzen 7 7735HS",
    "gpu": "Integrada",
    "ram": 24,
    "disco": 512,
    "tipo": "SSD",
    "precio": 3149900,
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
      "Oficina"
    ]
  },
  {
    "marca": "HP",
    "modelo": "OMEN Max 16",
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
