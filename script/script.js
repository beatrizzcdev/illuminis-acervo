// =========================================================
// ELEMENTOS DA PÁGINA
// =========================================================
const chips      = document.querySelectorAll('.genero');
const chipTodos  = document.querySelector('.genero[data-filtro="todos"]');
const livros     = [...document.querySelectorAll('.livro')];
const contador   = document.getElementById('contador');
const select     = document.querySelector('.grupo-filtro select');
const btnAplicar = document.querySelector('.aplicar');
const btnLimpar  = document.querySelector('.limpar');
const btnMenu    = document.getElementById('btn-menu');
const menu       = document.querySelector('.menu-principal');
const listaDestaques = document.getElementById('lista-destaques');
const form       = document.getElementById('form-contato');
const msgForm    = document.getElementById('mensagem-form');

const TEXTO_TOTAL = '1.248 livros encontrados';

// =========================================================
// MENU HAMBÚRGUER
// =========================================================
if (btnMenu && menu) {
    btnMenu.addEventListener('click', () => {
        const aberto = menu.classList.toggle('aberto');
        btnMenu.setAttribute('aria-expanded', aberto);
        btnMenu.firstElementChild.className = aberto ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
    });
}

// =========================================================
// CONTEÚDO GERADO PELO JS: array de objetos + createElement
// + append dentro de um for...of
// =========================================================
const destaques = [
    { titulo: 'Sapiens', autor: 'Yuval Noah Harari', descricao: 'Uma breve história da humanidade, da pré-história aos dias de hoje.' },
    { titulo: '1984', autor: 'George Orwell', descricao: 'Uma distopia sobre vigilância, controle e liberdade.' },
    { titulo: 'O Pequeno Príncipe', autor: 'Antoine de Saint-Exupéry', descricao: 'Uma fábula sobre amizade e sobre o que realmente importa.' },
    { titulo: 'Harry Potter e a pedra filosofal', autor: 'J.K. Rowling', descricao: 'O início da jornada de um jovem bruxo em Hogwarts.' }
];

function criarDestaques() {
    if (!listaDestaques) return;

    for (const item of destaques) {
        const card = document.createElement('article');
        card.className = 'destaque';

        const titulo = document.createElement('h3');
        titulo.textContent = item.titulo;

        const autor = document.createElement('p');
        autor.className = 'destaque-autor';
        autor.textContent = item.autor;

        const descricao = document.createElement('p');
        descricao.className = 'destaque-descricao';
        descricao.textContent = item.descricao;

        card.append(titulo, autor, descricao);
        listaDestaques.append(card);
    }
}

// =========================================================
// FILTROS (funcionam com os cards que já estão no HTML)
// =========================================================
const faixasAno = {
    '2025': [2025, 2025],
    '2020 - 2024': [2020, 2024],
    '2015 - 2019': [2015, 2019],
    '2010 - 2014': [2010, 2014],
    'antes de 2010': [0, 2009]
};

const faixasNota = {
    '5 estrelas': [4.5, 5],
    '4 e 5 estrelas': [4, 5],
    '3 e 4 estrelas': [3, 4.49],
    'menos de 3 estrelas': [0, 2.99]
};

// localiza cada grupo da lateral pelo título (h3)
const grupos = {};
document.querySelectorAll('.grupo-filtro').forEach(g => {
    grupos[g.querySelector('h3').textContent.trim().toLowerCase()] = g;
});

// texto do label sem o número entre parênteses, ex.: "(842)"
function textoLabel(label) {
    const copia = label.cloneNode(true);
    copia.querySelectorAll('span').forEach(s => s.remove());
    return copia.textContent.trim().toLowerCase();
}

function marcados(grupo) {
    if (!grupo) return [];
    return [...grupo.querySelectorAll('input:checked')]
        .map(input => textoLabel(input.closest('label')));
}

function chipAtivo() {
    const ativo = document.querySelector('.genero.ativo');
    if (!ativo) return 'todos';
    return (ativo.dataset.filtro || ativo.textContent).trim().toLowerCase();
}

function marcarChip(chip) {
    chips.forEach(c => c.classList.remove('ativo'));
    if (chip) chip.classList.add('ativo');
}

function filtrar() {
    const chip       = chipAtivo();
    const generosSel = marcados(grupos['gênero']);
    const autorSel   = select && select.selectedIndex > 0
        ? select.value.trim().toLowerCase()
        : '';
    const anosSel    = marcados(grupos['ano de publicação']).map(t => faixasAno[t]).filter(Boolean);
    const notasSel   = marcados(grupos['avaliação']).map(t => faixasNota[t]).filter(Boolean);

    let visiveis = 0;

    livros.forEach(livro => {
        const generos = (livro.dataset.genero || '')
            .toLowerCase()
            .split(',')
            .map(g => g.trim());

        const autor = livro.querySelector('.autor').textContent.trim().toLowerCase();
        const ano   = Number(livro.dataset.ano);
        const nota  = parseFloat(livro.querySelector('.avaliacao').textContent.replace('★', ''));

        const okChip  = chip === 'todos' || generos.includes(chip);
        const okGen   = !generosSel.length || generosSel.some(g => generos.includes(g));
        const okAutor = !autorSel || autor === autorSel;
        const okAno   = !anosSel.length || anosSel.some(([a, b]) => ano >= a && ano <= b);
        const okNota  = !notasSel.length || notasSel.some(([a, b]) => nota >= a && nota <= b);

        const mostrar = okChip && okGen && okAutor && okAno && okNota;
        livro.style.display = mostrar ? '' : 'none';
        if (mostrar) visiveis++;
    });

    if (contador) {
        contador.textContent = visiveis === livros.length
            ? TEXTO_TOTAL
            : `${visiveis} livros encontrados`;
    }
}

// botões de gênero do topo
chips.forEach(chip => {
    chip.addEventListener('click', (e) => {
        e.preventDefault();
        marcarChip(chip);

        // evita conflito com os checkboxes de gênero da lateral
        if (grupos['gênero']) {
            grupos['gênero'].querySelectorAll('input').forEach(i => i.checked = false);
        }
        filtrar();
    });
});

// "Aplicar filtros"
if (btnAplicar) {
    btnAplicar.addEventListener('click', () => {
        marcarChip(chipTodos);
        filtrar();
    });
}

// "Limpar filtros"
if (btnLimpar) {
    btnLimpar.addEventListener('click', () => {
        document.querySelectorAll('.filtros input[type="checkbox"]').forEach(i => i.checked = false);
        if (select) select.selectedIndex = 0;
        marcarChip(chipTodos);
        filtrar();
    });
}

// =========================================================
// FORMULÁRIO COM VALIDAÇÃO (submit + preventDefault, sem alert)
// =========================================================
function mostrarErro(campo, texto) {
    document.getElementById(`erro-${campo.id}`).textContent = texto;
    campo.classList.toggle('invalido', texto !== '');
}

function validarNome(campo) {
    const valor = campo.value.trim();
    if (valor === '') return 'Digite seu nome.';
    if (valor.length < 3) return 'O nome precisa ter pelo menos 3 letras.';
    return '';
}

function validarEmail(campo) {
    const valor = campo.value.trim();
    if (valor === '') return 'Digite seu e-mail.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor)) return 'Digite um e-mail válido, como nome@email.com.';
    return '';
}

function validarMensagem(campo) {
    const valor = campo.value.trim();
    if (valor === '') return 'Escreva sua sugestão.';
    if (valor.length < 10) return 'A sugestão precisa ter pelo menos 10 caracteres.';
    return '';
}

if (form) {
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const nome     = document.getElementById('nome');
        const email    = document.getElementById('email');
        const mensagem = document.getElementById('mensagem');

        const erroNome     = validarNome(nome);
        const erroEmail    = validarEmail(email);
        const erroMensagem = validarMensagem(mensagem);

        mostrarErro(nome, erroNome);
        mostrarErro(email, erroEmail);
        mostrarErro(mensagem, erroMensagem);

        if (erroNome || erroEmail || erroMensagem) {
            msgForm.className = 'mensagem-form erro-geral';
            msgForm.textContent = 'Corrija os campos destacados e tente de novo.';
            return;
        }

        msgForm.className = 'mensagem-form sucesso';
        msgForm.textContent = `Obrigado, ${nome.value.trim()}! Sua sugestão foi enviada.`;
        form.reset();
    });
}

// =========================================================
// INÍCIO
// =========================================================
criarDestaques();