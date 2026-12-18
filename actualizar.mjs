import { GoogleGenAI } from "@google/genai";
import fs from "fs";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

async function actualizarCatalogo() {
  console.log("Buscando las mejores ofertas de portátiles en toda Colombia...");

  const prompt = `
    Actúa como un experto en hardware y comparador de precios en Colombia.
    Usa la búsqueda en Google para encontrar computadores portátiles REALES y disponibles HOY en Colombia con precios actualizados en pesos colombianos (COP).

    NO te limites a Alkosto o Ktronix. Busca y compara en TODAS las tiendas confiables del país, incluyendo:
    - Falabella Colombia
    - Éxito / Carulla (Tecnología)
    - Jumbo / Metro (Cencosud)
    - Alkosto / Ktronix / Alkomprar
    - Olímpica
    - Panamericana
    - Tiendas oficiales en MercadoLibre Colombia o Amazon con envío gratis a Colombia

    Elige exactamente 12 equipos (3 por cada categoría de presupuesto: básico, gama media y gama alta) que ofrezcan la MEJOR relación calidad-precio y las mejores especificaciones posibles al menor precio del mercado hoy.
    Deben cubrir estas 4 categorías de uso:
    - "Estudiar"
    - "Oficina"
    - "Diseño"
    - "Juegos"

    Reglas estrictas:
    1. Para cada equipo, elige la tienda que lo tenga MÁS BARATO hoy.
    2. El campo "precio" debe ser un número entero sin puntos ni signos (ej: 2399000).
    3. El campo "ram" y "disco" deben ser números enteros en GB (ej: 16 para 16GB, 1000 para 1TB).
    4. El campo "url" debe ser el enlace directo real al producto en la tienda encontrada.
    5. Responde ÚNICAMENTE con un objeto JSON válido (sin texto extra ni bloques de código markdown) con esta estructura exacta:

    {
      "fechaCatalogo": "YYYY-MM-DD",
      "equipos": [
        {
          "marca": "Lenovo",
          "modelo": "IdeaPad Slim 3",
          "procesadorNombre": "AMD Ryzen 5 7520U",
          "ram": 16,
          "disco": 512,
          "tipo": "SSD",
          "precio": 1899900,
          "tienda": "Falabella",
          "url": "https://www.falabella.com.co/...",
          "usos": ["Estudiar", "Oficina"]
        }
      ]
    }
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3.5-flash-lite",
    contents: prompt,
    config: {
      tools: [{ googleSearch: {} }],
      temperature: 0.1,
    },
  });

  let texto = response.text.trim();
  if (texto.startsWith("```")) {
    texto = texto.replace(/^```json?\n?/, "").replace(/\n?```$/, "");
  }

  const datos = JSON.parse(texto);
  datos.fechaCatalogo = new Date().toISOString().split("T")[0];

  const contenidoJS = `const fechaCatalogo = "${datos.fechaCatalogo}";\n\nconst equipos = ${JSON.stringify(datos.equipos, null, 2)};\n`;

  fs.writeFileSync("catalogo.js", contenidoJS, "utf-8");
  console.log(`¡Listo! Se actualizaron ${datos.equipos.length} equipos de distintas tiendas el ${datos.fechaCatalogo}.`);
}

actualizarCatalogo().catch((err) => {
  console.error("Error actualizando catálogo:", err);
  process.exit(1);
});
