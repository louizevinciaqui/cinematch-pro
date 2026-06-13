class Filme {

    constructor(
        titulo,
        genero,
        duracao,
        imagem,
        youtube
    ){
        this.titulo = titulo;
        this.genero = genero;
        this.duracao = duracao;
        this.imagem = imagem;
        this.youtube = youtube;
    }

}

const form = document.getElementById("filmeForm");

form.addEventListener("submit", function(event){

    event.preventDefault();

    const titulo =
        document.getElementById("titulo").value;

    const genero =
        document.getElementById("genero").value;

    const duracao =
        Number(
            document.getElementById("duracao").value
        );

    const imagem =
        document.getElementById("imagem").value;

    const youtube =
        document.getElementById("youtube").value;

    const filme = new Filme(
        titulo,
        genero,
        duracao,
        imagem,
        youtube
    );

    const filmes =
        JSON.parse(
            localStorage.getItem("filmes")
        ) || [];

    filmes.push(filme);

    localStorage.setItem(
        "filmes",
        JSON.stringify(filmes)
    );

    alert("Filme salvo!");

    form.reset();
});