const fechaCatalogo = "2026-12-31";

const equipos = [
  {
    "marca": "HP",
    "modelo": "15.6",
    "procesadorNombre": "AMD RYZEN 7-7730U",
    "gpu": "Integrada",
    "ram": 16,
    "disco": 1024,
    "tipo": "SSD",
    "usos": [
      "Diseño"
    ],
    "precio": 2539900,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/127620254/portatil-hp-amd-ryzen-7-7730u-ssd-1tb-ram-16gb-led-15-6-full-hd/127620257",
    "porConfirmar": false
  },
  {
    "marca": "ASUS",
    "modelo": "V16",
    "procesadorNombre": "Core 5-210h",
    "gpu": "RTX 3050",
    "ram": 8,
    "disco": 512,
    "tipo": "SSD",
    "usos": [
      "Juegos"
    ],
    "precio": 3099888,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/159713784/portatil-asus-v16-core-5-210h-8gb-ssd-512gb-rtx-3050-144hz/159713785",
    "porConfirmar": false
  },
  {
    "marca": "HP",
    "modelo": "250RT",
    "procesadorNombre": "Intel Core 3 CI3 N350",
    "gpu": "Integrada",
    "ram": 16,
    "disco": 1024,
    "tipo": "SSD",
    "usos": [
      "Estudiar"
    ],
    "precio": 1849900,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/158133576/portatil-hp-255rt-15-6-intel-core-n350-16gb-1tb-ssd-freedos/158133581",
    "porConfirmar": false
  },
  {
    "marca": "LENOVO",
    "modelo": "IdeaPad Slim 3",
    "procesadorNombre": "Ryzen 3",
    "gpu": "Integrada",
    "ram": 16,
    "disco": 1024,
    "tipo": "SSD",
    "usos": [
      "Oficina"
    ],
    "precio": 2059900,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/152358393/laptop-lenovo-ideapad-slim-3-ryzen-3-16gb-ram-1tb-ssd-15-8-fhd/152358394",
    "porConfirmar": false
  },
  {
    "marca": "ASUS",
    "modelo": "TUF Gaming A15",
    "procesadorNombre": "Ryzen 7 7445HS",
    "gpu": "RTX 3050",
    "ram": 16,
    "disco": 1024,
    "tipo": "SSD",
    "usos": [
      "Diseño"
    ],
    "precio": 3999000,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/159961450/asus-tuf-gaming-a15-fa506ncg-hn188w-rtx-3050-4gb-ryzen-7-7445hs-16gb-ram-1tb-ssd-15-6-fhd/159961451",
    "porConfirmar": false
  },
  {
    "marca": "HP",
    "modelo": "Victus",
    "procesadorNombre": "Intel core i5 13420h",
    "gpu": "RTX 3050",
    "ram": 24,
    "disco": 512,
    "tipo": "SSD",
    "usos": [
      "Juegos"
    ],
    "precio": 4739900,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/160824106/portatil-hp-victus-intel-core-i5-13420h-rtx-3050-6gb-ram-24gb-ssd-512gb144hz-15-6-w11h/160824107",
    "porConfirmar": false
  },
  {
    "marca": "HP",
    "modelo": "15.6",
    "procesadorNombre": "AMD RYZEN 7-7730U",
    "gpu": "Integrada",
    "ram": 32,
    "disco": 1024,
    "tipo": "SSD",
    "usos": [
      "Estudiar"
    ],
    "precio": 3169900,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/136322487/portatil-hp-amd-ryzen-7-7730u-ssd-1tb-ram-32gb-led-15-6-full-hd/136322488",
    "porConfirmar": false
  },
  {
    "marca": "HP",
    "modelo": "15.6",
    "procesadorNombre": "AMD RYZEN 7-7730U",
    "gpu": "Integrada",
    "ram": 40,
    "disco": 1024,
    "tipo": "SSD",
    "usos": [
      "Oficina"
    ],
    "precio": 3349900,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/136322564/portatil-hp-amd-ryzen-7-7730u-ssd-1tb-ram-40gb-led-15-6-full-hd/136322565",
    "porConfirmar": false
  },
  {
    "marca": "LENOVO",
    "modelo": "LOQ",
    "procesadorNombre": "AMD Ryzen 7",
    "gpu": "Geforce RTX 5050",
    "ram": 24,
    "disco": 512,
    "tipo": "SSD",
    "usos": [
      "Diseño"
    ],
    "precio": 6199900,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/73398028/Portatil-Gamer-Lenovo-LOQ-Geforce-RTX-5050-AMD-Ryzen-7-24GB-de-RAM-512GB-SSD-de-Almacenamiento-Windows-11-Pantalla-15.6-pulgadas-LOQ-Computador-Portatil-/73398028",
    "porConfirmar": false
  },
  {
    "marca": "ACER",
    "modelo": "NITRO V16",
    "procesadorNombre": "INTEL CORE 7 240H",
    "gpu": "RTX 5060",
    "ram": 16,
    "disco": 512,
    "tipo": "SSD",
    "usos": [
      "Juegos"
    ],
    "precio": 5750000,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/161196642/portatil-acer-nitro-v16-intel-core-7-240h-ram-16gb-ssd-512gb-rtx-5060-8gb/161196643",
    "porConfirmar": false
  },
  {
    "marca": "DELL",
    "modelo": "PRO 15 ESSENTIAL",
    "procesadorNombre": "INTEL CORE I5-1334U",
    "gpu": "Integrada",
    "ram": 32,
    "disco": 1024,
    "tipo": "SSD",
    "usos": [
      "Estudiar"
    ],
    "precio": 4511990,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/123352213/portatil-dell-inspiron-15-intel-core-i5-1334u-ssd-1tb-ram-32gb-led-15-6-fhd/123352215",
    "porConfirmar": false
  },
  {
    "marca": "LENOVO",
    "modelo": "15",
    "procesadorNombre": "Intel Core I7 13620H",
    "gpu": "Integrada",
    "ram": 24,
    "disco": 1024,
    "tipo": "SSD",
    "usos": [
      "Oficina"
    ],
    "precio": 4290248,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/144848855/portatil-lenovo-intel-core-i7-13620h-1tb-ssd-24gb-ram-15-wuxga/144848856",
    "porConfirmar": false
  },
  {
    "marca": "ASUS",
    "modelo": "TUF F16",
    "procesadorNombre": "Intel Core 5 210H",
    "gpu": "RTX 3050",
    "ram": 24,
    "disco": 4500,
    "tipo": "SSD",
    "usos": [
      "Diseño"
    ],
    "precio": 9239990,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/153981888/portatil-gamer-asus-tuf-f16-intel-core-5-210h-ram-24gb-ssd-4-5-tb-rtx-3050-6-gb/153981889",
    "porConfirmar": false
  },
  {
    "marca": "HP",
    "modelo": "Victus",
    "procesadorNombre": "Ryzen 7 7445HS",
    "gpu": "RTX 4050",
    "ram": 8,
    "disco": 4096,
    "tipo": "SSD",
    "usos": [
      "Juegos"
    ],
    "precio": 9177701,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/155233882/portatil-gamer-hp-victus-ryzen-7-7445hs-ram-8-ssd-4tb-rtx-4050-6gb-144hz/155233883",
    "porConfirmar": false
  },
  {
    "marca": "APPLE",
    "modelo": "Macbook Air",
    "procesadorNombre": "M5",
    "gpu": "Integrada",
    "ram": 16,
    "disco": 512,
    "tipo": "SSD",
    "usos": [
      "Estudiar"
    ],
    "precio": 6500000,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/73575830/13-inch-macbook-air-m5-chip-wi/73575830",
    "porConfirmar": false
  },
  {
    "marca": "HP",
    "modelo": "Ai 15-Fd2377La",
    "procesadorNombre": "Intel Core Ultra 7 255U",
    "gpu": "Integrada",
    "ram": 24,
    "disco": 512,
    "tipo": "SSD",
    "usos": [
      "Oficina"
    ],
    "precio": 4999000,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/73598471/laphpai15-fd2377lau7-24512gtouch/73598471",
    "porConfirmar": false
  },
  {
    "marca": "ASUS",
    "modelo": "ROG STRIX G16",
    "procesadorNombre": "RYZEN 9 8940HX",
    "gpu": "RTX 5070TI",
    "ram": 32,
    "disco": 2048,
    "tipo": "SSD",
    "usos": [
      "Diseño"
    ],
    "precio": 10277000,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/161807274/portatil-gamer-asus-rog-strix-g16ryzen-9-8940hx-ram-32gb-ssd-2tb-rtx-5070ti-12gb/161807275",
    "porConfirmar": false
  },
  {
    "marca": "HP",
    "modelo": "Victus",
    "procesadorNombre": "Ryzen 7 7445HS",
    "gpu": "RTX 4050",
    "ram": 48,
    "disco": 2048,
    "tipo": "SSD",
    "usos": [
      "Juegos"
    ],
    "precio": 10288341,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/155233681/portatil-gamer-hp-victus-ryzen-7-7445hs-ram-48-ssd-2tb-rtx-4050-6gb-144hz/155233682",
    "porConfirmar": false
  },
  {
    "marca": "LENOVO",
    "modelo": "Legion Pro 5 G10",
    "procesadorNombre": "AMD Ryzen 7",
    "gpu": "Integrada",
    "ram": 32,
    "disco": 1024,
    "tipo": "SSD",
    "usos": [
      "Estudiar"
    ],
    "precio": 9199900,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/147223635/Portatil-Lenovo-Legion-Pro-5-G10-AMD-Ryzen-7-32GB-1TB-+-AI/147223636",
    "porConfirmar": false
  },
  {
    "marca": "MICROSOFT",
    "modelo": "13.8 Surface Laptop",
    "procesadorNombre": "Copilot+",
    "gpu": "Integrada",
    "ram": 16,
    "disco": 1024,
    "tipo": "SSD",
    "usos": [
      "Oficina"
    ],
    "precio": 9367900,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/160257479/microsoft-13-8-surface-laptop-copilot-pc-16gb-1tb-ssd-platinum/160257482",
    "porConfirmar": false
  },
  {
    "marca": "DELL",
    "modelo": "ALIENWARE 16X AURORA",
    "procesadorNombre": "INTEL CORE ULTRA 9 275HX",
    "gpu": "RTX 5070",
    "ram": 64,
    "disco": 2048,
    "tipo": "SSD",
    "usos": [
      "Diseño"
    ],
    "precio": 12280000,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/147725876/PORTATIL-DELL-ALIENWARE-16X-AURORA-INTEL-CORE-ULTRA-9-275HX-RTX-5070-8GB-RAM-64GB-SSD-2TB-240Hz/147725877",
    "porConfirmar": false
  },
  {
    "marca": "MSI",
    "modelo": "VECTOR 16 HX AI",
    "procesadorNombre": "INTEL ULTRA 9 275HX",
    "gpu": "RTX 5080",
    "ram": 32,
    "disco": 2048,
    "tipo": "SSD",
    "usos": [
      "Juegos"
    ],
    "precio": 12500000,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/159773785/portatil-msi-vector-16-hx-ai-intel-ultra-9-275hx-ram-32gb-ssd-2tb-rtx-5080-16gb/159773786",
    "porConfirmar": false
  },
  {
    "marca": "MICROSOFT",
    "modelo": "15 Surface Laptop",
    "procesadorNombre": "Copilot+",
    "gpu": "Integrada",
    "ram": 16,
    "disco": 1024,
    "tipo": "SSD",
    "usos": [
      "Estudiar"
    ],
    "precio": 9549900,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/160257490/microsoft-15-surface-laptop-copilot-pc-16gb-1tb-ssd-touchscreen/160257491",
    "porConfirmar": false
  },
  {
    "marca": "MICROSOFT",
    "modelo": "Surface Laptop",
    "procesadorNombre": "Copilot+",
    "gpu": "Integrada",
    "ram": 16,
    "disco": 1024,
    "tipo": "SSD",
    "usos": [
      "Oficina"
    ],
    "precio": 10561900,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/160257492/microsoft-surface-laptop-copilot-pc-13-8-16gb-1tb-ssd-negro/160257493",
    "porConfirmar": false
  },
  {
    "marca": "ASUS",
    "modelo": "ROG ZEPHYRUS",
    "procesadorNombre": "INTEL ULTRA 9-185H",
    "gpu": "RTX 4070",
    "ram": 32,
    "disco": 4096,
    "tipo": "SSD",
    "usos": [
      "Diseño"
    ],
    "precio": 14429900,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/144139814/asus-rog-zephyrus-intel-ultra-9-185h-rtx-4070-8gb-ssd-4tb-ram-32gb-16-oled-240hz/144139815",
    "porConfirmar": false
  },
  {
    "marca": "ASUS",
    "modelo": "ROG STRIX G16",
    "procesadorNombre": "INTEL CORE ULTRA 9 275HX",
    "gpu": "RTX 5070",
    "ram": 64,
    "disco": 2048,
    "tipo": "SSD",
    "usos": [
      "Juegos"
    ],
    "precio": 13950000,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/147674686/PORTATIL-ASUS-ROG-STRIX-G16-INTEL-CORE-ULTRA-9-275HX-RAM-64GB-SSD-2TB-RTX-5070-8G/147674688",
    "porConfirmar": false
  },
  {
    "marca": "LENOVO",
    "modelo": "ThinkPad P14s G6",
    "procesadorNombre": "Intel Core Ultra 7",
    "gpu": "Integrada",
    "ram": 32,
    "disco": 1024,
    "tipo": "SSD",
    "usos": [
      "Estudiar"
    ],
    "precio": 11509900,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/152725933/portatil-lenovo-thinkpad-p14s-g6-intel-core-ultra-7-32g-1tb/152725934",
    "porConfirmar": false
  },
  {
    "marca": "MICROSOFT",
    "modelo": "Surface Laptop 13.8",
    "procesadorNombre": "Copilot+",
    "gpu": "Integrada",
    "ram": 16,
    "disco": 256,
    "tipo": "SSD",
    "usos": [
      "Oficina"
    ],
    "precio": 11625900,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/160257468/microsoft-surface-laptop-13-8-business-copilot-pc-16gb-ram-256gb-ssd-platinum/160257469",
    "porConfirmar": false
  }
];
