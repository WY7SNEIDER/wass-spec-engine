import { GoogleGenAI } from "@google/genai";
import fs from "fs";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

// Genera un enlace de búsqueda real y seguro según la tienda (evita errores 404)
function generarUrlSegura(tienda, marca, modelo) {
  const q = encodeURIComponent(`${marca} ${modelo}`);
  const t = (tienda || "").toLowerCase();

  if (t.includes("exito") || t.includes("éxito")) {
    return "https://www.exito.com/" + q + "?_q=" + q + "&map=ft";
  }
  if (t.includes("falabella")) {
    return "https://www.falabella.com.co/falabella-co/search?Ntt=" + q;
  }
  if (t.includes("alkosto")) {
    return "https://www.alkosto.com/search/?text=" + q;
  }
  if (t.includes("ktronix")) {
    return "https://www.ktronix.com/search/?text=" + q;
  }
  if (t.includes("jumbo")) {
    return "https://www.jumbocolombia.com/search?_q=" + q;
  }
  if (t.includes("carulla")) {
    return "https://www.carulla.com/" + q + "?_q=" + q + "&map=ft";
  }
  if (t.includes("olimpica") || t.includes("olímpica")) {
    return "https://www.olimpica.com/" + q + "?_q=" + q + "&map=ft";
  }
  if (t.includes("mercadolibre")) {
    const slug = (marca + "-" + modelo).toLowerCase().replace(/\s+/g, "-");
    return "https://listado.mercadolibre.com.co/" + encodeURIComponent(slug);
  }

  return "https://www.google.com/search?tbm=shop&q=" + q + "+colombia";
}

// Verifica si el enlace responde correctamente (sin 404)
async function enlaceFunciona(url) {
  try {
    const res = await fetch(url, {
      method: "GET",
      headers: { "User-Agent": "Mozilla/5.0" },
      signal: AbortSignal.timeout(6000),
    });
    return res.status >= 200 && res.status < 400;
  } catch {
    return false;
  }
}

async function actualizarCatalogo() {
  console.log("Consultando IA para equipos reales y verificando enlaces...");

  const prompt = `
    Actúa como experto en hardware y comparador de precios en Colombia.
    Sugiere exactamente 12 computadores portátiles REALES y populares que se venden normalmente en Colombia (en pesos colombianos COP) distribuidos en tiendas como:
    Falabella, Éxito, Carulla, Jumbo, Alkosto, Ktronix, Olímpica o MercadoLibre Colombia.

    Deben cubrir desde gama básica (~$1.400.000) hasta gama alta (~$15.000.000) para estas 4 categorías de uso:
    - "Estudiar"
    - "Oficina"
    - "Diseño"
    - "Juegos"

    Reglas estrictas:
    1. Usa modelos REALES y conocidos (ej: Lenovo IdeaPad Slim 3, ASUS Vivobook 15/16, HP Pavilion, Acer Nitro V15, ASUS TUF Gaming, Apple MacBook Air M2/M3).
    2. El campo "precio" debe ser un número entero sin puntos ni signos (ej: 2399000).
    3. El campo "ram" y "disco" deben ser números enteros en GB (ej: 16 para 16GB, 1000 para 1TB).
    4. Responde ÚNICAMENTE con un objeto JSON válido (sin texto extra ni bloques de código markdown):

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

  const equiposVerificados = [];
  for (const pc of datos.equipos) {
    pc.url = generarUrlSegura(pc.tienda, pc.marca, pc.modelo);

    const ok = await enlaceFunciona(pc.url);
    if (!ok) {
      pc.url = "[https://www.google.com/search?tbm=shop&q=](https://www.google.com/search?tbm=shop&q=)" + encodeURIComponent(pc.marca + " " + pc.modelo + " colombia");
    }
    equiposVerificados.push(pc);
  }

  const contenidoJS = `const fechaCatalogo = "${fechaHoy}";\n\nconst equipos = ${JSON.stringify(equiposVerificados, null, 2)};\n`;

  fs.writeFileSync("catalogo.js", contenidoJS, "utf-8");
  console.log(`¡Listo! Se guardaron ${equiposVerificados.length} equipos con enlaces verificados.`);
}

actualizarCatalogo().catch((err) => {
  console.error("Error actualizando catálogo:", err);
  process.exit(1);
});
