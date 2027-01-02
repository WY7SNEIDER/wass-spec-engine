const fechaCatalogo = "2027-01-02";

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
    "url": "https://www.falabella.com.co/falabella-co/product/127620254/portatil-hp-amd-ryzen-7-7730u-ssd-1tb-ram-16gb-led-15-6-full-hd/127620257"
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
    "modelo": "14 Pulgadas",
    "procesadorNombre": "AMD Ryzen 3",
    "gpu": "Integrada",
    "ram": 16,
    "disco": 512,
    "tipo": "SSD",
    "usos": [
      "Estudiar"
    ],
    "precio": 2114100,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/160255082/portatil-lenovo-amd-ryzen-3-pantalla-14-pulgadas/160255084"
  },
  {
    "marca": "LENOVO",
    "modelo": "14",
    "procesadorNombre": "AMD RYZEN 7-7730U",
    "gpu": "Integrada",
    "ram": 40,
    "disco": 2048,
    "tipo": "SSD",
    "usos": [
      "Diseño"
    ],
    "precio": 4099900,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/123237710/portatil-lenovo-amd-ryzen-7-7730u-ssd-2tb-ram-40gb-led-14-full-hd/123237712"
  },
  {
    "marca": "DELL",
    "modelo": "ALIENWARE 15",
    "procesadorNombre": "CORE 7 240H",
    "gpu": "RTX 4050",
    "ram": 16,
    "disco": 512,
    "tipo": "SSD",
    "usos": [
      "Juegos"
    ],
    "precio": 4499900,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/157069981/portatil-gamer-dell-alienware-15-core-7-240h-16-512-ssd-rtx-4050-6-gb-negro-15-3-wuxga-165-hz/157069982"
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
    "url": "https://www.falabella.com.co/falabella-co/product/136322487/portatil-hp-amd-ryzen-7-7730u-ssd-1tb-ram-32gb-led-15-6-full-hd/136322488"
  },
  {
    "marca": "LENOVO",
    "modelo": "LOQ 15 Gaming",
    "procesadorNombre": "Intel Core i5-13450HX",
    "gpu": "RTX 3050",
    "ram": 32,
    "disco": 2048,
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
    "disco": 2048,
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
    "ram": 24,
    "disco": 2048,
    "tipo": "SSD",
    "usos": [
      "Estudiar"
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
    "disco": 2048,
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
    "disco": 2048,
    "tipo": "SSD",
    "usos": [
      "Juegos"
    ],
    "precio": 8566096,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/139682212/hp-omen-intel-core-i7-13620h-rtx-4060-8gb-ssd-2tb-ram-24gb-led-16-fhd-165hz/139682213"
  },
  {
    "marca": "ACER",
    "modelo": "16",
    "procesadorNombre": "Intel Core Ultra 5-115U",
    "gpu": "Integrada",
    "ram": 32,
    "disco": 2048,
    "tipo": "SSD",
    "usos": [
      "Estudiar"
    ],
    "precio": 6013523,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/151418932/portatil-acer-intel-core-ultra-5-115u-ssd-2tb-ram-32gb-wuxga-ips-16/151418933"
  },
  {
    "marca": "HP",
    "modelo": "OMEN",
    "procesadorNombre": "AMD RYZEN 9 8940HX",
    "gpu": "RTX 5060",
    "ram": 32,
    "disco": 2048,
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
    "disco": 2048,
    "tipo": "SSD",
    "usos": [
      "Juegos"
    ],
    "precio": 10919129,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/161503312/portatil-dell-alienware-15-amd-ryzen-7-260-rtx-5050-8gb-ssd-2tb-ram-32gb-15-3-wuxga-w11h/161503313"
  },
  {
    "marca": "ASUS",
    "modelo": "16",
    "procesadorNombre": "AMD RYZEN 9 270",
    "gpu": "Integrada",
    "ram": 32,
    "disco": 4096,
    "tipo": "SSD",
    "usos": [
      "Estudiar"
    ],
    "precio": 8042705,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/147897517/portatil-asus-amd-ryzen-9-270-ssd-4tb-ram-32gb-led-16-full-hd/147897518"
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
    "modelo": "Alienware 15",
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
    "modelo": "Yoga Pro 7 G11",
    "procesadorNombre": "Intel Core Ultra 7",
    "gpu": "Integrada",
    "ram": 32,
    "disco": 512,
    "tipo": "SSD",
    "usos": [
      "Estudiar"
    ],
    "precio": 9879900,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/154498305/portatil-lenovo-yoga-pro-7-g11-intel-core-ultra-7-15-3-32g/154498306"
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
    "disco": 2048,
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
    "disco": 1024,
    "tipo": "SSD",
    "usos": [
      "Estudiar"
    ],
    "precio": 11509900,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/152725933/portatil-lenovo-thinkpad-p14s-g6-intel-core-ultra-7-32g-1tb/152725934"
  }
];
