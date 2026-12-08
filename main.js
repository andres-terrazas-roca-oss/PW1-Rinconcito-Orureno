console.log("Rinconcito Orureño cargado");

document.addEventListener("DOMContentLoaded", () => {
  const enlacesNav = document.querySelectorAll("header nav a[href^='#']");
  const tarjetasPlatos = document.querySelectorAll("#menu article");

  enlacesNav.forEach((enlace) => {
    enlace.addEventListener("click", () => {
      const destino = enlace.getAttribute("href");
      console.log(`Navegando hacia: ${destino}`);
    });
  });

  console.log(`Total de tarjetas de platos cargadas: ${tarjetasPlatos.length}`);

  // ==========================================
  // T05: SELECTOR DE DÍAS / EVENTOS Y VALIDACIÓN
  // ==========================================
  const EVENTOS = [
    {
      id: "jueves",
      botonTexto: "Jueves · Fideos Uchu",
      etiqueta: "Todos los Jueves · Especialidad de la Casa",
      horario: "Desde las 10:00 AM · 35 Bs",
      titulo: "Jueves de Fideos Uchu (35 Bs)",
      descripcion:
        "Servido bien caliente con 3 carnes especiales —jugoso kawi, costillar de cordero y pollo— acompañado de fideo, chuño, arvejas y su infaltable relleno de locoto.",
      extra: "Recomendación: llega temprano o consulta disponibilidad al 72252413 / 63873831."
    },
    {
      id: "viernes-sabado",
      botonTexto: "Vie y Sáb · Carta Casera",
      etiqueta: "Viernes y Sábados · Clásicos y Cortes",
      horario: "Desde las 10:00 AM",
      titulo: "Conejo Lambreado, Pato, Charque y Clásicos",
      descripcion:
        "Disfruta en familia de nuestras especialidades tradicionales y platos a la carta como pique, planchita, brazuelo, costillar y lomito, acompañados de cerveza bien fría y refrescos.",
      extra: "Ideal para compartir en nuestras mesas al aire libre y áreas verdes."
    },
    {
      id: "domingo",
      botonTexto: "Domingo · Pampaku (Pronto)",
      etiqueta: "Muy Pronto · Tradición Dominical",
      horario: "Próximamente los Domingos · Desde las 10:00 AM",
      titulo: "Pampaku Mixto de Chancho y Pollo en Horno de Barro",
      descripcion:
        "Estamos preparando nuestro próximo lanzamiento de los domingos: auténtico pampaku mixto de chancho y pollo cocido en horno de barro para reunir a toda la mesa.",
      extra: "Atentos a nuestras novedades y reservas por WhatsApp o teléfono."
    }
  ];

  const botonesEvento = Array.from(document.querySelectorAll("#selector-eventos .btn-evento"));
  const elEtiqueta = document.getElementById("evento-etiqueta");
  const elHorario = document.getElementById("evento-horario");
  const elTitulo = document.getElementById("evento-titulo");
  const elDescripcion = document.getElementById("evento-descripcion");
  const elExtra = document.getElementById("evento-extra");

  let eventoSeleccionadoId = null;

  function obtenerEventoValido(idSolicitado) {
    if (!Array.isArray(EVENTOS) || EVENTOS.length === 0) {
      return {
        id: "por-defecto",
        etiqueta: "Agenda Semanal",
        horario: "Jue – Dom · Desde las 10:00 AM",
        titulo: "Programación de Rinconcito Orureño",
        descripcion: "Atención de jueves a domingo desde las 10:00 AM en Cochabamba.",
        extra: "Teléfonos: 72252413 – 63873831"
      };
    }

    const encontrado = EVENTOS.find((item) => item.id === idSolicitado);
    return encontrado || EVENTOS[0];
  }

  function renderizarEvento(idSolicitado) {
    const evento = obtenerEventoValido(idSolicitado);
    eventoSeleccionadoId = evento.id;

    if (elEtiqueta) {
      elEtiqueta.textContent = (evento.etiqueta || "").trim() || "Evento Especial";
    }
    if (elHorario) {
      elHorario.textContent = (evento.horario || "").trim() || "Jue – Dom · 10:00 AM";
    }
    if (elTitulo) {
      elTitulo.textContent = (evento.titulo || "").trim() || "Rinconcito Orureño";
    }
    if (elDescripcion) {
      elDescripcion.textContent =
        (evento.descripcion || "").trim() ||
        "Platos caseros y ambiente familiar en Rinconcito Orureño.";
    }
    if (elExtra) {
      elExtra.textContent =
        (evento.extra || "").trim() || "Consultas y reservas: 72252413 – 63873831";
    }

    botonesEvento.forEach((btn) => {
      const esActivo = btn.dataset.evento === eventoSeleccionadoId;
      btn.classList.toggle("activo", esActivo);
      btn.setAttribute("aria-pressed", String(esActivo));
    });
  }

  if (botonesEvento.length > 0) {
    botonesEvento.forEach((btn) => {
      btn.addEventListener("click", () => {
        const idElegido = btn.dataset.evento;
        if (!idElegido || idElegido === eventoSeleccionadoId) {
          renderizarEvento(eventoSeleccionadoId || EVENTOS[0].id);
          return;
        }
        renderizarEvento(idElegido);
      });
    });

    renderizarEvento(EVENTOS[0].id);
  }

  // ==========================================
  // VISOR MODAL DE IMÁGENES
  // ==========================================
  const modal = document.getElementById("visor-modal");
  const btnCerrar = document.getElementById("visor-cerrar");
  const visorImg = document.getElementById("visor-img");
  const visorTitulo = document.getElementById("visor-titulo");
  const visorDescripcion = document.getElementById("visor-descripcion");

  if (!modal || !btnCerrar || !visorImg || !visorTitulo || !visorDescripcion) return;

  let elementoAnterior = null;

  const elementosAmpliables = document.querySelectorAll("#menu article, #menu figure, #inicio figure");
  elementosAmpliables.forEach((el) => {
    if (el.querySelector("img")) {
      el.classList.add("cursor-pointer");
    }
  });

  function extraerDatos(elemento) {
    const img = elemento.querySelector("img");
    if (!img) return null;

    if (elemento.matches("#menu article")) {
      const titulo = elemento.querySelector("h4")?.textContent.trim() || img.alt || "Plato";
      const descripcion = elemento.querySelector("p")?.textContent.trim() || img.alt || "";
      return {
        src: img.currentSrc || img.src,
        alt: img.alt || titulo,
        titulo,
        descripcion,
      };
    }

    const caption = elemento.querySelector("figcaption");
    const textoCaption = caption ? caption.textContent.replace(/\s+/g, " ").trim() : "";
    const titulo = img.alt?.trim() || textoCaption || "Fotografía";
    const descripcion = textoCaption && textoCaption !== titulo ? textoCaption : (img.alt?.trim() || "");

    return {
      src: img.currentSrc || img.src,
      alt: img.alt || titulo,
      titulo,
      descripcion,
    };
  }

  function abrirVisor(datos) {
    elementoAnterior = document.activeElement;

    visorImg.src = datos.src;
    visorImg.alt = datos.alt;
    visorTitulo.textContent = datos.titulo;
    visorDescripcion.textContent = datos.descripcion;

    modal.classList.remove("hidden");
    modal.classList.add("flex");
    document.body.style.overflow = "hidden";
    btnCerrar.focus();
  }

  function cerrarVisor() {
    if (modal.classList.contains("hidden")) return;

    modal.classList.add("hidden");
    modal.classList.remove("flex");
    document.body.style.overflow = "";
    visorImg.src = "";

    if (elementoAnterior instanceof HTMLElement) {
      elementoAnterior.focus();
    }
  }

  document.addEventListener("click", (e) => {
    const objetivo = e.target.closest("#menu article, #menu figure, #inicio figure");
    if (!objetivo) return;

    const datos = extraerDatos(objetivo);
    if (datos) abrirVisor(datos);
  });

  btnCerrar.addEventListener("click", cerrarVisor);

  modal.addEventListener("click", (e) => {
    if (e.target === modal) cerrarVisor();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") cerrarVisor();
  });
});
