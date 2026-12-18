let usoElegido = "";

const botonesUso = document.querySelectorAll(".uso");
const barra = document.getElementById("presupuesto");
const monto = document.getElementById("monto");
const resultado = document.getElementById("resultado");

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
  const alcanzan = lista.filter(function (pc) { return pc.precio <= presupuesto; });

  let recomendado;
  let aviso;

  if (alcanzan.length >= 2) {
    // Alcanza para algo mejor que el básico: el más caro que alcance dentro del presupuesto
    recomendado = alcanzan[alcanzan.length - 1];
    aviso =
      "Con " + formatearPesos(presupuesto) + " te recomiendo el " +
      recomendado.marca + " " + recomendado.modelo +
      " (" + formatearPesos(recomendado.precio) + "). Te sobran " +
      formatearPesos(presupuesto - recomendado.precio) + ".";
  } else if (alcanzan.length === 1 && lista.length > 1) {
    // Solo alcanza el básico: invertir un poco más
    recomendado = lista[1];
    aviso =
      "Con " + formatearPesos(presupuesto) + " alcanza para el básico, pero te conviene invertir un poco más: " +
      "con " + formatearPesos(recomendado.precio - presupuesto) + " adicionales te recomiendo el " +
      recomendado.marca + " " + recomendado.modelo + " (" + formatearPesos(recomendado.precio) + ").";
  } else if (lista.length > 1) {
    // No alcanza ni el básico
    recomendado = lista[1];
    aviso =
      "Con " + formatearPesos(presupuesto) + " no alcanza ni para el básico. Invierte un poco más: " +
      "el básico cuesta " + formatearPesos(basico.precio) + " (te faltan " + formatearPesos(basico.precio - presupuesto) + ") " +
      "y te recomiendo el " + recomendado.marca + " " + recomendado.modelo + " (" + formatearPesos(recomendado.precio) + ").";
  } else {
    recomendado = basico;
    aviso = "Para este uso solo tengo el " + basico.marca + " " + basico.modelo + " (" + formatearPesos(basico.precio) + ").";
  }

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

  const filaPrecio = columnas.map(function (c) {
    const clase = c.pc.precio > presupuesto ? ' class="rojo"' : '';
    return '<td' + clase + '>' + formatearPesos(c.pc.precio) + '</td>';
  }).join("");

  const enlaces = columnas.map(function (c) {
    const urlLimpia = limpiarUrl(c.pc.url);
    return c.titulo + ': <a href="' + urlLimpia + '" target="_blank" rel="noopener">' +
      c.pc.marca + ' ' + c.pc.modelo + '</a> en ' + c.pc.tienda;
  }).join(" · ");

  resultado.innerHTML =
    '<p class="aviso">' + aviso + '</p>' +
    '<div class="tabla-scroll"><table>' +
      '<tr><th>Característica</th>' + encabezados + '</tr>' +
      '<tr><td>Memoria RAM</td>' + filaRam + '</tr>' +
      '<tr><td>Almacenamiento</td>' + filaDisco + '</tr>' +
      '<tr><td>Procesador</td>' + filaProcesador + '</tr>' +
      '<tr><td>Precio de hoy</td>' + filaPrecio + '</tr>' +
    '</table></div>' +
    '<div class="leyenda">' +
      '<span class="chip verde">Verde: cumple lo justo</span>' +
      '<span class="chip amarillo">Amarillo: queda corto pero sirve</span>' +
      '<span class="chip rojo">Rojo: insuficiente</span>' +
    '</div>' +
    '<p class="nota">' + enlaces + '</p>' +
    '<p class="nota">Consulta realizada el ' + fechaDeHoy() + '. Confirma el precio en la tienda antes de comprar.</p>';
});
