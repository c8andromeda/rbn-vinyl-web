const catalogGrid = document.getElementById("catalogGrid");
const emptyMessage = document.getElementById("emptyMessage");
const searchInput = document.getElementById("searchInput");
const decadeFilter = document.getElementById("decadeFilter");
const formatFilter = document.getElementById("formatFilter");

let selectedGenre = "todos";
let vinylRecords = [];

async function getVinyl() {

    try {

        const response = await fetch("http://localhost:3000/vinyl");

        if (!response.ok) {
            throw new Error("No se pudieron obtener los discos");
        }

        const data = await response.json();

        vinylRecords = Array.isArray(data) ? data : data.vinyl;

        if (!Array.isArray(vinylRecords)) {
            throw new Error("La respuesta de la API no contiene un catálogo válido");
        }

        renderCatalog();

    } catch (error) {

        console.error("Error:", error);

        Swal.fire({
            icon: "error",
            title: "Oops...",
            text: error.message
        });

    }

}

function renderCatalog() {

    const search = searchInput
        ? searchInput.value.trim().toLowerCase()
        : "";

    const filtered = vinylRecords.filter(record => {

        const decade = `${Math.floor(record.ano / 10) * 10}s`;

        const format = (record.prensaje || "").toLowerCase().includes("doble")
            ? "double"
            : "single";

        const matchesGenre =
            selectedGenre === "todos" ||
            record.genero.toLowerCase().includes(selectedGenre.toLowerCase());

        const matchesDecade =
            !decadeFilter ||
            decadeFilter.value === "all" ||
            decade === decadeFilter.value;

        const matchesFormat =
            !formatFilter ||
            formatFilter.value === "all" ||
            format === formatFilter.value;

        const matchesSearch =
            `${record.titulo_album} ${record.artista} ${record.genero}`
                .toLowerCase()
                .includes(search);

        return (
            matchesGenre &&
            matchesDecade &&
            matchesFormat &&
            matchesSearch
        );

    });

    catalogGrid.innerHTML = filtered.map(record => `

        <article class="catalog-card overflow-hidden rounded-xl border border-black/5 bg-[#FFFCF8] p-3 shadow-sm">

            <div class="relative overflow-hidden rounded-lg border border-black/10 bg-[#e8e6e1] p-2">

                <span class="absolute left-2 top-2 z-10 rounded bg-secondary/75 px-2 py-1 text-[9px] font-bold text-white sans">
                    ${record.prensaje}
                </span>

                <img
                    src="${record.portada || 'https://placehold.co/400x400?text=Vinyl'}"
                    alt="Portada de ${record.titulo_album}"
                    class="album-cover w-full rounded object-cover"
                >

            </div>


            <div class="flex items-center justify-between gap-2 pt-3 sans">

                <span class="text-[9px] font-bold uppercase tracking-wide text-primary">
                    ${record.genero} • ${record.ano}
                </span>

                <span class="shrink-0 text-[10px] text-gray-600">
                    Stock: ${record.stock_uds}
                </span>

            </div>


            <h3
                class="mt-1 truncate text-xl leading-tight"
                title="${record.titulo_album}"
            >
                ${record.titulo_album}
            </h3>


            <p class="sans text-xs text-gray-600">
                ${record.artista}
            </p>


            <div class="mt-5 flex items-center justify-between gap-2">

                <p class="text-xl">
                    ${Number(record.precio).toFixed(2)}

                    <span class="sans text-[9px] text-gray-500">
                        USD
                    </span>
                </p>


                <button
                    type="button"
                    class="view-record-btn rounded-lg bg-secondary px-3 py-2 text-[10px] font-semibold text-white transition hover:bg-primary sans"
                    data-id="${record.id}"
                >
                    Ver disco →
                </button>

            </div>

        </article>

    `).join("");

    if (emptyMessage) {
        emptyMessage.classList.toggle("hidden", filtered.length !== 0);
    }

}

function showRecord(id) {

    const record = vinylRecords.find(item => String(item.id) === String(id));

    if (!record) return;

    Swal.fire({

        title: record.titulo_album,

        html: `
            <div class="text-left">

                <p><strong>Artista:</strong> ${record.artista}</p>

                <p><strong>Género:</strong> ${record.genero}</p>

                <p><strong>Año:</strong> ${record.ano}</p>

                <p><strong>Prensaje:</strong> ${record.prensaje}</p>

                <p><strong>Catálogo:</strong> ${record.sello_catalogo}</p>

                <p><strong>Precio:</strong> $${Number(record.precio).toFixed(2)} USD</p>

                <p><strong>Stock:</strong> ${record.stock_uds} unidades</p>

            </div>
        `,

        confirmButtonText: "Cerrar",

        confirmButtonColor: "#333333"

    });

}

document.querySelectorAll(".genre-chip").forEach(button => {

    button.addEventListener("click", () => {

        selectedGenre = button.dataset.genre;

        document.querySelectorAll(".genre-chip").forEach(chip => {

            chip.classList.remove("bg-sky-600", "text-white");

            chip.classList.add("bg-[#eee9df]", "text-[#292929]");

        });

        button.classList.add("bg-sky-600", "text-white");

        button.classList.remove("bg-[#eee9df]", "text-[#292929]");

        renderCatalog();

    });

});

if (decadeFilter) {

    decadeFilter.addEventListener("change", renderCatalog);

}

if (formatFilter) {

    formatFilter.addEventListener("change", renderCatalog);

}

if (searchInput) {

    searchInput.addEventListener("input", renderCatalog);

}

const newsletterForm = document.getElementById("newsletterForm");

if (newsletterForm) {

    newsletterForm.addEventListener("submit", event => {

        event.preventDefault();

        document.getElementById("newsletterMessage").textContent =
            "¡Gracias! Tu correo fue registrado en esta demostración.";

        event.target.reset();

    });

}

if (catalogGrid) {

    catalogGrid.addEventListener("click", event => {

        const button = event.target.closest(".view-record-btn");

        if (!button) return;

        showRecord(button.dataset.id);

    });

}

getVinyl();