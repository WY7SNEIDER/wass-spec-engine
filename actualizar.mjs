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



const paginas = fuentes.flatMap((f) => [1, 2, 3, 4, 5, 6].map((n) => ({
  nombre: f.nombre,
  url: n === 1 ? f.url : `${f.url}${f.url.includes("?") ? "&" : "?"}page=${n}`,
})));
for (const fuente of paginas) {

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

let tarjeta = a;
for (let n = 0; n < 5 && !tarjeta.innerText.includes("$"); n++) {
  const padre = tarjeta.parentElement;
  if (!padre || Array.from(padre.querySelectorAll("a[href]")).some((o) => o.href !== href)) break;
  tarjeta = padre;
}
const texto = (tarjeta.innerText || "").replace(/\s+/g, " ").trim();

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



const POR_CATEGORIA = 7;
// Primero las categorías con menos equipos disponibles
const CATEGORIAS = [
  ["Diseño", 2000000, 15000000],
  ["Juegos", 2000000, 15000000],
  ["Estudiar", 1500000, 12000000],
  ["Oficina", 1500000, 12000000],
];
const TOTAL = POR_CATEGORIA * CATEGORIAS.length;

// Llena los cupos que falten con equipos de ayer que sigan disponibles, con el precio de hoy
async function completarConAnteriores(equipos) {
  if (equipos.length >= TOTAL || !fs.existsSync("catalogo.js")) return;
  const texto = fs.readFileSync("catalogo.js", "utf-8").match(/const equipos = (\[[\s\S]*\]);/);
  if (!texto) return;
  const usados = new Set(equipos.map((e) => e.url));
  const browser = await chromium.launch({ headless: true });
  try {
    const page = await browser.newPage();
    for (const c of JSON.parse(texto[1])) {
      const uso = CATEGORIAS.map(([u]) => u).find((u) =>
        c.usos.includes(u) && equipos.filter((e) => e.usos[0] === u).length < POR_CATEGORIA);
      if (!uso || usados.has(c.url) || !(await revisarProducto(page, c.url, c.precio)) !== "si") continue;
      const nuevo = { ...c, usos: [uso] };
      const repetido = equipos.some((e) => e.marca === nuevo.marca && e.modelo === nuevo.modelo &&
        e.ram === nuevo.ram && e.disco === nuevo.disco && e.precio === nuevo.precio);
      if (!repetido) {
        equipos.push(nuevo);
        usados.add(c.url);
      }
    }
  } finally {
    await browser.close();
  }
}

// Abre la página del producto y confirma que se pueda comprar
// Precio que aparece entre el título y el botón de compra
function precioPrincipal(titulo, texto) {
  const inicio = titulo ? texto.indexOf(titulo) : -1;
  if (inicio < 0) return 0;
  const despues = texto.slice(inicio + titulo.length);
  const fin = despues.search(/agregar al carr|añadir al carr|comprar/i);
  if (fin < 0) return 0;
  const precios = (despues.slice(0, fin).match(/\$\s?\d{1,3}(\.\d{3})+/g) || [])
    .map((p) => Number(p.replace(/\D/g, "")));
  // Con tres precios, el primero suele ser el exclusivo de una tarjeta
  return precios.length >= 3 ? precios[1] : precios[0] || 0;
}

async function consultarProducto(page, url, precio) {
  try {
    const res = await page.goto(url, { waitUntil: "domcontentloaded", timeout: 25000 });
    if (res && [404, 410].includes(res.status())) return "agotado";
    if (!res || !res.ok()) return "duda";
    // Si la tienda manda a otra página (inicio, listado), el enlace no sirve
    const producto = new URL(url).pathname.split("/").filter(Boolean).pop();
    if (!page.url().includes(producto)) return "duda";
    await page.waitForTimeout(2500);
    // El precio debe ser el principal del producto, no cualquiera de la página
    if (precio) {
      const [titulo, texto] = await page.evaluate(() => [
        document.querySelector("h1")?.innerText || "", document.body.innerText]);
      if (precioPrincipal(titulo, texto) !== precio) return "duda";
    }
    return await page.evaluate(() => {
      const datos = Array.from(document.querySelectorAll('script[type="application/ld+json"]'))
        .map((s) => s.textContent).join(" ");
      if (/OutOfStock|SoldOut|Discontinued/i.test(datos)) return "agotado";
      if (/InStock/i.test(datos)) return "si";
      const boton = Array.from(document.querySelectorAll("button")).some(
        (b) => !b.disabled && /agregar al carr|añadir al carr|comprar/i.test(b.innerText)
      );
      if (boton) return "si";
      return /producto agotado|sin existencias|no disponible/i.test(document.body.innerText) ? "agotado" : "duda";
    });
  } catch {
    return "duda";
  }
}

const estados = new Map();
async function revisarProducto(page, url, precio) {
  if (!estados.has(url)) estados.set(url, await consultarProducto(page, url, precio));
  return estados.get(url);
}

// Memoria de fichas ya leídas: se usa cuando Gemini no responde
function usarFichas(leidos, productos) {
  const fichas = fs.existsSync("fichas.json") ? JSON.parse(fs.readFileSync("fichas.json", "utf-8")) : {};
  if (fs.existsSync("catalogo.js")) {
    const m = fs.readFileSync("catalogo.js", "utf-8").match(/const equipos = (\[[\s\S]*\]);/);
    if (m) for (const e of JSON.parse(m[1])) fichas[e.url] ??= e;
  }
  for (const c of leidos) fichas[c.url] = c;
  fs.writeFileSync("fichas.json", JSON.stringify(fichas), "utf-8");
  const yaLeidos = new Set(leidos.map((c) => c.url));
  const recordados = productos
    .filter((p) => fichas[p.url] && !yaLeidos.has(p.url))
    .map((p) => ({ ...fichas[p.url], precio: p.precio, tienda: p.tienda, porConfirmar: false }));
  console.log(`Fichas: ${leidos.length} leídas hoy, ${recordados.length} recordadas.`);
  return [...leidos, ...recordados];
}


// Tarjeta dedicada, memoria y disco suman puntos
const puntos = (c) => (/integrada/i.test(c.gpu) ? 0 : 3) + Math.min(c.ram, 32) / 8 + Math.min(c.disco, 2000) / 512;

// Equipos por categoría, repartidos a lo largo de su rango de precios
async function elegirDisponibles(candidatos) {
  const browser = await chromium.launch({ headless: true });
  const elegidos = [];
  const revisados = new Set();
  try {
    const page = await browser.newPage();
    // Cada categoría escoge un equipo por turno, así ninguna se queda con las sobras
    const vistos = new Set(); // mismo equipo al mismo precio, aunque sea otro enlace
    const clave = (c) => [c.marca, c.modelo, c.procesadorNombre, c.ram, c.disco, c.precio].join("|").toLowerCase();
    for (let k = 0; k < POR_CATEGORIA; k++) {
      for (const [uso, min, max] of CATEGORIAS) {
        const meta = min + (k * (max - min)) / (POR_CATEGORIA - 1);
        const opciones = candidatos
          .filter((c) => !revisados.has(c.url) && !vistos.has(clave(c)) &&
            c.usos.includes(uso) && c.precio >= min && c.precio <= max)
          // Cerca del precio buscado gana el de mejores características; si empatan, el más barato
          .sort((a, b) => {
            const lejos = (c) => Math.max(0, Math.round(Math.abs(c.precio - meta) / 500000) - 1);
            return lejos(a) - lejos(b) || puntos(b) - puntos(a) || a.precio - b.precio;
          });
        for (const c of opciones) {
          revisados.add(c.url);
          if ((await revisarProducto(page, c.url, c.precio)) === "si") {
            vistos.add(clave(c));
            elegidos.push({ ...c, usos: [uso] }); // queda en una sola categoría
            break;
          }
        }
      }
    }
    for (const [uso] of CATEGORIAS) {
      const cuantos = elegidos.filter((c) => c.usos[0] === uso).length;
      console.log(`${uso}: ${cuantos} de ${POR_CATEGORIA}`);
    }
  } finally {
    await browser.close();
  }
  console.log(`Revisados: ${revisados.size}. No confirmados como disponibles: ${revisados.size - elegidos.length}`);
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
    if (![429, 500, 503].includes(e.status) || intento === 3) {
      console.log("Gemini no respondió:", e.message);
      break;
    }
    console.log(`Gemini ocupado, reintento ${intento} en ${intento} min...`);
    await new Promise((r) => setTimeout(r, intento * 60000));
  }
}

// El precio, la tienda y el enlace salen de la tienda, nunca de la IA
let datos = [];
try {
  datos = JSON.parse(response?.text || "[]");
} catch {
  console.log("Respuesta de Gemini ilegible.");
}
let candidatos = datos
  .filter((d) => todosReales[d.id] && d.ram > 0 && d.disco > 0 && Array.isArray(d.usos))
  .map(({ id, ...d }) => ({
    ...d,
    precio: todosReales[id].precio,
    tienda: todosReales[id].tienda,
    url: todosReales[id].url,
  }));

candidatos = usarFichas(candidatos, todosReales);

// Sirve para diseño: 16 GB, 512 GB y tarjeta dedicada o procesador de gama media en adelante
for (const c of candidatos) {
  const potente = !/integrada/i.test(c.gpu) || /Ryzen (AI )?[579]|i[579]|Ultra [579]|\bM[1-5]\b/i.test(c.procesadorNombre);
  if (c.ram >= 16 && c.disco >= 512 && potente && !c.usos.includes("Diseño")) c.usos.push("Diseño");
}

const equipos = await elegirDisponibles(candidatos);
await completarConAnteriores(equipos);
if (equipos.length === 0) {
  console.log("No se pudo confirmar ningún equipo. Se conserva el catálogo anterior.");
  return;
}
console.log(`Catálogo: ${equipos.length} de ${TOTAL} equipos.`);

const fechaHoy = new Date().toISOString().split("T")[0];



// No reemplaza un catálogo de hoy que tenga más equipos; si es igual, actualiza precios
const previo = fs.existsSync("catalogo.js") ? fs.readFileSync("catalogo.js", "utf-8") : "";
if (previo.includes(`fechaCatalogo = "${fechaHoy}"`) && (previo.match(/"url":/g) || []).length > equipos.length) {
  console.log("Se conserva el catálogo de hoy, que está más completo.");
  return;
}
const contenidoJS = `const fechaCatalogo = "${fechaHoy}";\n\nconst equipos = ${JSON.stringify(equipos, null, 2)};\n`;



fs.writeFileSync("catalogo.js", contenidoJS, "utf-8");

console.log(`¡Listo! Se guardaron ${equipos.length} equipos REALES de distintas tiendas el ${fechaHoy}.`);

}



actualizarCatalogo().catch((err) => {

console.error("Error actualizando catálogo:", err);

process.exit(1);

});
