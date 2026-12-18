let usoElegido = "";
let ultimoBasico = null;
let ultimoRecomendado = null;
let ultimoPresupuesto = 3000000;
let ultimoIndiceTip = -1;

const botonesUso = document.querySelectorAll(".uso");
const barra = document.getElementById("presupuesto");
const monto = document.getElementById("monto");
const resultado = document.getElementById("resultado");
const tipBox = document.getElementById("tip-cuantitativo");

function formatearPesos(numero) {
  return "$ " + Number(numero).toLocaleString("es-CO");
}

function formatearGB(gb) {
  if (gb >= 1000) {
    return (gb / 1000) + " TB";
  }
  return gb + " GB";
}

function fechaDeHoy() {
  const hoy = new Date();
  const año = hoy.getFullYear();
  const mes = String(hoy.getMonth() + 1).padStart(2, "0");
  const dia = String(hoy.getDate()).padStart(2, "0");
  return año + "-" + mes + "-" + dia;
}

// Doble seguro: limpia enlaces de rastreo de Alkosto/Ktronix y Falabella antes de abrirlos
function limpiarUrl(href) {
  if (!href) return "#";
  try {
    if (href.includes("url=")) {
      const parsed = new URL(href);
      const realUrl = parsed.searchParams.get("url");
      if (realUrl) return realUrl.split("?")[0];
    }
    if (href.includes("falabella.com.co") || href.includes("alkosto.com") || href.includes("ktronix.com")) {
      return href.split("?")[0];
    }
    return href;
  } catch {
    return href;
  }
}

function semaforo(valor, referencia) {
  if (valor >= referencia) {
    return "verde";
  }
  if (valor >= referencia / 2) {
    return "amarillo";
  }
  return "rojo";
}

// --- Tips dinámicos de Razonamiento Cuantitativo (cambian cada 20 s) ---
function obtenerTips() {
  const tieneDatos = ultimoBasico && ultimoRecomendado;
  const pBasico = tieneDatos ? ultimoBasico.precio : 1399050;
  const pRec = tieneDatos ? ultimoRecomendado.precio : 2999900;
  const capBasico = tieneDatos ? ultimoBasico.disco : 512;
  const ramBasico = tieneDatos ? ultimoBasico.ram : 8;
  const pres = ultimoPresupuesto || Number(barra.value) || 3000000;

  const precioPorGB = Math.round(pBasico / capBasico);
  const reglaTres = Math.round((pBasico * (ramBasico * 2)) / ramBasico);
  const pctPresupuesto = ((pRec / pres) * 100).toFixed(1);
  const varPct = (((pRec - pBasico) / pBasico) * 100).toFixed(1);
  const signo = Number(varPct) >= 0 ? "+" : "";

  return [
    {
      titulo: "Razón",
      texto: "precio por GB = precio ÷ capacidad. Compara cuánto cuesta cada GB entre equipos.",
      ejemplo: `Ejemplo: ${formatearPesos(pBasico)} ÷ ${capBasico} GB = ${formatearPesos(precioPorGB)} por cada GB.`
    },
    {
      titulo: "Regla de tres",
      texto: "Estima el costo de más RAM manteniendo la proporción.",
      ejemplo: `Ejemplo: ${ramBasico} GB ↔ ${formatearPesos(pBasico)} → ${ramBasico * 2} GB ↔ ${formatearPesos(reglaTres)}.`
    },
    {
      titulo: "Porcentaje",
      texto: "% del presupuesto = precio ÷ presupuesto × 100. Muestra qué parte del dinero se gasta.",
      ejemplo: `Ejemplo: ${formatearPesos(pRec)} ÷ ${formatearPesos(pres)} × 100 = ${pctPresupuesto}% de tu presupuesto.`
    },
    {
      titulo: "Variación porcentual",
      texto: "(recomendado − básico) ÷ básico × 100. Mide cuánto más (o menos) cuesta u ofrece.",
      ejemplo: `Ejemplo: (${formatearPesos(pRec)} − ${formatearPesos(pBasico)}) ÷ ${formatearPesos(pBasico)} × 100 = ${signo}${varPct}%.`
    },
    {
      titulo: "Tablas y decisión",
      texto: "Reglas explícitas según uso y presupuesto; escoger con un criterio medible.",
      ejemplo: "Ejemplo: prioridad a equipos en verde (≥ 16 GB RAM y ≥ 512 GB SSD) sin repetir el PC básico."
    }
  ];
}

function mostrarTipAleatorio() {
  if (!tipBox) return;
  const tips = obtenerTips();
  let indice;
  do {
    indice = Math.floor(Math.random() * tips.length);
  } while (indice === ultimoIndiceTip && tips.length > 1);
  ultimoIndiceTip = indice;

  const tip = tips[indice];
  tipBox.style.opacity = "0";
  setTimeout(function () {
    tipBox.innerHTML =
      `<strong>${tip.titulo}</strong>` +
      `${tip.texto}` +
      `<span class="tip-ejemplo">${tip.ejemplo}</span>`;
    tipBox.style.opacity = "1";
  }, 200);
}

botonesUso.forEach(function (boton) {
  boton.addEventListener("click", function () {
    botonesUso.forEach(function (b) {
      b.classList.remove("activo");
    });
    boton.classList.add("activo");
    usoElegido = boton.dataset.uso;
  });
});

barra.addEventListener("input", function () {
  monto.textContent = formatearPesos(barra.value);
});

document.getElementById("btn-recomendar").addEventListener("click", function () {
  if (usoElegido === "") {
    resultado.innerHTML = '<p class="aviso">Por favor elige para qué vas a usar el computador.</p>';
    return;
  }

  const presupuesto = Number(barra.value);

  // Todos los equipos de ese uso, del más barato al más caro
  const lista = equipos
    .filter(function (pc) { return pc.usos.includes(usoElegido); })
    .sort(function (a, b) { return a.precio - b.precio; });

  if (lista.length === 0) {
    resultado.innerHTML = '<p class="aviso">No hay equipos registrados para este uso hoy.</p>';
    return;
  }

  const basico = lista[0];

  // Excluye al básico para que el recomendado NUNCA sea el mismo equipo (si hay más opciones)
  const otrasOpciones = lista.filter(function (pc) {
    return pc.url !== basico.url;
  });

  const alcanzan = otrasOpciones.filter(function (pc) {
    return pc.precio <= presupuesto;
  });

  // Equipos distintos al básico que cumplen TODO en verde (mínimo 16 GB RAM y 512 GB SSD)
  const cumplenVerde = otrasOpciones.filter(function (pc) {
    return pc.ram >= 16 && pc.disco >= 512;
  });
  const alcanzanVerde = cumplenVerde.filter(function (pc) {
    return pc.precio <= presupuesto;
  });

  let recomendado;
  let aviso;

  if (otrasOpciones.length === 0) {
    recomendado = basico;
    aviso =
      "Para este uso por ahora solo tengo el " +
      basico.marca + " " + basico.modelo +
      " (" + formatearPesos(basico.precio) + ").";
  } else if (alcanzanVerde.length > 0) {
    recomendado = alcanzanVerde[alcanzanVerde.length - 1];
    aviso =
      "Con " + formatearPesos(presupuesto) + " te recomiendo el " +
      recomendado.marca + " " + recomendado.modelo +
      " (" + formatearPesos(recomendado.precio) + "). Te sobran " +
      formatearPesos(presupuesto - recomendado.precio) + ".";
  } else if (cumplenVerde.length > 0) {
    recomendado = cumplenVerde[0];
    aviso =
      "Con " + formatearPesos(presupuesto) + " no alcanza para una mejor opción en verde (16 GB RAM / 512 GB SSD). " +
      "Invierte " + formatearPesos(recomendado.precio - presupuesto) + " adicionales para el " +
      recomendado.marca + " " + recomendado.modelo + " (" + formatearPesos(recomendado.precio) + ").";
  } else if (alcanzan.length > 0) {
    recomendado = alcanzan[alcanzan.length - 1];
    aviso =
      "Con " + formatearPesos(presupuesto) + " te recomiendo el " +
      recomendado.marca + " " + recomendado.modelo +
      " (" + formatearPesos(recomendado.precio) + "). Te sobran " +
      formatearPesos(presupuesto - recomendado.precio) + ".";
  } else {
    recomendado = otrasOpciones[0];
    aviso =
      "Con " + formatearPesos(presupuesto) + " te conviene invertir " +
      formatearPesos(recomendado.precio - presupuesto) + " adicionales para el " +
      recomendado.marca + " " + recomendado.modelo + " (" + formatearPesos(recomendado.precio) + ").";
  }

  // Guardar datos reales para los ejemplos de los tips
  ultimoBasico = basico;
  ultimoRecomendado = recomendado;
  ultimoPresupuesto = presupuesto;
  mostrarTipAleatorio();

  const columnas = [
    { titulo: "PC básico", pc: basico },
    { titulo: "PC recomendado", pc: recomendado }
  ];

  const encabezados = columnas.map(function (c) {
    return '<th>' + c.titulo + '</th>';
  }).join("");

  const filaRam = columnas.map(function (c) {
    return '<td class="' + semaforo(c.pc.ram, 16) + '">' + formatearGB(c.pc.ram) + '</td>';
  }).join("");

  const filaDisco = columnas.map(function (c) {
    return '<td class="' + semaforo(c.pc.disco, 512) + '">' + formatearGB(c.pc.disco) + ' ' + c.pc.tipo + '</td>';
  }).join("");

  const filaProcesador = columnas.map(function (c) {
    return '<td>' + c.pc.procesadorNombre + '</td>';
  }).join("");

  const filaGpu = columnas.map(function (c) {
    return '<td>' + (c.pc.gpu || 'Integrada') + '</td>';
  }).join("");

  const filaPrecio = columnas.map(function (c) {
    const clase = c.pc.precio > presupuesto ? ' class="rojo"' : '';
    return '<td' + clase + '>' + formatearPesos(c.pc.precio) + '</td>';
  }).join("");

  const enlaces = columnas.map(function (c) {
    const urlLimpia = limpiarUrl(c.pc.url);
    return c.titulo + ': <a href="' + urlLimpia + '" target="_blank" rel="noopener">' +
      c.pc.marca + ' ' + c.pc.modelo + '</a> en ' + c.pc.tienda;
  }).join(" · ");

  const fechaMostrada = typeof fechaCatalogo !== "undefined" ? fechaCatalogo : fechaDeHoy();

  resultado.innerHTML =
    '<p class="aviso">' + aviso + '</p>' +
    '<div class="tabla-scroll"><table>' +
      '<tr><th>Característica</th>' + encabezados + '</tr>' +
      '<tr><td>Memoria RAM</td>' + filaRam + '</tr>' +
      '<tr><td>Almacenamiento</td>' + filaDisco + '</tr>' +
      '<tr><td>Procesador</td>' + filaProcesador + '</tr>' +
      '<tr><td>Tarjeta gráfica</td>' + filaGpu + '</tr>' +
      '<tr><td>Precio de hoy</td>' + filaPrecio + '</tr>' +
    '</table></div>' +
    '<div class="leyenda">' +
      '<span class="chip verde">Verde: cumple lo justo</span>' +
      '<span class="chip amarillo">Amarillo: queda corto pero sirve</span>' +
      '<span class="chip rojo">Rojo: insuficiente</span>' +
    '</div>' +
    '<p class="nota">' + enlaces + '</p>' +
    '<p class="nota">Catálogo actualizado el ' + fechaMostrada + '. Confirma el precio en la tienda antes de comprar.</p>';
});

// Mostrar el primer tip al cargar y cambiar cada 20 segundos
mostrarTipAleatorio();
setInterval(mostrarTipAleatorio, 20000);
