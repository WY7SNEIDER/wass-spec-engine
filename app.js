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

// Elementos del modal de glosario
const modal = document.getElementById("modal-glosario");
const modalCerrar = document.getElementById("modal-cerrar");
const modalEtiqueta = document.getElementById("modal-etiqueta");
const modalTitulo = document.getElementById("modal-titulo");
const modalResumen = document.getElementById("modal-resumen");
const modalMaterias = document.getElementById("modal-materias");

// Explicaciones sencillas para cualquier persona (sin tecnicismos, pero con el enfoque de tus 5 materias + Industria 4.0)
const DETALLE_GLOSARIO = {
  gb: {
    etiqueta: "GLOSARIO · UNIDADES DE TAMAÑO",
    titulo: "GB y TB (Gigabyte y Terabyte)",
    resumen: "Son simplemente la forma de medir cuánto espacio ocupan tus fotos, videos y programas, igual que usamos kilos para el mercado o litros para una botella. 1 TB es lo mismo que 1.000 GB.",
    materias: [
      {
        nombre: "Arquitectura del PC",
        texto: "Todo lo que guardas o abres en el computador necesita un espacio físico real adentro. Entre más GB o TB tenga el equipo, más cosas caben sin tener que borrar recuerdos."
      },
      {
        nombre: "Algoritmos y Programación",
        texto: "Así como una receta ordenada no ensucia toda la cocina, un programa bien hecho usa el espacio justo para que no se te llene el computador por gusto."
      },
      {
        nombre: "Fundamentos de la Programación",
        texto: "Cada foto, canción o documento que guardas ocupa pequeños 'cajoncitos' de espacio; cuando sumas miles de esos cajoncitos, el tamaño se mide en GB y TB."
      },
      {
        nombre: "Introducción a los Sistemas Informáticos",
        texto: "Hoy vivimos en la Industria 4.0: celulares, relojes, cámaras y hasta fábricas inteligentes generan montañas de información que se miden en GB y TB para poder guardarlas en internet y verlas al instante."
      },
      {
        nombre: "Razonamiento Cuantitativo",
        texto: "Si divides el precio del portátil entre sus GB, sabes exactamente cuánto te cuesta cada pedacito de espacio y puedes descubrir cuál equipo rinde mejor tu plata."
      }
    ]
  },
  ram: {
    etiqueta: "GLOSARIO · MEMORIA DE TRABAJO",
    titulo: "Memoria RAM",
    resumen: "Imagina que es tu escritorio: entre más grande sea, más cuadernos, libros y hojas puedes tener abiertos al mismo tiempo sin que se te haga un desorden ni se ponga lento el trabajo.",
    materias: [
      {
        nombre: "Arquitectura del PC",
        texto: "Es una memoria súper rápida que solo se usa mientras el computador está prendido. Apenas lo apagas, ese escritorio se recoge y queda limpio para la próxima vez."
      },
      {
        nombre: "Algoritmos y Programación",
        texto: "Mientras el computador hace una tarea larga, deja las cosas a la mano en este escritorio para no tener que ir a buscarlas a la bodega una y otra vez."
      },
      {
        nombre: "Fundamentos de la Programación",
        texto: "Cada aplicación que abres (el navegador, Word, música, WhatsApp) aparta un pedazo de este escritorio. Si se llena, el computador empieza a trabarse."
      },
      {
        nombre: "Introducción a los Sistemas Informáticos",
        texto: "En la Industria 4.0 usamos muchas herramientas conectadas a internet al mismo tiempo. Por eso 16 GB de RAM hoy es el tamaño cómodo para trabajar tranquilo y sin esperas."
      },
      {
        nombre: "Razonamiento Cuantitativo",
        texto: "Con una regla de tres sencilla ves el negocio: pasar de 8 GB a 16 GB te da el doble de espacio para trabajar, pero casi nunca te cuesta el doble de dinero."
      }
    ]
  },
  ssd: {
    etiqueta: "GLOSARIO · ALMACENAMIENTO",
    titulo: "SSD frente a HDD",
    resumen: "Ambos son como la bodega o el clóset donde guardas tus archivos para siempre, incluso con el PC apagado. La diferencia es qué tan rápido encuentras lo que buscas.",
    materias: [
      {
        nombre: "Arquitectura del PC",
        texto: "El HDD es como un tocadiscos antiguo que gira y busca las cosas (más lento y se puede dañar con un golpe). El SSD funciona con chips rápidos sin piezas que giren: es silencioso y abre todo al instante."
      },
      {
        nombre: "Algoritmos y Programación",
        texto: "Cuando un programa necesita abrir muchos archivos grandes, un SSD te ahorra muchísimo tiempo de espera: lo que antes tardaba un minuto ahora sale en segundos."
      },
      {
        nombre: "Fundamentos de la Programación",
        texto: "Todo lo que instalas y guardas pasa por este espacio. Con un SSD, tanto las aplicaciones del día a día como los programas de estudio abren sin quedarse pensando."
      },
      {
        nombre: "Introducción a los Sistemas Informáticos",
        texto: "En la Industria 4.0 la velocidad importa muchísimo porque todo se conecta con internet y la nube. Un SSD hace que tu equipo prenda en pocos segundos y siga el ritmo actual."
      },
      {
        nombre: "Razonamiento Cuantitativo",
        texto: "Aunque el HDD suele dar más espacio por menos plata, el SSD te regala velocidad todos los días. Aquí comparas cuánto ahorras en dinero frente al tiempo que ganas."
      }
    ]
  },
  cpu: {
    etiqueta: "GLOSARIO · UNIDAD DE PROCESO",
    titulo: "Procesador (CPU)",
    resumen: "Es el cerebro del computador: el que lee lo que tú le pides, hace las cuentas y da las órdenes para que todo funcione rápido y sin enredos.",
    materias: [
      {
        nombre: "Arquitectura del PC",
        texto: "Por dentro trae varios 'ayudantes' trabajando en equipo. Entre más ayudantes tenga, más cosas puedes hacer a la vez (como ver un video mientras escribes un trabajo) sin que se canse."
      },
      {
        nombre: "Algoritmos y Programación",
        texto: "Es como un cocinero siguiendo una receta: si la receta es clara y el cocinero es rápido, tu plato sale enseguida. Un buen procesador hace que todo responda al momento."
      },
      {
        nombre: "Fundamentos de la Programación",
        texto: "Cada clic, cada búsqueda y cada decisión que ocurre dentro de un programa pasa por aquí. Entre mejor sea, más cómodo se siente usar el equipo todos los días."
      },
      {
        nombre: "Introducción a los Sistemas Informáticos",
        texto: "Es el director de orquesta del sistema. En la Industria 4.0, los procesadores son los que permiten que las máquinas y aplicaciones modernas tomen decisiones rápidas y automáticas."
      },
      {
        nombre: "Razonamiento Cuantitativo",
        texto: "Te ayuda a calcular la diferencia en porcentaje entre un equipo básico y uno más potente, para decidir si realmente vale la pena pagar ese dinero extra según tu uso."
      }
    ]
  },
  gpu: {
    etiqueta: "GLOSARIO · GRÁFICOS E IMAGEN",
    titulo: "Tarjeta gráfica (GPU)",
    resumen: "Es la encargada de pintar todo lo que ves en la pantalla. Si solo estudias o haces trabajos de oficina, con la básica que ya trae el portátil te alcanza; si juegas o editas video, una potente hace una gran diferencia.",
    materias: [
      {
        nombre: "Arquitectura del PC",
        texto: "Unos equipos la traen pequeña dentro del mismo cerebro (gasta menos batería) y otros traen una pieza aparte más grande y fuerte, pensada especialmente para juegos y diseño."
      },
      {
        nombre: "Algoritmos y Programación",
        texto: "Mientras el cerebro principal hace tareas en fila, la tarjeta gráfica puede pintar miles de punticos de color al mismo tiempo para que los juegos y videos se vean fluidos."
      },
      {
        nombre: "Fundamentos de la Programación",
        texto: "Cuando un programa necesita mover imágenes, videos o diseños 3D, le pide ayuda a esta pieza para terminar el trabajo rápido sin poner lento el resto del computador."
      },
      {
        nombre: "Introducción a los Sistemas Informáticos",
        texto: "Convierte los datos del computador en lo que ven tus ojos. En la Industria 4.0, estas tarjetas también mueven la inteligencia artificial, la realidad virtual y los diseños 3D."
      },
      {
        nombre: "Razonamiento Cuantitativo",
        texto: "Usando reglas claras de decisión no gastas de más: si no vas a jugar ni editar video, ese dinero te rinde mucho mejor invirtiéndolo en más RAM o un SSD más rápido."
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

// Delegación de eventos: cualquier clic dentro de una tarjeta del glosario la abre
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
      texto: "precio por GB = precio ÷ capacidad. Te dice cuánto cuesta cada pedacito de espacio.",
      ejemplo: `Ejemplo: ${formatearPesos(pBasico)} ÷ ${capBasico} GB = ${formatearPesos(precioPorGB)} por cada GB.`
    },
    {
      titulo: "Regla de tres",
      texto: "Te ayuda a calcular cuánto valdría tener el doble de espacio de trabajo (RAM).",
      ejemplo: `Ejemplo: ${ramBasico} GB ↔ ${formatearPesos(pBasico)} → ${ramBasico * 2} GB ↔ ${formatearPesos(reglaTres)}.`
    },
    {
      titulo: "Porcentaje",
      texto: "Te muestra qué parte de tu plata te gastas con este equipo.",
      ejemplo: `Ejemplo: ${formatearPesos(pRec)} ÷ ${formatearPesos(pres)} × 100 = ${pctPresupuesto}% de tu presupuesto.`
    },
    {
      titulo: "Variación porcentual",
      texto: "Mide cuánto más caro (o más barato) es el recomendado frente al básico.",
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
