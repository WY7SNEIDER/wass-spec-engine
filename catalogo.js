const fechaCatalogo = "2027-01-01";

const equipos = [
  {
    "marca": "HP",
    "modelo": "15-FD0242LA",
    "procesadorNombre": "Core i3 CI3 100U",
    "gpu": "Integrada",
    "ram": 16,
    "disco": 512,
    "tipo": "SSD",
    "usos": [
      "Diseño"
    ],
    "precio": 2199900,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/157543688/portatil-hp-15-fd0242la-intel-core-3-100u-16gb-512gb-ssd-15-6-full-hd/157543689"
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
    "modelo": "V14",
    "procesadorNombre": "Ryzen 3 R3 7320U",
    "gpu": "Integrada",
    "ram": 16,
    "disco": 256,
    "tipo": "SSD",
    "usos": [
      "Estudiar"
    ],
    "precio": 2149900,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/140966036/portatil-lenovo-v14-g4-amn-ryzen-3-7320u-16gb-256gb-14-fhd/140966037"
  },
  {
    "marca": "ASUS",
    "modelo": "VIVOBOOK E1504FA",
    "procesadorNombre": "AMD Ryzen 3",
    "gpu": "Integrada",
    "ram": 8,
    "disco": 512,
    "tipo": "SSD",
    "usos": [
      "Oficina"
    ],
    "precio": 1569900,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/158782727/portatil-asus-vivobook-e1504fa-bq2771-amd-ryzen-3-8gb-512gb-ssd-15-6/158782728"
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
    "gpu": "RTX 3050",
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
    "marca": "HP",
    "modelo": "240 G10",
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
    "modelo": "240 G10",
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
    "marca": "ACER",
    "modelo": "Aspire 15",
    "procesadorNombre": "Intel Core 7 150U",
    "gpu": "Integrada",
    "ram": 32,
    "disco": 2000,
    "tipo": "SSD",
    "usos": [
      "Estudiar"
    ],
    "precio": 5568014,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/160281793/portatil-acer-aspire-15-intel-core-7-150u-ram-32gb-ssd-2tb-led-15-6-fhd/160281795"
  },
  {
    "marca": "ACER",
    "modelo": "Aspire 15",
    "procesadorNombre": "Intel Core 7 150U",
    "gpu": "Integrada",
    "ram": 24,
    "disco": 2000,
    "tipo": "SSD",
    "usos": [
      "Oficina"
    ],
    "precio": 5144516,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/160281265/portatil-acer-aspire-15-intel-core-7-150u-ram-24gb-ssd-2tb-led-15-6-fhd/160281268"
  },
  {
    "marca": "HP",
    "modelo": "OMEN",
    "procesadorNombre": "INTEL CORE I7-13620H",
    "gpu": "RTX 4060",
    "ram": 32,
    "disco": 2000,
    "tipo": "SSD",
    "usos": [
      "Diseño"
    ],
    "precio": 9188180,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/139682234/hp-omen-intel-core-i7-13620h-rtx-4060-8gb-ssd-2tb-ram-32gb-led-16-fhd-165hz/139682235"
  },
  {
    "marca": "HP",
    "modelo": "OMEN",
    "procesadorNombre": "INTEL CORE I7-13620H",
    "gpu": "RTX 4060",
    "ram": 24,
    "disco": 2000,
    "tipo": "SSD",
    "usos": [
      "Juegos"
    ],
    "precio": 8566096,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/139682212/hp-omen-intel-core-i7-13620h-rtx-4060-8gb-ssd-2tb-ram-24gb-led-16-fhd-165hz/139682213"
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
      "Estudiar"
    ],
    "precio": 6799000,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/156209243/portatil-asus-zenbook-qd303w-snapdragon-x-x126100-ram-32gb-ssd-1tb-pantalla-14-oled/156209244"
  },
  {
    "marca": "ASUS",
    "modelo": "Zenbook UM3406GA-QL121",
    "procesadorNombre": "RYZEN AI7-445",
    "gpu": "Integrada",
    "ram": 16,
    "disco": 1000,
    "tipo": "SSD",
    "usos": [
      "Oficina"
    ],
    "precio": 6299000,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/154723283/portatil-asus-zenbook-um3406ga-ql121-ryzen-ai7-445-am16gb-ssd-1tb-oled-touch/154723284"
  },
  {
    "marca": "HP",
    "modelo": "OMEN",
    "procesadorNombre": "AMD RYZEN 9 8940HX",
    "gpu": "RTX 5060",
    "ram": 32,
    "disco": 2000,
    "tipo": "SSD",
    "usos": [
      "Diseño"
    ],
    "precio": 10041991,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/147777072/portatil-hp-omen-amd-ryzen-9-8940hx-rtx-5060-8gb-ssd-2tb-ram-32gb-16-2k-144hz/147777073"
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
      "Juegos"
    ],
    "precio": 10919129,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/161503312/portatil-dell-alienware-15-amd-ryzen-7-260-rtx-5050-8gb-ssd-2tb-ram-32gb-15-3-wuxga-w11h/161503313"
  },
  {
    "marca": "LENOVO",
    "modelo": "ThinkPad L14 G6",
    "procesadorNombre": "Ryzen 7 Pro",
    "gpu": "Integrada",
    "ram": 32,
    "disco": 1000,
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
    "modelo": "Yoga Pro 7 Gen 11",
    "procesadorNombre": "Amd Ryzen Ai Max",
    "gpu": "Integrada",
    "ram": 32,
    "disco": 1000,
    "tipo": "SSD",
    "usos": [
      "Oficina"
    ],
    "precio": 8309900,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/157998416/portatil-lenovo-yoga-pro-7-gen-11-15-2-pulgadas-amd-ryzen-ai-max-32gb-1tb/157998417"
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
    "marca": "LENOVO",
    "modelo": "Yoga Pro 7 G11",
    "procesadorNombre": "Intel Core Ultra 7",
    "gpu": "Integrada",
    "ram": 32,
    "disco": 1000,
    "tipo": "SSD",
    "usos": [
      "Estudiar"
    ],
    "precio": 9879900,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/154498305/portatil-lenovo-yoga-pro-7-g11-intel-core-ultra-7-15-3-32g/154498306"
  },
  {
    "marca": "MICROSOFT",
    "modelo": "Surface Laptop",
    "procesadorNombre": "Copilot+",
    "gpu": "Integrada",
    "ram": 16,
    "disco": 1000,
    "tipo": "SSD",
    "usos": [
      "Oficina"
    ],
    "precio": 9680900,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/160257490/microsoft-15-surface-laptop-copilot-pc-16gb-1tb-ssd-touchscreen/160257491"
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
    "marca": "LENOVO",
    "modelo": "ThinkPad P14s G6",
    "procesadorNombre": "Intel Core Ultra 7",
    "gpu": "Integrada",
    "ram": 32,
    "disco": 1000,
    "tipo": "SSD",
    "usos": [
      "Estudiar"
    ],
    "precio": 11509900,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/152725933/portatil-lenovo-thinkpad-p14s-g6-intel-core-ultra-7-32g-1tb/152725934"
  },
  {
    "marca": "MICROSOFT",
    "modelo": "Surface Laptop",
    "procesadorNombre": "Business Copilot+",
    "gpu": "Integrada",
    "ram": 16,
    "disco": 256,
    "tipo": "SSD",
    "usos": [
      "Oficina"
    ],
    "precio": 11784900,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/160257468/microsoft-surface-laptop-13-8-business-copilot-pc-16gb-ram-256gb-ssd-platinum/160257469"
  }
];
