const fechaCatalogo = "2027-01-01";

const equipos = [
  {
    "marca": "HP",
    "modelo": "250RT",
    "procesadorNombre": "Intel Core 3 CI3 N350",
    "gpu": "Integrada",
    "ram": 16,
    "disco": 1000,
    "tipo": "SSD",
    "usos": [
      "Diseño"
    ],
    "precio": 2219900,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/158133576/portatil-hp-255rt-15-6-intel-core-n350-16gb-1tb-ssd-freedos/158133581"
  },
  {
    "marca": "HP",
    "modelo": "Victus 15-fb3019la",
    "procesadorNombre": "Ryzen 7 7445HS",
    "gpu": "RTX 3050",
    "ram": 8,
    "disco": 512,
    "tipo": "SSD",
    "usos": [
      "Juegos"
    ],
    "precio": 3322222,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/161097019/laptop-gamer-hp-victus-15-fb3019la-ryzen-7-7445hs-8gb-512gb-ssd-rtx-3050-6gb-144hz-15-6-fhd-freedos/161097020"
  },
  {
    "marca": "LENOVO",
    "modelo": "IdeaPad Slim 3",
    "procesadorNombre": "Ryzen 3",
    "gpu": "Integrada",
    "ram": 16,
    "disco": 512,
    "tipo": "SSD",
    "usos": [
      "Estudiar"
    ],
    "precio": 2239990,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/152320922/laptop-lenovo-ideapad-slim-3-ryzen-3-16gb-ram-512gb-ssd-15-6-fhd/152320923"
  },
  {
    "marca": "HP",
    "modelo": "15-FD0242LA",
    "procesadorNombre": "Core i3 CI3 100U",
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
    "marca": "ACER",
    "modelo": "NITRO V 15 ANV15-52-58HT",
    "procesadorNombre": "Intel Core 5 210H",
    "gpu": "RTX5050",
    "ram": 16,
    "disco": 512,
    "tipo": "SSD",
    "usos": [
      "Diseño"
    ],
    "precio": 4599000,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/158874639/portatil-acer-nitro-v-15-anv15-52-58ht-intel-core-5-210h-ssd-512gb-16gb-15-6-video-8gb-rtx5050/158874640"
  },
  {
    "marca": "ASUS",
    "modelo": "V16",
    "procesadorNombre": "Core 5-210h",
    "gpu": "Rtx 3050",
    "ram": 16,
    "disco": 512,
    "tipo": "SSD",
    "usos": [
      "Juegos"
    ],
    "precio": 4599888,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/159827518/portatil-asus-v16-core-5-210h-16gb-ssd-512gb-rtx-3050-6gb-144hz/159827520"
  },
  {
    "marca": "LENOVO",
    "modelo": "Legion GoS",
    "procesadorNombre": "SteamOs",
    "gpu": "Integrada",
    "ram": 16,
    "disco": 1024,
    "tipo": "SSD",
    "usos": [
      "Estudiar"
    ],
    "precio": 3649900,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/145472078/Consola-Gamer-Lenovo-Legion-Go-S-AMD-Ryzen-Z1-Xt-16GB-1TB/151013068",
    "porConfirmar": false
  },
  {
    "marca": "HP",
    "modelo": "240 G10",
    "procesadorNombre": "Intel I5-1334u",
    "gpu": "Integrada",
    "ram": 32,
    "disco": 512,
    "tipo": "SSD",
    "usos": [
      "Oficina"
    ],
    "precio": 3549888,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/156173671/portatil-hp-240-g10-intel-i5-1334u-32gb-ram-512gb-ssd-w11pro/156173672"
  },
  {
    "marca": "LENOVO",
    "modelo": "LOQ 15 Gaming",
    "procesadorNombre": "Intel Core i5-13450HX",
    "gpu": "RTX 3050",
    "ram": 32,
    "disco": 2000,
    "tipo": "SSD",
    "usos": [
      "Diseño"
    ],
    "precio": 6958667,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/156203671/portatil-lenovo-loq-15-gaming-rtx-3050-6gb-intel-core-i5-13450hx-ram-32gb-ddr5-ssd-2tb-fhd-15-6/156203672"
  },
  {
    "marca": "HP",
    "modelo": "VICTUS",
    "procesadorNombre": "INTEL CORE I5-13420H",
    "gpu": "RTX 3050",
    "ram": 40,
    "disco": 2000,
    "tipo": "SSD",
    "usos": [
      "Juegos"
    ],
    "precio": 7056996,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/124612147/hp-victus-intel-core-i5-13420h-ssd-2tb-ram-40gb-rtx-3050-6gb-led-15-6-fhd-144hz/124612150"
  },
  {
    "marca": "ASUS",
    "modelo": "Vivobook 16",
    "procesadorNombre": "Ryzen 7",
    "gpu": "Integrada",
    "ram": 8,
    "disco": 512,
    "tipo": "SSD",
    "usos": [
      "Estudiar"
    ],
    "precio": 5499900,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/73721533/port14-zenbook-14-u5-16gb-512gbgray/73721533"
  },
  {
    "marca": "HP",
    "modelo": "Probook 440 G10",
    "procesadorNombre": "Intel Core I7-1355U",
    "gpu": "Integrada",
    "ram": 32,
    "disco": 1000,
    "tipo": "SSD",
    "usos": [
      "Oficina"
    ],
    "precio": 4620000,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/158564991/portatil-hp-probook-440-g10-14-fhd-intel-core-i7-1355u-32gb-ddr4-1tb-ssd-m-2-windows-11-pro/158564992"
  },
  {
    "marca": "LENOVO",
    "modelo": "LEGION 5 15IAX11",
    "procesadorNombre": "INTEL CORE 7 245HX",
    "gpu": "RTX 5060",
    "ram": 32,
    "disco": 1000,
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
    "modelo": "Gaming Loq",
    "procesadorNombre": "Amd Ryzen 7",
    "gpu": "Nvidia Rtx 5060",
    "ram": 32,
    "disco": 1000,
    "tipo": "SSD",
    "usos": [
      "Juegos"
    ],
    "precio": 8709900,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/157998380/portatil-gaming-lenovo-loq-amd-ryzen-7-1-tb-ram-32-gb-nvidia-rtx-5060-8gb-15-3-pulgadas/157998381"
  },
  {
    "marca": "APPLE",
    "modelo": "Macbook Air M5 13-Inch",
    "procesadorNombre": "M5",
    "gpu": "Integrada",
    "ram": 8,
    "disco": 512,
    "tipo": "SSD",
    "usos": [
      "Estudiar"
    ],
    "precio": 6500000,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/73575830/13-inch-macbook-air-m5-chip-wi/73575830"
  },
  {
    "marca": "ASUS",
    "modelo": "Zenbook QD303W",
    "procesadorNombre": "Snapdragon X-X126100",
    "gpu": "Integrada",
    "ram": 32,
    "disco": 1000,
    "tipo": "SSD",
    "usos": [
      "Oficina"
    ],
    "precio": 6799000,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/156209243/portatil-asus-zenbook-qd303w-snapdragon-x-x126100-ram-32gb-ssd-1tb-pantalla-14-oled/156209244"
  },
  {
    "marca": "DELL",
    "modelo": "Alienware 15",
    "procesadorNombre": "AMD Ryzen 7 260",
    "gpu": "RTX 5050",
    "ram": 32,
    "disco": 2000,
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
    "modelo": "Alienware 15",
    "procesadorNombre": "AMD Ryzen 7 260",
    "gpu": "RTX 5050",
    "ram": 24,
    "disco": 2000,
    "tipo": "SSD",
    "usos": [
      "Juegos"
    ],
    "precio": 10271384,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/161502938/portatil-dell-alienware-15-amd-ryzen-7-260-rtx-5050-8gb-ssd-2tb-ram-24gb-15-3-wuxga-w11h/161502939"
  },
  {
    "marca": "APPLE",
    "modelo": "MacBook Neo 13",
    "procesadorNombre": "Chip A18 Pro",
    "gpu": "Integrada",
    "ram": 8,
    "disco": 512,
    "tipo": "SSD",
    "usos": [
      "Estudiar"
    ],
    "precio": 3950000,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/73575826/13-inch-macbook-neo-a18-pro-ch/73575827"
  },
  {
    "marca": "LENOVO",
    "modelo": "Legion 5 15akp10",
    "procesadorNombre": "Ryzen Ai 7",
    "gpu": "Integrada",
    "ram": 16,
    "disco": 1000,
    "tipo": "SSD",
    "usos": [
      "Oficina"
    ],
    "precio": 8499900,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/148897286/Portatil-Lenovo-Legion-5-15akp10-Ryzen-Ai-7-1TB/148897287"
  },
  {
    "marca": "DELL",
    "modelo": "ALIENWARE 16X AURORA",
    "procesadorNombre": "INTEL CORE ULTRA 9 275HX",
    "gpu": "RTX 5070",
    "ram": 64,
    "disco": 2000,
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
    "modelo": "Alienware 15",
    "procesadorNombre": "AMD Ryzen 7 260",
    "gpu": "RTX 5050",
    "ram": 32,
    "disco": 4000,
    "tipo": "SSD",
    "usos": [
      "Juegos"
    ],
    "precio": 12307154,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/161503768/portatil-dell-alienware-15-amd-ryzen-7-260-rtx-5050-8gb-ssd-4tb-ram-32gb-15-3-wuxga-w11h/161503769"
  },
  {
    "marca": "ASUS",
    "modelo": "Vivobook S14",
    "procesadorNombre": "Intel Core 7",
    "gpu": "Integrada",
    "ram": 8,
    "disco": 512,
    "tipo": "SSD",
    "usos": [
      "Estudiar"
    ],
    "precio": 3999900,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/73721534/port14-zenbook-s14-c7-8gb-512gbgray/73721534"
  },
  {
    "marca": "LENOVO",
    "modelo": "ThinkPad X9-15 G1",
    "procesadorNombre": "Intel Core Ultra X7 Aura",
    "gpu": "Integrada",
    "ram": 16,
    "disco": 512,
    "tipo": "SSD",
    "usos": [
      "Oficina"
    ],
    "precio": 9489900,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/156320165/portatil-lenovo-thinkpad-x9-15-g1-intel-core-ultra-x7-aura/156320166"
  },
  {
    "marca": "ASUS",
    "modelo": "ROG STRIX G16",
    "procesadorNombre": "INTEL CORE ULTRA 9 275HX",
    "gpu": "RTX 5070",
    "ram": 64,
    "disco": 2000,
    "tipo": "SSD",
    "usos": [
      "Diseño"
    ],
    "precio": 14400000,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/147674686/PORTATIL-ASUS-ROG-STRIX-G16-INTEL-CORE-ULTRA-9-275HX-RAM-64GB-SSD-2TB-RTX-5070-8G/147674688"
  },
  {
    "marca": "MSI",
    "modelo": "VECTOR 16 HX AI",
    "procesadorNombre": "INTEL ULTRA 9 275HX",
    "gpu": "RTX 5080",
    "ram": 64,
    "disco": 2000,
    "tipo": "SSD",
    "usos": [
      "Juegos"
    ],
    "precio": 14850000,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/159773991/portatil-msi-vector-16-hx-ai-intel-ultra-9-275hx-ram-64gb-ssd-2tb-rtx-5080-16gb/159773992"
  },
  {
    "marca": "HP",
    "modelo": "OmniBook 5 16-bc1052la",
    "procesadorNombre": "AMDRyzen5",
    "gpu": "Integrada",
    "ram": 8,
    "disco": 512,
    "tipo": "SSD",
    "usos": [
      "Estudiar"
    ],
    "precio": 3399900,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/152210450/portatil-hp-omnibook-5-16-bc1052la-amdryzen5-ram-8gb-512gb-ssd-w11-h-gris/152210451"
  },
  {
    "marca": "ASUS",
    "modelo": "Zenbook 14",
    "procesadorNombre": "Intel Core Ultra 7",
    "gpu": "Integrada",
    "ram": 16,
    "disco": 512,
    "tipo": "SSD",
    "usos": [
      "Oficina"
    ],
    "precio": 7899900,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/73721528/port16-zenbook-s16-r9ai-16gb1tbgray/73721528"
  }
];
