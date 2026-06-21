const secciones = [
    { btnId: "QS",       contenidoId: "texto-QS" },
    { btnId: "mision",   contenidoId: "texto-mision" },
    { btnId: "vision",   contenidoId: "texto-vision" },
    { btnId: "objetivo", contenidoId: "texto-objetivo" },
];

secciones.forEach(({ btnId, contenidoId }) => {
    const btn = document.getElementById(btnId);
    const contenido = document.getElementById(contenidoId);

    btn.addEventListener("click", () => {
        const abierto = contenido.classList.toggle("abierto");
        btn.textContent = abierto ? "Ver menos" : "Saber más";
    });
});