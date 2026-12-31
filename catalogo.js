const fechaCatalogo = "2026-12-31";

const equipos = [
  {
    "marca": "HP",
    "modelo": "15-FD0260LA 15.6\"",
    "procesadorNombre": "Core I5-120U",
    "gpu": "Integrada",
    "ram": 16,
    "disco": 512,
    "tipo": "SSD",
    "usos": [
      "Diseño"
    ],
    "precio": 2309890,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/158583390/portatil-hp-15-fd0260la-15-6-core-i5-120u-16gb-ddr4-512gb-ssd-dorado-calido/158583391"
  },
  {
    "marca": "MSI",
    "modelo": "THIN A15 B7UC-669XCO 15.6\"",
    "procesadorNombre": "RYZEN 7 7735HS",
    "gpu": "RTX 3050",
    "ram": 8,
    "disco": 512,
    "tipo": "SSD",
    "usos": [
      "Juegos"
    ],
    "precio": 3025000,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/157315592/portatil-msi-thin-a15-b7uc-669xco-ryzen-7-7735hs-ram-ddr5-8gb-ssd-m-2-512gb-t-v-rtx-3050-4gb-15-6/157315593"
  },
  {
    "marca": "HP",
    "modelo": "250RT 15.6\"",
    "procesadorNombre": "Intel Core 3 CI3 N350",
    "gpu": "Integrada",
    "ram": 16,
    "disco": 1024,
    "tipo": "SSD",
    "usos": [
      "Estudiar"
    ],
    "precio": 2219900,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/158133576/portatil-hp-255rt-15-6-intel-core-n350-16gb-1tb-ssd-freedos/158133581"
  },
  {
    "marca": "HP",
    "modelo": "15-FD0242LA 15.6\"",
    "procesadorNombre": "Intel Core i3 CI3 100U",
    "gpu": "Integrada",
    "ram": 16,
    "disco": 512,
    "tipo": "SSD",
    "usos": [
      "Oficina"
    ],
    "precio": 2199900,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/157543688/portatil-hp-15-fd0242la-intel-core-3-100u-16gb-512gb-ssd-15-6-full-hd/157543689"
  },
  {
    "marca": "HP",
    "modelo": "Victus 15,6 W11H",
    "procesadorNombre": "Intel core i5 13420h",
    "gpu": "RTX 3050",
    "ram": 40,
    "disco": 512,
    "tipo": "SSD",
    "usos": [
      "Diseño"
    ],
    "precio": 4189900,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/161504548/portatil-hp-victus-intel-core-i5-13420h-rtx-3050-6gb-ram-40gb-ssd-512gb144hz-15-6-w11h/161504549"
  },
  {
    "marca": "ACER",
    "modelo": "NITRO V 15 ANV15-52-58HT 15.6\"",
    "procesadorNombre": "Intel Core 5 210H",
    "gpu": "RTX 5050",
    "ram": 16,
    "disco": 512,
    "tipo": "SSD",
    "usos": [
      "Juegos"
    ],
    "precio": 4599000,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/158874639/portatil-acer-nitro-v-15-anv15-52-58ht-intel-core-5-210h-ssd-512gb-16gb-15-6-video-8gb-rtx5050/158874640"
  },
  {
    "marca": "HP",
    "modelo": "240 G10 14\"",
    "procesadorNombre": "Intel I5-1334u",
    "gpu": "Integrada",
    "ram": 32,
    "disco": 512,
    "tipo": "SSD",
    "usos": [
      "Estudiar"
    ],
    "precio": 3549888,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/156173671/portatil-hp-240-g10-intel-i5-1334u-32gb-ram-512gb-ssd-w11pro/156173672"
  },
  {
    "marca": "HP",
    "modelo": "240 G10 14\"",
    "procesadorNombre": "Intel I5-1334u",
    "gpu": "Integrada",
    "ram": 24,
    "disco": 512,
    "tipo": "SSD",
    "usos": [
      "Oficina"
    ],
    "precio": 3099888,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/155385485/portatil-hp-240-g10-intel-i5-1334u-24gb-ram-512gb-ssd-w11pro/155385486"
  },
  {
    "marca": "LENOVO",
    "modelo": "Loq 15.3 Pulgadas",
    "procesadorNombre": "Amd Ryzen 7",
    "gpu": "Rtx 5050",
    "ram": 32,
    "disco": 512,
    "tipo": "SSD",
    "usos": [
      "Diseño"
    ],
    "precio": 6749900,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/157998378/portatil-gaming-lenovo-loq-amd-ryzen-7-512-gb-ram-32-gb-nvidia-rtx-5050-8gb-15-3-pulgadas/157998379"
  },
  {
    "marca": "LENOVO",
    "modelo": "LOQ",
    "procesadorNombre": "AMD Ryzen 7",
    "gpu": "RTX 5050",
    "ram": 24,
    "disco": 512,
    "tipo": "SSD",
    "usos": [
      "Juegos"
    ],
    "precio": 6199900,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/73398028/Portatil-Gamer-Lenovo-LOQ-Geforce-RTX-5050-AMD-Ryzen-7-24GB-de-RAM-512GB-SSD-de-Almacenamiento-Windows-11-Pantalla-15.6-pulgadas-LOQ-Computador-Portatil-/73398028"
  },
  {
    "marca": "HP",
    "modelo": "Probook 440 G10 14 Fhd",
    "procesadorNombre": "Intel Core I7-1355U",
    "gpu": "Integrada",
    "ram": 32,
    "disco": 1024,
    "tipo": "SSD",
    "usos": [
      "Estudiar"
    ],
    "precio": 4620000,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/158564991/portatil-hp-probook-440-g10-14-fhd-intel-core-i7-1355u-32gb-ddr4-1tb-ssd-m-2-windows-11-pro/158564992"
  },
  {
    "marca": "LENOVO",
    "modelo": "Thinkbook 14 G7 14\"",
    "procesadorNombre": "Ryzen 5 7535HS",
    "gpu": "Integrada",
    "ram": 32,
    "disco": 512,
    "tipo": "SSD",
    "usos": [
      "Oficina"
    ],
    "precio": 4737271,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/159830522/portatil-lenovo-thinkbook-14-g7-ryzen-5-7535hs-32gb-512gb-14/159830523"
  },
  {
    "marca": "LENOVO",
    "modelo": "LEGION 5 15IAX11",
    "procesadorNombre": "INTEL CORE 7 245HX",
    "gpu": "RTX 5060",
    "ram": 32,
    "disco": 1024,
    "tipo": "SSD",
    "usos": [
      "Diseño"
    ],
    "precio": 8450000,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/161239162/portatil-lenovo-legion-5-15iax11-intel-core-7-245hx-ram-32gb-ssd-1tb-rtx-5060/161239163"
  },
  {
    "marca": "LENOVO",
    "modelo": "Loq 15.3 Pulgadas",
    "procesadorNombre": "Amd Ryzen 7",
    "gpu": "Rtx 5060",
    "ram": 32,
    "disco": 1024,
    "tipo": "SSD",
    "usos": [
      "Juegos"
    ],
    "precio": 8709900,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/157998380/portatil-gaming-lenovo-loq-amd-ryzen-7-1-tb-ram-32-gb-nvidia-rtx-5060-8gb-15-3-pulgadas/157998381"
  },
  {
    "marca": "ASUS",
    "modelo": "Zenbook 14\" OLED",
    "procesadorNombre": "Snapdragon X-X126100",
    "gpu": "Integrada",
    "ram": 32,
    "disco": 1024,
    "tipo": "SSD",
    "usos": [
      "Estudiar"
    ],
    "precio": 6599000,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/156209243/portatil-asus-zenbook-qd303w-snapdragon-x-x126100-ram-32gb-ssd-1tb-pantalla-14-oled/156209244"
  },
  {
    "marca": "LENOVO",
    "modelo": "Thinkpad L14 G6 14 Pulgadas",
    "procesadorNombre": "Ryzen 7 Pro",
    "gpu": "Integrada",
    "ram": 32,
    "disco": 1024,
    "tipo": "SSD",
    "usos": [
      "Oficina"
    ],
    "precio": 6879900,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/159037464/portatil-lenovo-thinkpad-l14-g6-ryzen-7-pro-32gb-1tb-14-pulgadas-ai-lenovo/159037467"
  },
  {
    "marca": "DELL",
    "modelo": "Alienware 15 15.3 Wuxga",
    "procesadorNombre": "AMD Ryzen 7 260",
    "gpu": "RTX 5050",
    "ram": 32,
    "disco": 2048,
    "tipo": "SSD",
    "usos": [
      "Diseño"
    ],
    "precio": 10919129,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/161503312/portatil-dell-alienware-15-amd-ryzen-7-260-rtx-5050-8gb-ssd-2tb-ram-32gb-15-3-wuxga-w11h/161503313"
  },
  {
    "marca": "DELL",
    "modelo": "Alienware 15 15.3 Wuxga",
    "procesadorNombre": "AMD Ryzen 7 260",
    "gpu": "RTX 5050",
    "ram": 24,
    "disco": 2048,
    "tipo": "SSD",
    "usos": [
      "Juegos"
    ],
    "precio": 10271384,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/161502938/portatil-dell-alienware-15-amd-ryzen-7-260-rtx-5050-8gb-ssd-2tb-ram-24gb-15-3-wuxga-w11h/161502939"
  },
  {
    "marca": "LENOVO",
    "modelo": "ThinkPad L14 G6",
    "procesadorNombre": "Ryzen 7 Pro",
    "gpu": "Integrada",
    "ram": 32,
    "disco": 1024,
    "tipo": "SSD",
    "usos": [
      "Estudiar"
    ],
    "precio": 7799900,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/145779463/Portatil-Lenovo-ThinkPad-L14-G6-Ryzen-7-Pro-32GB-1TB-+-AI-Negro/145779464"
  },
  {
    "marca": "LENOVO",
    "modelo": "ThinkPad T16 G4",
    "procesadorNombre": "AMD Ryzen AI 7 Pro",
    "gpu": "Integrada",
    "ram": 32,
    "disco": 1024,
    "tipo": "SSD",
    "usos": [
      "Oficina"
    ],
    "precio": 8259900,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/156153091/portatil-lenovo-thinkpad-t16-g4-amd-ryzen-ai-7-pro-32g-1tb/156153092"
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
    "marca": "DELL",
    "modelo": "Alienware 15 15.3 Wuxga",
    "procesadorNombre": "AMD Ryzen 7 260",
    "gpu": "RTX 5050",
    "ram": 32,
    "disco": 4096,
    "tipo": "SSD",
    "usos": [
      "Juegos"
    ],
    "precio": 12307154,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/161503768/portatil-dell-alienware-15-amd-ryzen-7-260-rtx-5050-8gb-ssd-4tb-ram-32gb-15-3-wuxga-w11h/161503769"
  },
  {
    "marca": "LENOVO",
    "modelo": "Yoga Pro 7 G11 15.3\"",
    "procesadorNombre": "Intel Core Ultra 7",
    "gpu": "Integrada",
    "ram": 32,
    "disco": 1024,
    "tipo": "SSD",
    "usos": [
      "Estudiar"
    ],
    "precio": 9879900,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/154498305/portatil-lenovo-yoga-pro-7-g11-intel-core-ultra-7-15-3-32g/154498306"
  },
  {
    "marca": "APPLE",
    "modelo": "MacBook Pro 14\"",
    "procesadorNombre": "Chip M6",
    "gpu": "Integrada",
    "ram": 16,
    "disco": 1024,
    "tipo": "SSD",
    "usos": [
      "Oficina"
    ],
    "precio": 9199010,
    "tienda": "Alkosto",
    "url": "https://www.alkosto.com/macbook-pro-14-pulgadas-chip-m6-cpu-12-nucleos-gpu-12/p/195951080178"
  },
  {
    "marca": "MSI",
    "modelo": "VECTOR 16 HX AI 16\"",
    "procesadorNombre": "INTEL ULTRA 9 275HX",
    "gpu": "RTX 5080",
    "ram": 64,
    "disco": 2048,
    "tipo": "SSD",
    "usos": [
      "Diseño"
    ],
    "precio": 14850000,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/159773991/portatil-msi-vector-16-hx-ai-intel-ultra-9-275hx-ram-64gb-ssd-2tb-rtx-5080-16gb/159773992"
  },
  {
    "marca": "ASUS",
    "modelo": "ROG STRIX G16 16\"",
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
    "url": "https://www.falabella.com.co/falabella-co/product/147674686/PORTATIL-ASUS-ROG-STRIX-G16-INTEL-CORE-ULTRA-9-275HX-RAM-64GB-SSD-2TB-RTX-5070-8G/147674688"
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
    "url": "https://www.falabella.com.co/falabella-co/product/152725933/portatil-lenovo-thinkpad-p14s-g6-intel-core-ultra-7-32g-1tb/152725934"
  },
  {
    "marca": "ASUS",
    "modelo": "Zenbook 14 14 Pulgadas",
    "procesadorNombre": "Intel Core Ultra 7",
    "gpu": "Integrada",
    "ram": 16,
    "disco": 512,
    "tipo": "SSD",
    "usos": [
      "Oficina"
    ],
    "precio": 11699000,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/73721528/port16-zenbook-s16-r9ai-16gb1tbgray/73721528"
  }
];
