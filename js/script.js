let botaoMenu = document.getElementById("menuHamburguer");
let menuPrincipal = document.getElementById("menuPrincipal");

botaoMenu.addEventListener("click", function() {
    menuPrincipal.classList.toggle("ativo");
});

/* nova aba */

let recomendacoes = [
    {
        titulo: "A Hipótese do Amor",
        autor: "Ali Hazelwood",
        genero: "Romance",
        imagem: "https://http2.mlstatic.com/D_NQ_NP_980089-MLU50709668667_072022-O.webp"
    },
    {
        titulo: "Os Sete Maridos de Evelyn Hugo",
        autor: "Taylor Jenkins Reid",
        genero: "Drama",
        imagem: "https://m.media-amazon.com/images/I/91yEPgRcELL._AC_UF1000,1000_QL80_.jpg"
    },
    {
        titulo: "O Príncipe Cruel",
        autor: "Holly Black",
        genero: "Fantasia",
        imagem: "https://m.media-amazon.com/images/I/81FH6q0EqYS.jpg"
    }
];

let lista = document.getElementById("listaRecomendacoes");

for (let livro of recomendacoes) {

    let card = document.createElement("div");
    let titulo = document.createElement("h3");
    let autor = document.createElement("p");
    let genero = document.createElement("span");

    card.classList.add("card-recomendacao");

    titulo.textContent = livro.titulo;
    autor.textContent = livro.autor;
    genero.textContent = livro.genero;

    card.append(titulo, autor, genero);

    lista.append(card);

    let imagem = document.createElement("img");

imagem.src = livro.imagem;
imagem.alt = livro.titulo;

card.append(imagem, titulo, autor, genero);
}

/* formulario */

let formulario = document.getElementById("formContato");

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    let nome = document.getElementById("nome").value.trim();
    let email = document.getElementById("email").value.trim();
    let mensagem = document.getElementById("mensagem").value.trim();
    let resultado = document.getElementById("resultadoFormulario");

    if (nome === "") {
        resultado.textContent = "Por favor, digite seu nome.";
        resultado.style.color = "red";
    }
    else if (email === "" || !email.includes("@")) {
        resultado.textContent = "Digite um e-mail válido.";
        resultado.style.color = "red";
    }
    else if (mensagem.length < 10) {
        resultado.textContent = "Sua mensagem precisa ter pelo menos 10 caracteres.";
        resultado.style.color = "red";
    }
    else {
        resultado.textContent = "Mensagem enviada com sucesso! Obrigada pelo contato 🤎";
        resultado.style.color = "green";

        formulario.reset();
    }
});

/* escuro */

let botaoTema = document.getElementById("modoEscuro");

botaoTema.addEventListener("click", function() {
    document.body.classList.toggle("modo-escuro");

    if (document.body.classList.contains("modo-escuro")) {
        botaoTema.innerHTML = '<i class="fa-solid fa-sun"></i>';
    } else {
        botaoTema.innerHTML = '<i class="fa-solid fa-moon"></i>';
    }
});

