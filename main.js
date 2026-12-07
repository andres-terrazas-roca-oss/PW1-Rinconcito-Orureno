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
});
