const fechaCatalogo = "2026-12-29";

const equipos = [
  {
    "marca": "HP",
    "modelo": "245 G10",
    "procesadorNombre": "RYZEN 5-7530U",
    "gpu": "Integrada",
    "ram": 32,
    "disco": 1024,
    "tipo": "SSD",
    "usos": [
      "Diseño"
    ],
    "precio": 2569900,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/158123144/portatil-hp-245-g10-ryzen-5-7530u-32gb-ram-1tb-ssd-14-fhd-color-negro/158123148"
  },
  {
    "marca": "MSI",
    "modelo": "Thin 15",
    "procesadorNombre": "Core I5",
    "gpu": "RTX 3050",
    "ram": 8,
    "disco": 512,
    "tipo": "SSD",
    "usos": [
      "Juegos"
    ],
    "precio": 2849000,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/152447190/portatil-msi-thin-15-pulgadas-core-i5-rtx-3050-8gb-512gb-negro/152447191"
  },
  {
    "marca": "HP",
    "modelo": "245 G10",
    "procesadorNombre": "RYZEN 5-7530U",
    "gpu": "Integrada",
    "ram": 32,
    "disco": 512,
    "tipo": "SSD",
    "usos": [
      "Estudiar"
    ],
    "precio": 2109900,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/158113159/portatil-hp-245-g10-ryzen-5-7530u-32gb-ram-512gb-ssd-14-fhd-color-negro/158113160"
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
      "Oficina"
    ],
    "precio": 1799900,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/158133576/portatil-hp-255rt-15-6-intel-core-n350-16gb-1tb-ssd-freedos/158133581"
  },
  {
    "marca": "HP",
    "modelo": "Hyper X Omen 15",
    "procesadorNombre": "core 5 210H",
    "gpu": "RTX 5050",
    "ram": 32,
    "disco": 1024,
    "tipo": "SSD",
    "usos": [
      "Diseño"
    ],
    "precio": 4589000,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/160783007/portatil-gamer-hp-hyper-x-omen-15-core-5-210h-16gb-ssd-1tb-rtx-5050-8gb-pantalla-15-3-wuxga-165hz/160783008"
  },
  {
    "marca": "MSI",
    "modelo": "Thin 15",
    "procesadorNombre": "Core I5 13420h",
    "gpu": "RTX 3050",
    "ram": 24,
    "disco": 1024,
    "tipo": "SSD",
    "usos": [
      "Juegos"
    ],
    "precio": 3899999,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/132940426/Portatil-Gamer-Msi-Thin-15-Core-I5-13420h-Ram-24gb-Ssd-1tb-Rtx-3050-4gb-15,6-144-Hz/132940427"
  },
  {
    "marca": "HP",
    "modelo": "15",
    "procesadorNombre": "INTEL CORE 5-120U",
    "gpu": "Integrada",
    "ram": 32,
    "disco": 1024,
    "tipo": "SSD",
    "usos": [
      "Estudiar"
    ],
    "precio": 2642900,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/157487826/portatil-hp-intel-core-5-120u-32gb-ram-1tb-ssd-15-fhd/157487829"
  },
  {
    "marca": "DELL",
    "modelo": "INSPIRON",
    "procesadorNombre": "Intel Core i5-1334U",
    "gpu": "Integrada",
    "ram": 32,
    "disco": 1024,
    "tipo": "SSD",
    "usos": [
      "Oficina"
    ],
    "precio": 2899900,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/126375277/PORTATIL-DELL-INSPIRON-Intel-Core-i5-1334U-Ram-32GB-SSD-1Tera-15.6-Win11-Pro/126375278"
  },
  {
    "marca": "DELL",
    "modelo": "Alienware 15 DA15265",
    "procesadorNombre": "AMD Ryzen 5 220",
    "gpu": "RTX 4050",
    "ram": 24,
    "disco": 2048,
    "tipo": "SSD",
    "usos": [
      "Diseño"
    ],
    "precio": 6141596,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/156297205/portatil-gamer-dell-alienware-15-da15265-amd-ryzen-5-220-ram-24gb-ssd-2-tb-rtx-4050-6-gb-165hz/156297206"
  },
  {
    "marca": "MSI",
    "modelo": "KATANA",
    "procesadorNombre": "INTEL CORE I7",
    "gpu": "RTX 4060",
    "ram": 32,
    "disco": 1024,
    "tipo": "SSD",
    "usos": [
      "Juegos"
    ],
    "precio": 6900000,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/156247357/portatil-msi-katana-intel-core-i7-rtx-4060-8gb-32gb-ddr5-1tb-ssd-windows-11-pro/156247358"
  },
  {
    "marca": "ASUS",
    "modelo": "ExpertBook",
    "procesadorNombre": "Intel Core i7 1355U",
    "gpu": "Integrada",
    "ram": 32,
    "disco": 1024,
    "tipo": "SSD",
    "usos": [
      "Estudiar"
    ],
    "precio": 4699900,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/141296167/Portatil-Asus-ExpertBook-Intel-Core-i7-13620H-32GB-1TB-SSD-14-WIN11-Pro/141296168"
  },
  {
    "marca": "ASUS",
    "modelo": "Vivobook",
    "procesadorNombre": "Intel Core 5",
    "gpu": "Integrada",
    "ram": 24,
    "disco": 512,
    "tipo": "SSD",
    "usos": [
      "Oficina"
    ],
    "precio": 4399000,
    "tienda": "Ktronix",
    "url": "https://www.ktronix.com/computador-reacondicionado-portatil-asus-vivobook-156/p/94711636349765"
  },
  {
    "marca": "MSI",
    "modelo": "Cyborg",
    "procesadorNombre": "core 7 240H",
    "gpu": "RTX 5070",
    "ram": 64,
    "disco": 2048,
    "tipo": "SSD",
    "usos": [
      "Diseño"
    ],
    "precio": 8919000,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/155468112/portatil-gamer-msi-cyborg-core-7-240h-ram-64gb-ssd-2tb-rtx-5070-8gb-pantalla-15-6-fhd-144hz/155468113"
  },
  {
    "marca": "HP",
    "modelo": "Victus",
    "procesadorNombre": "Ryzen 7 7445HS",
    "gpu": "RTX 4050",
    "ram": 32,
    "disco": 2048,
    "tipo": "SSD",
    "usos": [
      "Juegos"
    ],
    "precio": 9092268,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/155233837/portatil-gamer-hp-victus-ryzen-7-7445hs-ram-32-ssd-2tb-rtx-4050-6gb-144hz/155233838"
  },
  {
    "marca": "LENOVO",
    "modelo": "Yoga Slim 9",
    "procesadorNombre": "Ultra 7",
    "gpu": "Integrada",
    "ram": 32,
    "disco": 1024,
    "tipo": "SSD",
    "usos": [
      "Estudiar"
    ],
    "precio": 6899900,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/160786958/portatil-lenovo-yoga-slim-9-ultra-7-32gb-ram-1tb-ssd-14-oled-4k-tactil-verde-azulado/160786959"
  },
  {
    "marca": "DELL",
    "modelo": "Pro 14",
    "procesadorNombre": "Intel Ultra 7 255u",
    "gpu": "Integrada",
    "ram": 16,
    "disco": 512,
    "tipo": "SSD",
    "usos": [
      "Oficina"
    ],
    "precio": 6499900,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/136926310/Portatil-Dell-Latitude-5450-Intel-Ultra-7-155U-RAM-16GB-SSD-512GB-14%C2%B4%C2%B4-Win11-Pro/136926313"
  },
  {
    "marca": "DELL",
    "modelo": "ALIENWARE 16X AURORA",
    "procesadorNombre": "CORE ULTRA 9",
    "gpu": "RTX 5070",
    "ram": 32,
    "disco": 2048,
    "tipo": "SSD",
    "usos": [
      "Diseño"
    ],
    "precio": 9950000,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/157398583/portatil-dell-alienware-16x-aurora-core-ultra-9-ram-32gb-ssd-2tb-rtx-5070/157398586"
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
      "Juegos"
    ],
    "precio": 10277000,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/161807274/portatil-gamer-asus-rog-strix-g16ryzen-9-8940hx-ram-32gb-ssd-2tb-rtx-5070ti-12gb/161807275"
  },
  {
    "marca": "LENOVO",
    "modelo": "ThinkPad T14s G6",
    "procesadorNombre": "Core Ultra 7",
    "gpu": "Integrada",
    "ram": 32,
    "disco": 1024,
    "tipo": "SSD",
    "usos": [
      "Estudiar"
    ],
    "precio": 7809900,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/145170828/Portatil-Lenovo-ThinkPad-T14s-G6-Core-Ultra-7-32GB-1TB-+AI-Negro/145170829"
  },
  {
    "marca": "MSI",
    "modelo": "Prestige 16",
    "procesadorNombre": "Intel Core Ultra 7",
    "gpu": "Integrada",
    "ram": 32,
    "disco": 1024,
    "tipo": "SSD",
    "usos": [
      "Oficina"
    ],
    "precio": 8899000,
    "tienda": "Alkosto",
    "url": "https://www.alkosto.com/computador-portatil-msi-prestige-16-pulgadas-ia-evo-b2vmg/p/4711377440165"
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
    "url": "https://www.falabella.com.co/falabella-co/product/147725876/PORTATIL-DELL-ALIENWARE-16X-AURORA-INTEL-CORE-ULTRA-9-275HX-RTX-5070-8GB-RAM-64GB-SSD-2TB-240Hz/147725877"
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
    "url": "https://www.falabella.com.co/falabella-co/product/159773785/portatil-msi-vector-16-hx-ai-intel-ultra-9-275hx-ram-32gb-ssd-2tb-rtx-5080-16gb/159773786"
  },
  {
    "marca": "DELL",
    "modelo": "PRO MAX 14",
    "procesadorNombre": "INTEL CORE ULTRA 7 265H",
    "gpu": "RTX",
    "ram": 16,
    "disco": 1024,
    "tipo": "SSD",
    "usos": [
      "Estudiar"
    ],
    "precio": 9759900,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/159095392/portatil-dell-pro-max-14-intel-core-ultra-7-265h-ram-16gb-ddr5-ssd-1tb-m-2-pant-14-win11-pro-rtx-pro-500-6gb/159095399"
  },
  {
    "marca": "LENOVO",
    "modelo": "THINKPAD E14",
    "procesadorNombre": "INTEL CORE ULTRA 7 255H",
    "gpu": "Integrada",
    "ram": 64,
    "disco": 1024,
    "tipo": "SSD",
    "usos": [
      "Oficina"
    ],
    "precio": 9999900,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/148884748/PORTATIL-LENOVO-THINKPAD-E14-INTEL-CORE-ULTRA-7-255H-RAM-64GB-DDR5-1TB-M.2-WIN11-PRO/148884749"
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
    "url": "https://www.falabella.com.co/falabella-co/product/144139814/asus-rog-zephyrus-intel-ultra-9-185h-rtx-4070-8gb-ssd-4tb-ram-32gb-16-oled-240hz/144139815"
  },
  {
    "marca": "ACER",
    "modelo": "PREDATOR Helios 16",
    "procesadorNombre": "Intel Core Ultra 9",
    "gpu": "RTX 5070",
    "ram": 64,
    "disco": 2048,
    "tipo": "SSD",
    "usos": [
      "Juegos"
    ],
    "precio": 14499030,
    "tienda": "Alkosto",
    "url": "https://www.alkosto.com/computador-portatil-gamer-acer-predator-helios-16-97me/p/4711474941237"
  },
  {
    "marca": "LENOVO",
    "modelo": "ThinkPad X1 Carbon",
    "procesadorNombre": "Intel Core Ultra 7",
    "gpu": "Integrada",
    "ram": 32,
    "disco": 1024,
    "tipo": "SSD",
    "usos": [
      "Estudiar"
    ],
    "precio": 11889070,
    "tienda": "Alkosto",
    "url": "https://www.alkosto.com/computador-portatil-lenovo-thinkpad-x1-carbon-14-pulgadas/p/828132519883"
  },
  {
    "marca": "LENOVO",
    "modelo": "Thinkpad X1 G10",
    "procesadorNombre": "Core Ultra 7",
    "gpu": "Integrada",
    "ram": 32,
    "disco": 1024,
    "tipo": "SSD",
    "usos": [
      "Oficina"
    ],
    "precio": 11900000,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/160226963/portatil-lenovo-thinkpad-x1-g10-2-en-1-core-ultra-7-32gb-1tb-touch-win-11-pro/160226964"
  }
];
