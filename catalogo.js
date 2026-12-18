const fechaCatalogo = "2026-12-18";

const equipos = [
  {
    "marca": "Lenovo",
    "modelo": "IdeaPad Slim 3 15AMN8",
    "procesadorNombre": "AMD Ryzen 3 7320U",
    "ram": 8,
    "disco": 256,
    "tipo": "SSD",
    "precio": 1599900,
    "tienda": "Alkosto",
    "url": "https://www.alkosto.com/computador-portatil-lenovo-ideapad-slim-3-15amn8-amd-ryzen-3-pantalla-156-pulgadas-gris/p/197532304917",
    "usos": [
      "Estudiar",
      "Oficina"
    ]
  },
  {
    "marca": "ASUS",
    "modelo": "Vivobook Go 15 E1504FA",
    "procesadorNombre": "AMD Ryzen 3 7320U",
    "ram": 8,
    "disco": 512,
    "tipo": "SSD",
    "precio": 1749900,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/126651239/Computador-Portatil-Asus-Vivobook-Go-15-Ryzen-3-8GB-512GB-SSD/126651240",
    "usos": [
      "Estudiar",
      "Oficina"
    ]
  },
  {
    "marca": "HP",
    "modelo": "Laptop 14-ef2013la",
    "procesadorNombre": "Intel Core i3-1115G4",
    "ram": 8,
    "disco": 256,
    "tipo": "SSD",
    "precio": 1499900,
    "tienda": "Éxito",
    "url": "https://www.exito.com/computador-portatil-hp-14-ef2013la-intel-core-i3-8gb-256gb-ssd-gris/p",
    "usos": [
      "Estudiar",
      "Oficina"
    ]
  },
  {
    "marca": "Lenovo",
    "modelo": "IdeaPad Slim 3 15IRU8",
    "procesadorNombre": "Intel Core i5-1335U",
    "ram": 16,
    "disco": 512,
    "tipo": "SSD",
    "precio": 2399900,
    "tienda": "Alkosto",
    "url": "https://www.alkosto.com/computador-portatil-lenovo-ideapad-slim-3-intel-core-i5-pantalla-156-pulgadas-gris/p/197532450510",
    "usos": [
      "Estudiar",
      "Oficina",
      "Diseño"
    ]
  },
  {
    "marca": "ASUS",
    "modelo": "Vivobook 15 X1502ZA",
    "procesadorNombre": "Intel Core i5-1235U",
    "ram": 16,
    "disco": 512,
    "tipo": "SSD",
    "precio": 2499900,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/16954201/Computador-Portatil-Asus-Vivobook-15-Intel-Core-i5-16GB-RAM-512GB-SSD/16954202",
    "usos": [
      "Estudiar",
      "Oficina",
      "Diseño"
    ]
  },
  {
    "marca": "HP",
    "modelo": "Laptop 15-fd0013la",
    "procesadorNombre": "Intel Core i5-1335U",
    "ram": 16,
    "disco": 512,
    "tipo": "SSD",
    "precio": 2599900,
    "tienda": "Ktronix",
    "url": "https://www.ktronix.com/computador-portatil-hp-15-fd0013la-intel-core-i5-16gb-512gb-ssd-plata/p/197192248171",
    "usos": [
      "Estudiar",
      "Oficina",
      "Diseño"
    ]
  },
  {
    "marca": "Lenovo",
    "modelo": "LOQ 15IAX9",
    "procesadorNombre": "Intel Core i5-12450HX",
    "ram": 16,
    "disco": 512,
    "tipo": "SSD",
    "precio": 3799900,
    "tienda": "Alkosto",
    "url": "https://www.alkosto.com/computador-portatil-gamer-lenovo-loq-15iax9-intel-core-i5-rtx-3050-gris/p/197532982745",
    "usos": [
      "Diseño",
      "Juegos"
    ]
  },
  {
    "marca": "ASUS",
    "modelo": "TUF Gaming A15 FA506NC",
    "procesadorNombre": "AMD Ryzen 5 7535HS",
    "ram": 16,
    "disco": 512,
    "tipo": "SSD",
    "precio": 3999900,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/16843950/Computador-Portatil-Gamer-Asus-TUF-A15-Ryzen-5-RTX-3050-16GB-512GB/16843951",
    "usos": [
      "Diseño",
      "Juegos"
    ]
  },
  {
    "marca": "HP",
    "modelo": "Victus 15-fa1093la",
    "procesadorNombre": "Intel Core i5-12500H",
    "ram": 16,
    "disco": 512,
    "tipo": "SSD",
    "precio": 4199900,
    "tienda": "Ktronix",
    "url": "https://www.ktronix.com/computador-portatil-gamer-hp-victus-15-fa1093la-intel-core-i5-rtx-3050-azul/p/197192328125",
    "usos": [
      "Diseño",
      "Juegos"
    ]
  },
  {
    "marca": "ASUS",
    "modelo": "ROG Strix G16 G614JV",
    "procesadorNombre": "Intel Core i7-13650HX",
    "ram": 16,
    "disco": 1000,
    "tipo": "SSD",
    "precio": 6499900,
    "tienda": "Alkosto",
    "url": "https://www.alkosto.com/computador-portatil-gamer-asus-rog-strix-g16-intel-core-i7-rtx-4060-gris/p/197105151528",
    "usos": [
      "Diseño",
      "Juegos"
    ]
  },
  {
    "marca": "Lenovo",
    "modelo": "Legion Pro 5 16IRX9",
    "procesadorNombre": "Intel Core i7-14700HX",
    "ram": 32,
    "disco": 1000,
    "tipo": "SSD",
    "precio": 7899900,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/17012398/Computador-Portatil-Gamer-Lenovo-Legion-Pro-5-Intel-Core-i7-RTX-4060/17012399",
    "usos": [
      "Diseño",
      "Juegos"
    ]
  },
  {
    "marca": "MSI",
    "modelo": "Crosshair 16 HX D14VFK",
    "procesadorNombre": "Intel Core i7-14650HX",
    "ram": 16,
    "disco": 1000,
    "tipo": "SSD",
    "precio": 7199900,
    "tienda": "Ktronix",
    "url": "https://www.ktronix.com/computador-portatil-gamer-msi-crosshair-16-hx-intel-core-i7-rtx-4060-gris/p/4711377154289",
    "usos": [
      "Diseño",
      "Juegos"
    ]
  }
];
