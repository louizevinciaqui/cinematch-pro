const catalogo =
    document.getElementById("catalogo");

const filmes =
    JSON.parse(
        localStorage.getItem("filmes")
    ) || [];

filmes.forEach(filme => {

    catalogo.innerHTML += `
        <article class="card">

            <img
                src="${filme.imagem}"
                alt="Capa do filme ${filme.titulo}"
            >

            <div class="card-content">

                <h3>${filme.titulo}</h3>

                <p>
                    <strong>Gênero:</strong>
                    ${filme.genero}
                </p>

                <p>
                    <strong>Duração:</strong>
                    ${filme.duracao} min
                </p>

            </div>

            <iframe
                src="https://www.youtube.com/embed/${filme.youtube}">
            </iframe>

        </article>
    `;
});

document.getElementById("totalFilmes").textContent =
    `Total de Filmes: ${filmes.length}`;

const totalMinutos =
    filmes.reduce(
        (total, filme) =>
            total + Number(filme.duracao),
        0
    );

document.getElementById("totalMinutos").textContent =
    `Total Assistido: ${totalMinutos} min`;