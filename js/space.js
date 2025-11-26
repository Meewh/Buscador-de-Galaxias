const inputBuscar = document.getElementById("inputBuscar");
const btnBuscar = document.getElementById("btnBuscar");
const contenedor = document.getElementById("contenedor");

function crearCard({ title, description, date, image }) {
    return `
    <div class="card shadow-sm">
      <img src="${image}" alt="${title}">
      <div class="card-body">
        <h5 class="card-title">${title}</h5>
        <p class="card-text">${description || "Sin descripción disponible."}</p>
        <p class="text-muted mt-2">${date || "Fecha desconocida"}</p>
      </div>
    </div>
  `;
}

async function buscarImagenes() {
    const query = inputBuscar.value.trim();
    contenedor.innerHTML = ""; // limpiar
    if (query === "") {
        contenedor.innerHTML = `<p class="text-white">Ingrese una palabra para buscar.</p>`;
        return;
    }
    try {
        const response = await fetch(`https://images-api.nasa.gov/search?q=${query}`);
        const data = await response.json();

        const resultados = data.collection.items;

        if (!resultados.length) {
            contenedor.innerHTML = `<p class="text-white">No se encontraron imágenes para "${query}".</p>`;
            return;
        }

        resultados.forEach(item => {
            const {
                data: [{ title, description, date_created }],
                links
            } = item;
            const image = links?.find(l => l.render === "image")?.href;
            if (!image) return;
            contenedor.innerHTML += crearCard({
                title,
                description,
                date: date_created,
                image
            });
        });
    } catch (err) {
        contenedor.innerHTML = `<p class="text-danger">Error al cargar los datos.</p>`;
        console.error(err);
    }
}
btnBuscar.addEventListener("click", buscarImagenes);
