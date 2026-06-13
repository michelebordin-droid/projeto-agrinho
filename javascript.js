// Tema escuro/claro
const btnTema = document.getElementById("btnTema");

btnTema.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});

// Mostrar informação extra
const btnInfo = document.getElementById("btnInfo");
const info = document.getElementById("info");

btnInfo.addEventListener("click", () => {
  info.classList.toggle("hidden");

  info.textContent =
    "A tecnologia no agro inclui drones, sensores e inteligência artificial para aumentar a produção com menos impacto ambiental.";
});