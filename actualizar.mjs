import { GoogleGenAI } from "@google/genai";
import { chromium } from "playwright";
import fs from "fs";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

// Limpia URLs de seguimiento de Alkosto/Ktronix y Falabella para evitar errores al hacer clic
function limpiarUrl(href) {
  if (!href) return "";
  try {
    if (href.includes("url=")) {
      const parsed = new URL(href);
      const realUrl = parsed.searchParams.get("url");
      if (realUrl) return realUrl.split("?")[0];
    }
    if (
      href.includes("falabella.com.co") ||
      href.includes("alkosto.com") ||
      href.includes("ktronix.com")
    ) {
      return href.split("?")[0];
    }
    return href;
  } catch {
    return href;
  }
}

// 1. MercadoLibre Colombia (API pública real, sin bloqueos)
async function buscarMercadoLibre() {
  const queries = [
    "portatil ryzen 3 8gb ssd",
    "portatil ryzen 5 16gb ssd",
    "portatil gamer rtx 4060 OR rtx 4070",
    "macbook pro m3 OR m4",
  ];
  const resultados = [];

  for (const q of queries) {
    try {
      const url = `https://api.mercadolibre.com/sites/MCO/search?q=${encodeURIComponent(q)}&category=MCO1652&condition=new&limit=6`;
      const res = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0" } });
      if (!res.ok) continue;
      const data = await res.json();
      for (const item of data.results || []) {
        if (item.price > 1100000 && item.permalink) {
          resultados.push({
            titulo: item.title,
            precio: Math.round(item.price),
            url: item.permalink,
            tienda: "MercadoLibre",
          });
        }
      }
    } catch (e) {
      console.log("ML aviso:", e.message);
    }
  }
  return resultados;
}

// 2. Playwright para leer gamas baja, media y GAMER ALTA en tiendas reales
async function buscarConNavegador() {
  const resultados = [];
  let browser;
  try {
    browser = await chromium.launch({ headless: true });
    const context = await browser.newContext({
      userAgent:
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36",
    });
    const page = await context.newPage();

    const fuentes = [
      {
        nombre: "Alkosto",
        url: "https://www.alkosto.com/computadores-tablet/computadores-portatiles/c/BI_104_ALKOS",
      },
      {
        nombre: "Alkosto",
        url: "https://www.alkosto.com/computadores-tablet/computadores-portatiles/portatiles-gaming/c/BI_104_GAMING_ALKOS",
      },
      {
        nombre: "Ktronix",
        url: "https://www.ktronix.com/computadores-tablet/computadores-portatiles/c/BI_104_KTRON",
      },
      {
        nombre: "Falabella",
        url: "https://www.falabella.com.co/falabella-co/category/cat1361001/Computadores-Portatiles",
      },
      {
        nombre: "Falabella",
        url: "https://www.falabella.com.co/falabella-co/category/cat1361001/Computadores-Portatiles?f.product.attribute.Tipo_de_computador=Gamer",
      },
      {
        nombre: "Falabella",
        url: "https://www.falabella.com.co/falabella-co/category/cat1361001/Computadores-Portatiles?sortBy=derived.price.search%2Cdesc",
      },
      {
        nombre: "Éxito",
        url: "https://www.exito.com/tecnologia/computadores/portatiles",
      },
    ];

    for (const fuente of fuentes) {
      try {
        console.log(`Revisando ${fuente.nombre}...`);
        await page.goto(fuente.url, { waitUntil: "domcontentloaded", timeout: 25000 });
        await page.waitForTimeout(4000);

        const items = await page.evaluate((nombreTienda) => {
          const encontrados = [];
          const enlaces = Array.from(document.querySelectorAll("a[href]"));

          for (const a of enlaces) {
            const href = a.href || "";
            const texto = (a.innerText || "").replace(/\s+/g, " ").trim();
            if (
              texto.length > 20 &&
              /portátil|portatil|laptop|macbook|ideapad|vivobook|pavilion|nitro|tuf|victus|rog|legion|predator|omen|loq|katana|stealth/i.test(texto) &&
              /\$/.test(texto) &&
              !href.includes("/search") &&
              !href.includes("/category/")
            ) {
              const matchesPrecio = Array.from(texto.matchAll(/\$\s?([\d.]{6,11})/g));
              const preciosValidos = matchesPrecio
                .map((m) => parseInt(m[1].replace(/\./g, ""), 10))
                .filter((p) => p >= 1100000 && p <= 25000000);

              if (preciosValidos.length > 0) {
                // Toma el precio MÁS BAJO válido (el precio de hoy en oferta, no el tachado)
                const precioHoy = Math.min(...preciosValidos);
                encontrados.push({
                  titulo: texto.split("$")[0].trim().slice(0, 120),
                  precio: precioHoy,
                  url: href,
                  tienda: nombreTienda,
                });
              }
            }
          }

          const unicos = [];
          const vistos = new Set();
          for (const it of encontrados) {
            if (!vistos.has(it.url)) {
              vistos.add(it.url);
              unicos.push(it);
            }
            if (unicos.length >= 10) break;
          }
          return unicos;
        }, fuente.nombre);

        for (const it of items) {
          it.url = limpiarUrl(it.url);
        }

        console.log(`${fuente.nombre}: ${items.length} equipos reales encontrados.`);
        resultados.push(...items);
      } catch (err) {
        console.log(`No se pudo leer ${fuente.nombre}:`, err.message);
      }
    }
  } finally {
    if (browser) await browser.close();
  }
  return resultados;
}

async function actualizarCatalogo() {
  console.log("Iniciando búsqueda real en todas las gamas de Colombia...");

  const [mlItems, webItems] = await Promise.all([
    buscarMercadoLibre(),
    buscarConNavegador(),
  ]);

  // Quitar duplicados globales por URL limpia
  const mapa = new Map();
  for (const item of [...webItems, ...mlItems]) {
    const clean = limpiarUrl(item.url);
    if (clean && !mapa.has(clean)) {
      mapa.set(clean, { ...item, url: clean });
    }
  }

  const todosReales = Array.from(mapa.values());
  console.log(`Total de portátiles REALES únicos recopilados hoy: ${todosReales.length}`);

  if (todosReales.length === 0) {
    throw new Error("No se encontraron productos disponibles en ninguna tienda hoy.");
  }

  const prompt = `
    Actúa como experto en hardware en Colombia.
    Aquí tienes una lista REAL de portátiles disponibles HOY en varias tiendas de Colombia (con su precio de hoy y link directo ya limpio):
    ${JSON.stringify(todosReales, null, 2)}

    Elige hasta 18 equipos distribuidos en TODOS los rangos de precio:
    - Económicos ($1.200.000 - $2.500.000)
    - Gama media ($2.600.000 - $4.500.000)
    - Gamer / Diseño ($4.600.000 - $7.900.000)
    - Gama alta / Gamer extremo ($8.000.000 - $18.000.000+)

    Reglas ESTRICTAS:
    1. NO inventes ni modifiques el campo "url", "precio" ni "tienda". Cópialos EXACTAMENTE de la lista.
    2. Extrae "marca", "modelo", "procesadorNombre", "ram" (número entero en GB) y "disco" (número entero en GB: 256, 512, 1000 o 2000).
    3. En "usos", asigna una o más de estas categorías exactas: "Estudiar", "Oficina", "Diseño", "Juegos".
    4. Responde ÚNICAMENTE con un objeto JSON válido (sin texto extra ni bloques markdown):

    {
      "equipos": [
        {
          "marca": "Lenovo",
          "modelo": "IdeaPad Slim 3",
          "procesadorNombre": "AMD Ryzen 3 7320U",
          "ram": 8,
          "disco": 256,
          "tipo": "SSD",
          "precio": 1499900,
          "tienda": "Alkosto",
          "url": "https://www.alkosto.com/...",
          "usos": ["Estudiar", "Oficina"]
        }
      ]
    }
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3.5-flash-lite",
    contents: prompt,
    config: {
      temperature: 0.1,
    },
  });

  let texto = response.text.trim();import { GoogleGenAI } from "@google/genai";
import { chromium } from "playwright";
import fs from "fs";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

// Limpia URLs de seguimiento de Alkosto/Ktronix y Falabella para evitar errores al hacer clic
function limpiarUrl(href) {
  if (!href) return "";
  try {
    if (href.includes("url=")) {
      const parsed = new URL(href);
      const realUrl = parsed.searchParams.get("url");
      if (realUrl) return realUrl.split("?")[0];
    }
    if (
      href.includes("falabella.com.co") ||
      href.includes("alkosto.com") ||
      href.includes("ktronix.com")
    ) {
      return href.split("?")[0];
    }
    return href;
  } catch {
    return href;
  }
}

// 1. MercadoLibre Colombia (API pública real, sin bloqueos)
async function buscarMercadoLibre() {
  const queries = [
    "portatil ryzen 3 8gb ssd",
    "portatil ryzen 5 16gb ssd",
    "portatil gamer rtx 4060 OR rtx 4070",
    "macbook pro m3 OR m4",
  ];
  const resultados = [];

  for (const q of queries) {
    try {
      const url = `https://api.mercadolibre.com/sites/MCO/search?q=${encodeURIComponent(q)}&category=MCO1652&condition=new&limit=6`;
      const res = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0" } });
      if (!res.ok) continue;
      const data = await res.json();
      for (const item of data.results || []) {
        if (item.price > 1100000 && item.permalink) {
          resultados.push({
            titulo: item.title,
            precio: Math.round(item.price),
            url: item.permalink,
            tienda: "MercadoLibre",
          });
        }
      }
    } catch (e) {
      console.log("ML aviso:", e.message);
    }
  }
  return resultados;
}

// 2. Playwright para leer gamas baja, media y GAMER ALTA en tiendas reales
async function buscarConNavegador() {
  const resultados = [];
  let browser;
  try {
    browser = await chromium.launch({ headless: true });
    const context = await browser.newContext({
      userAgent:
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36",
    });
    const page = await context.newPage();

    const fuentes = [
      {
        nombre: "Alkosto",
        url: "https://www.alkosto.com/computadores-tablet/computadores-portatiles/c/BI_104_ALKOS",
      },
      {
        nombre: "Alkosto",
        url: "https://www.alkosto.com/computadores-tablet/computadores-portatiles/portatiles-gaming/c/BI_104_GAMING_ALKOS",
      },
      {
        nombre: "Ktronix",
        url: "https://www.ktronix.com/computadores-tablet/computadores-portatiles/c/BI_104_KTRON",
      },
      {
        nombre: "Falabella",
        url: "https://www.falabella.com.co/falabella-co/category/cat1361001/Computadores-Portatiles",
      },
      {
        nombre: "Falabella",
        url: "https://www.falabella.com.co/falabella-co/category/cat1361001/Computadores-Portatiles?f.product.attribute.Tipo_de_computador=Gamer",
      },
      {
        nombre: "Falabella",
        url: "https://www.falabella.com.co/falabella-co/category/cat1361001/Computadores-Portatiles?sortBy=derived.price.search%2Cdesc",
      },
      {
        nombre: "Éxito",
        url: "https://www.exito.com/tecnologia/computadores/portatiles",
      },
    ];

    for (const fuente of fuentes) {
      try {
        console.log(`Revisando ${fuente.nombre}...`);
        await page.goto(fuente.url, { waitUntil: "domcontentloaded", timeout: 25000 });
        await page.waitForTimeout(4000);

        const items = await page.evaluate((nombreTienda) => {
          const encontrados = [];
          const enlaces = Array.from(document.querySelectorAll("a[href]"));

          for (const a of enlaces) {
            const href = a.href || "";
            const texto = (a.innerText || "").replace(/\s+/g, " ").trim();
            if (
              texto.length > 20 &&
              /portátil|portatil|laptop|macbook|ideapad|vivobook|pavilion|nitro|tuf|victus|rog|legion|predator|omen|loq|katana|stealth/i.test(texto) &&
              /\$/.test(texto) &&
              !href.includes("/search") &&
              !href.includes("/category/")
            ) {
              const matchesPrecio = Array.from(texto.matchAll(/\$\s?([\d.]{6,11})/g));
              const preciosUnicos = Array.from(
                new Set(
                  matchesPrecio
                    .map((m) => parseInt(m[1].replace(/\./g, ""), 10))
                    .filter((p) => p >= 1100000 && p <= 25000000)
                )
              ).sort((a, b) => a - b);

              if (preciosUnicos.length > 0) {
                // Si hay 3+ precios (banco/Nequi/CMR, precio general de hoy y tachado), toma el de hoy
                const precioHoy = preciosUnicos.length >= 3 ? preciosUnicos[1] : preciosUnicos[0];
                encontrados.push({
                  titulo: texto.split("$")[0].trim().slice(0, 120),
                  precio: precioHoy,
                  url: href,
                  tienda: nombreTienda,
                });
              }
            }
          }

          const unicos = [];
          const vistos = new Set();
          for (const it of encontrados) {
            if (!vistos.has(it.url)) {
              vistos.add(it.url);
              unicos.push(it);
            }
            if (unicos.length >= 10) break;
          }
          return unicos;
        }, fuente.nombre);

        for (const it of items) {
          it.url = limpiarUrl(it.url);
        }

        console.log(`${fuente.nombre}: ${items.length} equipos reales encontrados.`);
        resultados.push(...items);
      } catch (err) {
        console.log(`No se pudo leer ${fuente.nombre}:`, err.message);
      }
    }
  } finally {
    if (browser) await browser.close();
  }
  return resultados;
}

async function actualizarCatalogo() {
  console.log("Iniciando búsqueda real en todas las gamas de Colombia...");

  const [mlItems, webItems] = await Promise.all([
    buscarMercadoLibre(),
    buscarConNavegador(),
  ]);

  // Quitar duplicados globales por URL limpia
  const mapa = new Map();
  for (const item of [...webItems, ...mlItems]) {
    const clean = limpiarUrl(item.url);
    if (clean && !mapa.has(clean)) {
      mapa.set(clean, { ...item, url: clean });
    }
  }

  const todosReales = Array.from(mapa.values());
  console.log(`Total de portátiles REALES únicos recopilados hoy: ${todosReales.length}`);

  if (todosReales.length === 0) {
    throw new Error("No se encontraron productos disponibles en ninguna tienda hoy.");
  }

  const prompt = `
    Actúa como experto en hardware en Colombia.
    Aquí tienes una lista REAL de portátiles disponibles HOY en varias tiendas de Colombia (con su precio de hoy y link directo ya limpio):
    ${JSON.stringify(todosReales, null, 2)}

    Elige hasta 18 equipos distribuidos en TODOS los rangos de precio:
    - Económicos ($1.200.000 - $2.500.000)
    - Gama media ($2.600.000 - $4.500.000)
    - Gamer / Diseño ($4.600.000 - $7.900.000)
    - Gama alta / Gamer extremo ($8.000.000 - $18.000.000+)

    Reglas ESTRICTAS:
    1. NO inventes ni modifiques el campo "url", "precio" ni "tienda". Cópialos EXACTAMENTE de la lista.
    2. Extrae "marca", "modelo", "procesadorNombre", "ram" (número entero en GB) y "disco" (número entero en GB: 256, 512, 1000 o 2000).
    3. En "usos", asigna una o más de estas categorías exactas: "Estudiar", "Oficina", "Diseño", "Juegos".
    4. Responde ÚNICAMENTE con un objeto JSON válido (sin texto extra ni bloques markdown):

    {
      "equipos": [
        {
          "marca": "Lenovo",
          "modelo": "IdeaPad Slim 3",
          "procesadorNombre": "AMD Ryzen 3 7320U",
          "ram": 8,
          "disco": 256,
          "tipo": "SSD",
          "precio": 1499900,
          "tienda": "Alkosto",
          "url": "https://www.alkosto.com/...",
          "usos": ["Estudiar", "Oficina"]
        }
      ]
    }
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3.5-flash-lite",
    contents: prompt,
    config: {
      temperature: 0.1,
    },
  });

  let texto = response.text.trim();
  if (texto.startsWith("```")) {
    texto = texto.replace(/^```json?\n?/, "").replace(/\n?```$/, "");
  }

  const datos = JSON.parse(texto);
  const fechaHoy = new Date().toISOString().split("T")[0];

  const contenidoJS = `const fechaCatalogo = "${fechaHoy}";\n\nconst equipos = ${JSON.stringify(datos.equipos, null, 2)};\n`;

  fs.writeFileSync("catalogo.js", contenidoJS, "utf-8");
  console.log(`¡Listo! Se guardaron ${datos.equipos.length} equipos REALES de distintas tiendas el ${fechaHoy}.`);
}

actualizarCatalogo().catch((err) => {
  console.error("Error actualizando catálogo:", err);
  process.exit(1);
});
  if (texto.startsWith("```")) {
    texto = texto.replace(/^```json?\n?/, "").replace(/\n?```$/, "");
  }

  const datos = JSON.parse(texto);
  const fechaHoy = new Date().toISOString().split("T")[0];

  const contenidoJS = `const fechaCatalogo = "${fechaHoy}";\n\nconst equipos = ${JSON.stringify(datos.equipos, null, 2)};\n`;

  fs.writeFileSync("catalogo.js", contenidoJS, "utf-8");
  console.log(`¡Listo! Se guardaron ${datos.equipos.length} equipos REALES de distintas tiendas el ${fechaHoy}.`);
}

actualizarCatalogo().catch((err) => {
  console.error("Error actualizando catálogo:", err);
  process.exit(1);
});
