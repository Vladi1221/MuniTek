window.TARJETAS.push({
  nombre: "Agustin Orieta",
  rol: "Backend, Linux y pentesting web.",
  descripcion: "> tarjetubi agregadaaaa",
  avatar: ">_"
});

document.addEventListener("DOMContentLoaded", () => {
  const tarjetas = document.querySelectorAll(".integrante");
//Modifique un poco la estetica porq no me gustaba, si quieren igual ponersela, pongan xd.
  tarjetas.forEach((tarjeta) => {
    if (tarjeta.querySelector("h3")?.textContent !== "Agustin Orieta") return;

    tarjeta.style.cssText = `
      background: #181818;
      border: 1px solid #444;
      border-radius: 0;
      box-shadow: none;
      font-family: "Courier New", monospace;
    `;

    tarjeta.querySelector("h3").style.color = "#dddddd";
    tarjeta.querySelector(".rol").style.color = "#999999";
    tarjeta.querySelector("p").style.color = "#789922";
    tarjeta.querySelector(".avatar").style.color = "#dddddd";
  });
}); 
