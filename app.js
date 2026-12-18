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
    resumen: "Son la forma de medir cuánto espacio ocupan tus fotos, videos y programas, de manera similar a como usamos kilogramos para el peso o litros para el volumen. 1 TB equivale a 1.000 GB.",
    materias: [
      {
        nombre: "¿Cómo es por dentro?",
        texto: "Todo lo que guardas o abres en el computador necesita un espacio real en su interior. Entre más GB o TB tenga el equipo, más archivos podrás conservar sin tener que borrar información."
      },
      {
        nombre: "¿Cómo te ayuda en el día a día?",
        texto: "Así como una cocina ordenada aprovecha mejor cada espacio, un programa bien diseñado utiliza únicamente la capacidad necesaria para no saturar tu computador."
      },
      {
        nombre: "¿Por qué se nota al usar tus aplicaciones?",
        texto: "Cada foto, canción o documento ocupa un pequeño espacio; al sumar miles de ellos, el total que necesitas se mide en GB y TB."
      },
      {
        nombre: "¿Qué tiene que ver con la tecnología de hoy (Industria 4.0)?",
        texto: "Celulares, relojes, cámaras y fábricas inteligentes generan grandes cantidades de información que se miden en GB y TB para poder almacenarse en internet y consultarse al instante."
      },
      {
        nombre: "¿Cómo aprovechar mejor tu dinero?",
        texto: "Si divides el precio del portátil entre sus GB, sabrás cuánto cuesta cada unidad de espacio y podrás identificar qué equipo te ofrece un mayor beneficio por tu inversión."
      }
    ]
  },
  ram: {
    etiqueta: "GLOSARIO · MEMORIA DE TRABAJO",
    titulo: "Memoria RAM",
    resumen: "Imagina que es tu escritorio de trabajo: entre más amplio sea, más cuadernos, libros y hojas podrás tener abiertos al mismo tiempo sin que se desordene ni se vuelva lento el proceso.",
    materias: [
      {
        nombre: "¿Cómo es por dentro?",
        texto: "Es una memoria muy rápida que solo funciona mientras el computador está encendido. Cuando lo apagas, ese espacio se libera y queda listo para la próxima sesión."
      },
      {
        nombre: "¿Cómo te ayuda en el día a día?",
        texto: "Mientras el computador realiza una tarea larga, mantiene los datos a la mano en este escritorio para no tener que buscarlos repetidamente en el almacenamiento."
      },
      {
        nombre: "¿Por qué se nota al usar tus aplicaciones?",
        texto: "Cada aplicación que abres (el navegador, Word, música o mensajería) utiliza una parte de este espacio. Si se llena, el equipo comienza a responder con lentitud."
      },
      {
        nombre: "¿Qué tiene que ver con la tecnología de hoy (Industria 4.0)?",
        texto: "Hoy utilizamos varias herramientas conectadas a internet al mismo tiempo. Por eso 16 GB de RAM es la capacidad recomendada para trabajar con comodidad y sin interrupciones."
      },
      {
        nombre: "¿Cómo aprovechar mejor tu dinero?",
        texto: "Con una regla de tres sencilla puedes evaluar la compra: pasar de 8 GB a 16 GB duplica tu capacidad de trabajo, pero casi nunca duplica el precio del equipo."
      }
    ]
  },
  ssd: {
    etiqueta: "GLOSARIO · ALMACENAMIENTO",
    titulo: "SSD frente a HDD",
    resumen: "Ambos funcionan como el archivo o la bodega donde guardas tus documentos de forma permanente, incluso con el equipo apagado. La diferencia está en la rapidez con la que encuentran y entregan la información.",
    materias: [
      {
        nombre: "¿Cómo es por dentro?",
        texto: "El HDD utiliza un disco que gira para buscar los archivos, por lo que es más lento y sensible a los golpes. El SSD funciona sin piezas móviles, es silencioso y responde casi al instante."
      },
      {
        nombre: "¿Cómo te ayuda en el día a día?",
        texto: "Cuando un programa necesita abrir archivos grandes, un SSD reduce considerablemente el tiempo de espera: tareas que antes tomaban un minuto ahora se completan en pocos segundos."
      },
      {
        nombre: "¿Por qué se nota al usar tus aplicaciones?",
        texto: "Todo lo que instalas y guardas pasa por este espacio. Con un SSD, tanto las aplicaciones cotidianas como los programas de estudio se abren de inmediato."
      },
      {
        nombre: "¿Qué tiene que ver con la tecnología de hoy (Industria 4.0)?",
        texto: "La rapidez es fundamental porque hoy todo se conecta con internet y la nube. Un SSD permite que tu equipo encienda en segundos y mantenga el ritmo actual."
      },
      {
        nombre: "¿Cómo aprovechar mejor tu dinero?",
        texto: "Aunque el HDD suele ofrecer más capacidad por menos dinero, el SSD te brinda agilidad todos los días. Aquí comparas el ahorro económico frente al tiempo que ganas."
      }
    ]
  },
  cpu: {
    etiqueta: "GLOSARIO · UNIDAD DE PROCESO",
    titulo: "Procesador (CPU)",
    resumen: "Es el cerebro del computador: lee tus instrucciones, realiza los cálculos y coordina todas las funciones para que el equipo responda con rapidez.",
    materias: [
      {
        nombre: "¿Cómo es por dentro?",
        texto: "En su interior integra varios asistentes trabajando en conjunto. Entre más asistentes tenga, más actividades podrás realizar simultáneamente (como ver un video mientras redactas un trabajo) sin perder fluidez."
      },
      {
        nombre: "¿Cómo te ayuda en el día a día?",
        texto: "Funciona como un cocinero siguiendo una receta: si la receta es clara y el cocinero es ágil, el plato estará listo enseguida. Un buen procesador asegura respuestas rápidas."
      },
      {
        nombre: "¿Por qué se nota al usar tus aplicaciones?",
        texto: "Cada clic, búsqueda y decisión que ocurre dentro de un programa pasa por aquí. Entre mejor sea, más fluida será tu experiencia diaria."
      },
      {
        nombre: "¿Qué tiene que ver con la tecnología de hoy (Industria 4.0)?",
        texto: "Es el director de orquesta del sistema. Los procesadores modernos permiten que las máquinas y aplicaciones actuales tomen decisiones rápidas y automáticas."
      },
      {
        nombre: "¿Cómo aprovechar mejor tu dinero?",
        texto: "Te ayuda a calcular la diferencia en porcentaje entre un equipo básico y uno más potente, para decidir si realmente vale la pena invertir ese dinero adicional según tu uso."
      }
    ]
  },
  gpu: {
    etiqueta: "GLOSARIO · GRÁFICOS E IMAGEN",
    titulo: "Tarjeta gráfica (GPU)",
    resumen: "Es la encargada de generar todo lo que ves en la pantalla. Si solo estudias o realizas tareas de oficina, con la básica que incluye el portátil es suficiente; si juegas o editas video, una más potente marca una gran diferencia.",
    materias: [
      {
        nombre: "¿Cómo es por dentro?",
        texto: "Algunos equipos la integran dentro del mismo procesador (lo cual ahorra batería) y otros incluyen una pieza independiente más potente, pensada para videojuegos y diseño."
      },
      {
        nombre: "¿Cómo te ayuda en el día a día?",
        texto: "Mientras el procesador principal realiza tareas una tras otra, la tarjeta gráfica procesa miles de pequeños puntos de color al mismo tiempo para que los juegos y videos se vean fluidos."
      },
      {
        nombre: "¿Por qué se nota al usar tus aplicaciones?",
        texto: "Cuando un programa trabaja con imágenes, videos o diseños en 3D, delega esa labor a esta pieza para terminar más rápido sin volver lento el resto del equipo."
      },
      {
        nombre: "¿Qué tiene que ver con la tecnología de hoy (Industria 4.0)?",
        texto: "Convierte los datos del computador en las imágenes que ves. Actualmente, estas tarjetas también impulsan la inteligencia artificial, la realidad virtual y los diseños en 3D."
      },
      {
        nombre: "¿Cómo aprovechar mejor tu dinero?",
        texto: "Con criterios claros evitas gastos innecesarios: si no vas a jugar ni editar video, ese dinero te rendirá mejor invirtiéndolo en más memoria RAM o en un SSD más rápido."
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
      texto: "precio por GB = precio ÷ capacidad. Te indica cuánto cuesta cada unidad de espacio.",
      ejemplo: `Ejemplo: ${formatearPesos(pBasico)} ÷ ${capBasico} GB = ${formatearPesos(precioPorGB)} por cada GB.`
    },
    {
      titulo: "Regla de tres",
      texto: "Te permite calcular cuánto costaría tener el doble de memoria RAM manteniendo la proporción.",
      ejemplo: `Ejemplo: ${ramBasico} GB ↔ ${formatearPesos(pBasico)} → ${ramBasico * 2} GB ↔ ${formatearPesos(reglaTres)}.`
    },
    {
      titulo: "Porcentaje",
      texto: "Te muestra qué parte de tu dinero utilizas con este equipo.",
      ejemplo: `Ejemplo: ${formatearPesos(pRec)} ÷ ${formatearPesos(pres)} × 100 = ${pctPresupuesto}% de tu presupuesto.`
    },
    {
      titulo: "Variación porcentual",
      texto: "Mide cuánto más costoso (o económico) es el equipo recomendado frente al básico.",
      ejemplo: `Ejemplo: (${formatearPesos(pRec)} − ${formatearPesos(pBasico)}) ÷ ${formatearPesos(pBasico)} × 100 = ${signo}${varPct}%.`
    },
    {
      titulo: "Tablas y decisión",
      texto: "Comparamos con reglas claras según el uso y el presupuesto disponible.",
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
