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

const url = `https://api.mercadolibre.com/sites/MCO/search?q=${encodeURIComponent(q)}&category=MCO1652&condition=new&limit=30`;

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
for (let i = 0; i < 6; i++) {
  await page.mouse.wheel(0, 3000);
  await page.waitForTimeout(800);
}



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

if (unicos.length >= 40) break;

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



const POR_CATEGORIA = 15;
// Primero las categorías con menos equipos disponibles
const CATEGORIAS = [
  ["Juegos", 2000000, 15000000],
  ["Diseño", 2000000, 15000000],
  ["Estudiar", 1500000, 12000000],
  ["Oficina", 1500000, 12000000],
];
const TOTAL = POR_CATEGORIA * CATEGORIAS.length;

// Abre la página del producto y confirma que se pueda comprar
async function revisarProducto(page, url) {
  try {
    const res = await page.goto(url, { waitUntil: "domcontentloaded", timeout: 25000 });
    if (!res || !res.ok()) return false;
    await page.waitForTimeout(2500);
    return await page.evaluate(() => {
      const datos = Array.from(document.querySelectorAll('script[type="application/ld+json"]'))
        .map((s) => s.textContent).join(" ");
      if (/OutOfStock|SoldOut|Discontinued/i.test(datos)) return false;
      if (/InStock/i.test(datos)) return true;
      return Array.from(document.querySelectorAll("button")).some(
        (b) => !b.disabled && /agregar al carr|añadir al carr|comprar/i.test(b.innerText)
      );
    });
  } catch {
    return false;
  }
}

// Tarjeta dedicada, memoria y disco suman puntos
const puntos = (c) => (/integrada/i.test(c.gpu) ? 0 : 3) + Math.min(c.ram, 32) / 8 + Math.min(c.disco, 2000) / 512;

// 15 equipos por categoría, repartidos a lo largo de su rango de precios
async function elegirDisponibles(candidatos) {
  const browser = await chromium.launch({ headless: true });
  const elegidos = [];
  const revisados = new Set();
  try {
    const page = await browser.newPage();
    for (const [uso, min, max] of CATEGORIAS) {
      let cuantos = 0;
      for (let k = 0; k < POR_CATEGORIA; k++) {
        const meta = min + (k * (max - min)) / (POR_CATEGORIA - 1);
        const opciones = candidatos
          .filter((c) => !revisados.has(c.url) && c.usos.includes(uso) && c.precio >= min && c.precio <= max)
          // Los que salieron ayer quedan de últimos, para que el catálogo varíe
          // Cerca del precio buscado gana el de mejores características; si empatan, el más barato
          .sort((a, b) => {
            const lejos = (c) => Math.max(0, Math.round(Math.abs(c.precio - meta) / 500000) - 1);
            return lejos(a) - lejos(b) || puntos(b) - puntos(a) || a.precio - b.precio;
          });
        for (const c of opciones) {
          revisados.add(c.url);
          if (await revisarProducto(page, c.url)) {
            elegidos.push(c);
            cuantos++;
            break;
          }
        }
      }
      console.log(`${uso}: ${cuantos} de ${POR_CATEGORIA}`);
    }
  } finally {
    await browser.close();
  }
  return elegidos;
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



const prompt = `Para cada portátil de la lista extrae sus datos a partir del título.
Responde SOLO un arreglo JSON, sin texto extra:
[{"id":0,"marca":"","modelo":"","procesadorNombre":"","gpu":"Integrada","ram":8,"disco":256,"tipo":"SSD","usos":["Estudiar"]}]
"usos" solo puede tener: "Estudiar", "Oficina", "Diseño", "Juegos".
Omite lo que no sea un portátil o no diga RAM y disco. No inventes datos.
Lista: ${JSON.stringify(todosReales.map((p, id) => ({ id, titulo: p.titulo })))}`;

// Si Gemini está saturado, espera y vuelve a intentar
let response;
for (let intento = 1; ; intento++) {
  try {
    response = await ai.models.generateContent({
    model: "gemini-3.5-flash-lite",
    contents: prompt,
    config: { temperature: 0.1, responseMimeType: "application/json" },
  });
    break;
  } catch (e) {
    if (![429, 500, 503].includes(e.status) || intento === 5) throw e;
    console.log(`Gemini ocupado, reintento ${intento} en ${intento} min...`);
    await new Promise((r) => setTimeout(r, intento * 60000));
  }
}

// El precio, la tienda y el enlace salen de la tienda, nunca de la IA
const candidatos = JSON.parse(response.text)
  .filter((d) => todosReales[d.id] && d.ram > 0 && d.disco > 0 && Array.isArray(d.usos))
  .map(({ id, ...d }) => ({
    ...d,
    precio: todosReales[id].precio,
    tienda: todosReales[id].tienda,
    url: todosReales[id].url,
  }));

const equipos = await elegirDisponibles(candidatos);
if (equipos.length !== TOTAL) {
  // No se toca el catálogo anterior
  throw new Error(`Solo hay ${equipos.length} equipos disponibles de ${TOTAL}.`);
}

const fechaHoy = new Date().toISOString().split("T")[0];



const contenidoJS = `const fechaCatalogo = "${fechaHoy}";\n\nconst equipos = ${JSON.stringify(equipos, null, 2)};\n`;



fs.writeFileSync("catalogo.js", contenidoJS, "utf-8");

console.log(`¡Listo! Se guardaron ${equipos.length} equipos REALES de distintas tiendas el ${fechaHoy}.`);

}



actualizarCatalogo().catch((err) => {

console.error("Error actualizando catálogo:", err);

process.exit(1);

});
