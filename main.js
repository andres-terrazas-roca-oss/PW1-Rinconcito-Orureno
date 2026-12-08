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
