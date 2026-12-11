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
  // ENCABEZADO: alto real, modo compacto y sección activa
  // ==========================================
  const cabecera = document.getElementById("cabecera");

  function medirCabecera() {
    if (!cabecera) return;
    const estabaCompacta = cabecera.classList.contains("compacto");
    cabecera.classList.remove("compacto");
    document.documentElement.style.setProperty("--alto-cabecera", `${cabecera.offsetHeight}px`);
    if (estabaCompacta) cabecera.classList.add("compacto");
  }

  function revisarScroll() {
    if (!cabecera) return;
    const y = window.scrollY;
    // Margen entre 20 y 80 px para que no parpadee al cambiar de tamaño
    if (y > 80) cabecera.classList.add("compacto");
    else if (y < 20) cabecera.classList.remove("compacto");
  }

  medirCabecera();
  revisarScroll();
  window.addEventListener("scroll", revisarScroll, { passive: true });
  window.addEventListener("resize", () => { medirCabecera(); revisarScroll(); });
  const logo = document.querySelector(".logo-cabecera");
  if (logo && !logo.complete) logo.addEventListener("load", medirCabecera, { once: true });

  if ("IntersectionObserver" in window) {
    const enlacesSeccion = Array.from(document.querySelectorAll(".enlace-nav[href^='#']"));
    const observador = new IntersectionObserver((entradas) => {
      entradas.forEach((entrada) => {
        if (!entrada.isIntersecting) return;
        enlacesSeccion.forEach((a) =>
          a.classList.toggle("activo", a.getAttribute("href") === `#${entrada.target.id}`)
        );
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    ["inicio", "menu", "eventos", "ubicacion"].forEach((id) => {
      const seccion = document.getElementById(id);
      if (seccion) observador.observe(seccion);
    });
  }

  // Versión grande de una foto de Cloudinary (sin recorte) para el visor
  function urlGrande(src) {
    return src.replace(/\/image\/upload\/(?:[^/]*_[^/]*\/)?(v\d+\/)/, "/image/upload/f_auto,q_auto,w_1400/$1");
  }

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
        "Disfruta en familia de nuestras especialidades tradicionales y platos a la carta como pique, planchita, brazuelo y costillar, acompañados de cerveza bien fría y refrescos.",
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
  // MÚSICA DE FONDO (arranque al abrir / primer gesto)
  // ==========================================
  const musica = document.getElementById("musica-fondo");
  const btnMusica = document.getElementById("btn-musica");
  const VOLUMEN_MAX = 0.35;
  let fundido = null;
  let silenciadaPorUsuario = false;

  function fundirVolumen(destino, alTerminar) {
    clearInterval(fundido);
    fundido = setInterval(() => {
      const paso = destino > musica.volume ? 0.03 : -0.04;
      const siguiente = musica.volume + paso;
      if ((paso > 0 && siguiente >= destino) || (paso < 0 && siguiente <= destino)) {
        musica.volume = destino;
        clearInterval(fundido);
        if (alTerminar) alTerminar();
      } else {
        musica.volume = Math.min(1, Math.max(0, siguiente));
      }
    }, 60);
  }

  function actualizarBoton(sonando) {
    btnMusica.classList.toggle("sonando", sonando);
    btnMusica.setAttribute("aria-pressed", String(sonando));
    const texto = sonando ? "Desactivar música" : "Activar música";
    btnMusica.setAttribute("aria-label", texto + " de fondo");
    btnMusica.title = texto;
  }

  function guardarPreferencia(valor) {
    try { localStorage.setItem("rinconcito-musica", valor); } catch (e) { /* sin almacenamiento */ }
  }

  // Intenta reproducir CON sonido (fundido suave)
  async function activarMusica(esAutomatico = false) {
    if (silenciadaPorUsuario && esAutomatico) return false;
    try {
      musica.muted = false;
      musica.volume = 0;
      await musica.play();
      actualizarBoton(true);
      fundirVolumen(VOLUMEN_MAX);
      if (!esAutomatico) guardarPreferencia("on");
      return true;
    } catch (error) {
      actualizarBoton(false);
      return false;
    }
  }

  // Plan B: el navegador permite arrancar si está en silencio
  async function arrancarSilenciada() {
    try {
      musica.muted = true;
      musica.volume = VOLUMEN_MAX;
      await musica.play();
      return true;
    } catch (e) {
      return false;
    }
  }

  function desactivarMusica() {
    silenciadaPorUsuario = true;
    actualizarBoton(false);
    guardarPreferencia("off");
    fundirVolumen(0, () => musica.pause());
  }

  if (musica && btnMusica) {
    musica.loop = true;

    btnMusica.addEventListener("click", () => {
      if (btnMusica.classList.contains("sonando")) {
        desactivarMusica();
      } else {
        silenciadaPorUsuario = false;
        activarMusica(false);
      }
    });

    let preferencia = null;
    try { preferencia = localStorage.getItem("rinconcito-musica"); } catch (e) { /* sin almacenamiento */ }

    if (preferencia !== "off") {
      activarMusica(true).then(async (inicioDirecto) => {
        if (inicioDirecto) return;

        // No dejó sonar: arrancar en silencio y dar sonido al primer gesto real
        await arrancarSilenciada();

        // Solo eventos que el navegador considera "gesto del usuario" (scroll/wheel NO sirven)
        const eventosActivacion = ["pointerdown", "click", "keydown", "touchend"];

        const quitarEscuchas = () =>
          eventosActivacion.forEach((ev) => window.removeEventListener(ev, iniciarAlInteractuar, true));

        const iniciarAlInteractuar = async (e) => {
          if (silenciadaPorUsuario) { quitarEscuchas(); return; }
          if (btnMusica.classList.contains("sonando")) { quitarEscuchas(); return; }
          if (e && e.target && btnMusica.contains(e.target)) return;
          const ok = await activarMusica(true);
          if (ok) quitarEscuchas();   // si falla, reintenta en el próximo gesto
        };

        eventosActivacion.forEach((ev) =>
          window.addEventListener(ev, iniciarAlInteractuar, true)
        );
      });
    }

    musica.addEventListener("error", () => actualizarBoton(false), true);
  }

  // ==========================================
  // VISOR MODAL DE IMÁGENES
  // ==========================================
  const modal = document.getElementById("visor-modal");
  const btnCerrar = document.getElementById("visor-cerrar");
  const visorImg = document.getElementById("visor-img");
  const visorFondo = document.getElementById("visor-fondo");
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
        src: urlGrande(img.currentSrc || img.src),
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
      src: urlGrande(img.currentSrc || img.src),
      alt: img.alt || titulo,
      titulo,
      descripcion,
    };
  }

  function abrirVisor(datos) {
    elementoAnterior = document.activeElement;

    visorImg.src = datos.src;
    if (visorFondo) visorFondo.src = datos.src;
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
    if (visorFondo) visorFondo.src = "";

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
