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

const modal = document.getElementById("modal-glosario");
const modalCerrar = document.getElementById("modal-cerrar");
const modalEtiqueta = document.getElementById("modal-etiqueta");
const modalTitulo = document.getElementById("modal-titulo");
const modalResumen = document.getElementById("modal-resumen");
const modalMaterias = document.getElementById("modal-materias");

const DETALLE_GLOSARIO = {
  gb: {
    etiqueta: "GLOSARIO · UNIDADES DE TAMAÑO",
    titulo: "GB y TB (Gigabyte y Terabyte)",
    resumen: "Miden cuánto espacio ocupan tus fotos, videos y programas, igual que los kilos o los litros. 1 TB es lo mismo que 1.000 GB.",
    materias: [
      {
        nombre: "En la práctica",
        texto: "Con 512 GB guardas miles de fotos, tareas y programas. Si manejas muchos videos o juegos, te sirve más 1 TB."
      },
      {
        nombre: "Hoy en día (Industria 4.0)",
        texto: "Celulares, cámaras y máquinas conectadas crean mucha información que se mide en GB y TB para guardarla en internet y verla rápido."
      },
      {
        nombre: "Para cuidar tu dinero",
        texto: "Divide el precio del equipo entre sus GB: así ves cuál portátil te da más espacio por cada peso."
      }
    ]
  },
  ram: {
    etiqueta: "GLOSARIO · MEMORIA DE TRABAJO",
    titulo: "Memoria RAM",
    resumen: "Es como tu escritorio: entre más grande sea, más cosas puedes tener abiertas a la vez sin que el equipo se vuelva lento.",
    materias: [
      {
        nombre: "¿Cuánta necesitas?",
        texto: "8 GB alcanzan para tareas sencillas; 16 GB es lo cómodo para estudiar, trabajar y abrir varias aplicaciones sin esperas."
      },
      {
        nombre: "¿Qué pasa al apagar el PC?",
        texto: "Se limpia por completo cada vez que lo apagas, para que al prenderlo esté listo de nuevo."
      },
      {
        nombre: "Para cuidar tu dinero",
        texto: "Pasar de 8 GB a 16 GB te da el doble de espacio de trabajo, pero casi nunca te cuesta el doble."
      }
    ]
  },
  ssd: {
    etiqueta: "GLOSARIO · ALMACENAMIENTO",
    titulo: "SSD frente a HDD",
    resumen: "Los dos guardan tus archivos para siempre, incluso con el computador apagado. La diferencia es la rapidez.",
    materias: [
      {
        nombre: "La diferencia",
        texto: "El HDD tiene un disco que gira (es más lento y sensible a golpes). El SSD no tiene piezas que giren, no hace ruido y abre todo en segundos."
      },
      {
        nombre: "Hoy en día (Industria 4.0)",
        texto: "Como todo se conecta rápido con internet y la nube, un SSD evita esperas largas y enciende el equipo casi al instante."
      },
      {
        nombre: "Qué conviene elegir",
        texto: "El HDD da más espacio por menos dinero, pero el SSD te ahorra tiempo todos los días. En un equipo actual, conviene SSD."
      }
    ]
  },
  cpu: {
    etiqueta: "GLOSARIO · CEREBRO DEL EQUIPO",
    titulo: "Procesador",
    resumen: "Es el cerebro del computador: recibe tus órdenes, hace las cuentas y coordina todo para que responda rápido.",
    materias: [
      {
        nombre: "Cómo trabaja",
        texto: "Por dentro trae varios ayudantes trabajando en equipo: entre más tenga, mejor hace varias tareas al tiempo sin trabarse."
      },
      {
        nombre: "Hoy en día (Industria 4.0)",
        texto: "Permite que los programas y equipos modernos trabajen de forma rápida y automática."
      },
      {
        nombre: "Antes de pagar de más",
        texto: "Si solo estudias o haces trabajos de oficina, uno intermedio rinde muy bien y no necesitas gastar de más."
      }
    ]
  },
  gpu: {
    etiqueta: "GLOSARIO · IMAGEN Y PANTALLA",
    titulo: "Tarjeta gráfica",
    resumen: "Es la encargada de mostrar todo en tu pantalla: fotos, videos, animaciones y juegos.",
    materias: [
      {
        nombre: "Básica o potente",
        texto: "La básica ya viene dentro del equipo y ahorra batería. La potente es una pieza aparte pensada para juegos y edición pesada."
      },
      {
        nombre: "Hoy en día (Industria 4.0)",
        texto: "Además de juegos y diseño, estas tarjetas hacen posible la inteligencia artificial y los videos o imágenes en 3D."
      },
      {
        nombre: "Para cuidar tu dinero",
        texto: "Si no vas a jugar ni editar video, quédate con la básica y usa ese dinero para tener más memoria RAM o un SSD más grande."
      }
    ]
  }
};

function abrirModalGlosario(clave) {
  const info = DETALLE_GLOSARIO[clave];
  if (!info || !modal) return;

  modalEtiqueta.textContent = info.etiqueta;
  modalTitulo.textContent = info.titulo;
  modalResumen.textContent = info.resumen;
  modalMaterias.innerHTML = info.materias
    .map(function (m) {
      return (
        '<div class="materia-bloque">' +
          '<span class="materia-titulo">' + m.nombre + '</span>' +
          '<p>' + m.texto + '</p>' +
        '</div>'
      );
    })
    .join("");

  modal.classList.add("abierto");
  modal.setAttribute("aria-hidden", "false");
}

function cerrarModalGlosario() {
  if (!modal) return;
  modal.classList.remove("abierto");
  modal.setAttribute("aria-hidden", "true");
}

document.addEventListener("click", function (e) {
  const tarjeta = e.target.closest(".glosario-item");
  if (tarjeta && tarjeta.dataset.tema) {
    abrirModalGlosario(tarjeta.dataset.tema);
    return;
  }
  if (e.target === modal || e.target === modalCerrar) {
    cerrarModalGlosario();
  }
});

document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") {
    cerrarModalGlosario();
    return;
  }
  if (e.key === "Enter" || e.key === " ") {
    const tarjeta = e.target.closest(".glosario-item");
    if (tarjeta && tarjeta.dataset.tema) {
      e.preventDefault();
      abrirModalGlosario(tarjeta.dataset.tema);
    }
  }
});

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
      texto: "precio por GB = precio ÷ capacidad. Te dice cuánto cuesta cada pedacito de espacio.",
      ejemplo: `Ejemplo: ${formatearPesos(pBasico)} ÷ ${capBasico} GB = ${formatearPesos(precioPorGB)} por cada GB.`
    },
    {
      titulo: "Regla de tres",
      texto: "Te ayuda a calcular cuánto costaría tener el doble de memoria RAM.",
      ejemplo: `Ejemplo: ${ramBasico} GB ↔ ${formatearPesos(pBasico)} → ${ramBasico * 2} GB ↔ ${formatearPesos(reglaTres)}.`
    },
    {
      titulo: "Porcentaje",
      texto: "Te muestra qué parte de tu dinero usas con este equipo.",
      ejemplo: `Ejemplo: ${formatearPesos(pRec)} ÷ ${formatearPesos(pres)} × 100 = ${pctPresupuesto}% de tu presupuesto.`
    },
    {
      titulo: "Variación porcentual",
      texto: "Mide cuánto más costoso (o económico) es el recomendado frente al básico.",
      ejemplo: `Ejemplo: (${formatearPesos(pRec)} − ${formatearPesos(pBasico)}) ÷ ${formatearPesos(pBasico)} × 100 = ${signo}${varPct}%.`
    },
    {
      titulo: "Tablas y decisión",
      texto: "Comparamos con reglas claras según para qué lo usas y cuánto quieres gastar.",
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

  const lista = equipos
    .filter(function (pc) { return pc.usos.includes(usoElegido); })
    .sort(function (a, b) { return a.precio - b.precio; });

  if (lista.length === 0) {
    resultado.innerHTML = '<p class="aviso">No hay equipos registrados para este uso hoy.</p>';
    return;
  }

  const basico = lista[0];

  const otrasOpciones = lista.filter(function (pc) {
    return pc.url !== basico.url;
  });

  const alcanzan = otrasOpciones.filter(function (pc) {
    return pc.precio <= presupuesto;
  });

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
    return '<td>' + (c.pc.gpu || 'Básica integrada') + '</td>';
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

mostrarTipAleatorio();
setInterval(mostrarTipAleatorio, 20000);
