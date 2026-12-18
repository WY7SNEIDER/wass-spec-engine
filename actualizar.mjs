import { GoogleGenAI } from "@google/genai";
import { chromium } from "playwright";
import fs from "fs";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

// 1. MercadoLibre Colombia (API pública real, sin bloqueos)
async function buscarMercadoLibre() {
  const queries = [
    "portatil ryzen 3 8gb ssd",
    "portatil ryzen 5 16gb ssd",
    "portatil gamer rtx 3050 OR rtx 4050",
    "macbook air m2 OR m3",
  ];
  const resultados = [];

  for (const q of queries) {
    try {
      const url = `https://api.mercadolibre.com/sites/MCO/search?q=${encodeURIComponent(q)}&category=MCO1652&condition=new&limit=8`;
      const res = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0" } });
      if (!res.ok) continue;
      const data = await res.json();
      for (const item of data.results || []) {
        if (item.price > 1000000 && item.permalink) {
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

// 2. Playwright para leer tiendas reales (Alkosto, Ktronix, Falabella, Éxito)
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

    const tiendas = [
      {
        nombre: "Alkosto",
        url: "https://www.alkosto.com/computadores-tablet/computadores-portatiles/c/BI_104_ALKOS",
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
        nombre: "Éxito",
        url: "https://www.exito.com/tecnologia/computadores/portatiles",
      },
    ];

    for (const tienda of tiendas) {
      try {
        console.log(`Revisando ${tienda.nombre}...`);
        await page.goto(tienda.url, { waitUntil: "domcontentloaded", timeout: 25000 });
        await page.waitForTimeout(4000);

        const items = await page.evaluate((nombreTienda) => {
          const encontrados = [];
          const enlaces = Array.from(document.querySelectorAll("a[href]"));

          for (const a of enlaces) {
            const href = a.href || "";
            const texto = (a.innerText || "").replace(/\s+/g, " ").trim();
            // Filtrar solo enlaces que parezcan un portátil con precio
            if (
              texto.length > 20 &&
              /portátil|portatil|laptop|macbook|ideapad|vivobook|pavilion|nitro|tuf|victus/i.test(texto) &&
              /\$/.test(texto) &&
              !href.includes("/search") &&
              !href.includes("/category/")
            ) {
              const matchPrecio = texto.match(/\$\s?([\d.]{6,11})/);
              if (matchPrecio) {
                const precioNum = parseInt(matchPrecio[1].replace(/\./g, ""), 10);
                if (precioNum >= 1100000 && precioNum <= 25000000) {
                  encontrados.push({
                    titulo: texto.split("$")[0].trim().slice(0, 110),
                    precio: precioNum,
                    url: href,
                    tienda: nombreTienda,
                  });
                }
              }
            }
          }

          // Quitar duplicados por URL y limitar a 10 por tienda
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
        }, tienda.nombre);

        console.log(`${tienda.nombre}: ${items.length} equipos reales encontrados.`);
        resultados.push(...items);
      } catch (err) {
        console.log(`No se pudo leer ${tienda.nombre}:`, err.message);
      }
    }
  } finally {
    if (browser) await browser.close();
  }
  return resultados;
}

async function actualizarCatalogo() {
  console.log("Iniciando búsqueda real en múltiples tiendas de Colombia...");

  const [mlItems, webItems] = await Promise.all([
    buscarMercadoLibre(),
    buscarConNavegador(),
  ]);

  const todosReales = [...webItems, ...mlItems];
  console.log(`Total de portátiles REALES recopilados hoy: ${todosReales.length}`);

  if (todosReales.length === 0) {
    throw new Error("No se encontraron productos disponibles en ninguna tienda hoy.");
  }

  const prompt = `
    Actúa como experto en hardware en Colombia.
    Aquí tienes una lista REAL de portátiles disponibles HOY en varias tiendas de Colombia (con su precio y link directo exacto):
    ${JSON.stringify(todosReales, null, 2)}

    Elige exactamente 12 equipos (los mejores en calidad-precio, variando tiendas y precios desde los más económicos hasta gama alta).
    Reglas ESTRICTAS:
    1. NO inventes ni modifiques el campo "url", "precio" ni "tienda". Cópialos EXACTAMENTE de la lista.
    2. Extrae "marca", "modelo", "procesadorNombre", "ram" (número entero en GB, si no aparece estima según gama: 8 o 16) y "disco" (número entero en GB: 256, 512 o 1000).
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
