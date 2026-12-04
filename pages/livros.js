const botaoMenu = document.getElementById("menu-hamburguer");
const sidebar = document.getElementById("sidebar");

botaoMenu.addEventListener("click", function() {

    sidebar.classList.toggle("aberto");

});

const livrosRecomendados = [
    {
        titulo: "Dom Casmurro",
        autor: "Machado de Assis",
        genero: "Romance",
        imagem: "../imagem/dom.jpg"
    },

    {
        titulo: "Hábitos Atômicos",
        autor: "James Clear",
        genero: "Desenvolvimento pessoal",
        imagem: "../imagem/Livro Hábitos Atômicos, James Clear.jpg"
    },

    {
        titulo: "O Gato que Amava Livros",
        autor: "Sosuke Natsukawa",
        genero: "Ficção",
        imagem: "../imagem/O Gato que amava livros 🐾.jpg"
    },

    {
        titulo: "A Culpa é das Estrelas",
        autor: "John Green",
        genero: "Romance",
        imagem: "../imagem/Categoria_ Livros - CAPA Sub-categoria_ A culpa é das estrelas - John Green.jpg"
    }
];

const listaRecomendados = document.getElementById("lista-recomendados");

for (const livro of livrosRecomendados) {

    const card = document.createElement("article");
    card.classList.add("livro-card");

    const capa = document.createElement("img");
    capa.src = livro.imagem;
    capa.alt = livro.titulo;

    const containerCapa = document.createElement("div");
    containerCapa.classList.add("capa-livro");
    containerCapa.append(capa);

    const titulo = document.createElement("h3");
    titulo.textContent = livro.titulo;

    const autor = document.createElement("p");
    autor.classList.add("autor");
    autor.textContent = livro.autor;

    const genero = document.createElement("span");
    genero.classList.add("status");
    genero.textContent = livro.genero;

    card.append(containerCapa, titulo, autor, genero);

    listaRecomendados.append(card);
}

    // Seleciona o botão do modo escuro
    const botaoTema = document.getElementById("botao-tema");

    // Adiciona um evento de clique
    botaoTema.addEventListener("click", function () {

    // Ativa ou desativa o modo escuro
    document.body.classList.toggle("modo-escuro");

    });