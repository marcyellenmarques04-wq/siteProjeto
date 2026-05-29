

       //começo do botão hamburguer//
    
    // Menu Hambúrguer
const hamburger = document.getElementById('hamburger');
const menu = document.getElementById('menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    menu.classList.toggle('active');
});

// Fechar menu ao clicar em um link
document.querySelectorAll('.menu a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        menu.classList.remove('active');
    });
});

//*******************Começo do botão de frases aleatorias***********************
// 1. Sua lista de frases (Array)
const frases = [
  "Nem todos os que vagam estão perdidos.",
  "O que importa não é o que nos acontece, mas o que fazemos com o tempo que nos é dado.",
  "Muitos que vivem merecem a morte. E alguns que morrem merecem viver.",
  "Até a menor das pessoas pode mudar o curso do futuro.",
  "A coragem é encontrada em lugares improváveis.",
  "Um anel para a todos governar, um anel para encontrá-los..."
];

// Função para escolher e exibir uma frase aleatória
function exibirFraseAleatoria() {
  const elementoFrase = document.getElementById('frase-tolkien');
  
  // Sorteia um índice da lista
  const indice = Math.floor(Math.random() * frases.length);
  
  // Aplica a frase ao HTML
  elementoFrase.innerText = `"${frases[indice]}"`;
}

// Executa assim que a página terminar de carregar
window.onload = () => {
  exibirFraseAleatoria();
  
  // 4. Configura para trocar a frase automaticamente a cada 10 segundos
  // 10000 milissegundos = 10 segundos
  setInterval(exibirFraseAleatoria, 10000);
};




//*************************************************************************************************** */
//começo do carrossel de seções
     // Seleciona todos os containers de carrossel
const todosOsCarrosseis = document.querySelectorAll('.meu-carrossel');

todosOsCarrosseis.forEach(container => {
    // Busca os elementos APENAS dentro deste container específico
    const carousel = container.querySelector('.carousel');
    const prevBtn = container.querySelector('.prev');
    const nextBtn = container.querySelector('.next');
    
    const autoPlayDelay = 4000;
    let interval;

    // Função para calcular largura do card deste carrossel específico
    const getCardWidth = () => {
        const card = carousel.querySelector('.card');
        return card ? card.offsetWidth + 20 : 0;
    };

    function moverProximo() {
        const currentScroll = carousel.scrollLeft;
        const maxScroll = carousel.scrollWidth - carousel.offsetWidth;
        const cardWidth = getCardWidth();

        if (currentScroll >= maxScroll - 5) {
            carousel.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
            carousel.scrollBy({ left: cardWidth, behavior: 'smooth' });
        }
    }

    function moverAnterior() {
        const cardWidth = getCardWidth();
        if (carousel.scrollLeft <= 5) {
            carousel.scrollTo({ left: carousel.scrollWidth, behavior: 'smooth' });
        } else {
            carousel.scrollBy({ left: -cardWidth, behavior: 'smooth' });
        }
    }

    function resetTimer() {
        clearInterval(interval);
        interval = setInterval(moverProximo, autoPlayDelay);
    }

    // Eventos de clique nos botões deste carrossel
    nextBtn.addEventListener('click', () => {
        moverProximo();
        resetTimer();
    });

    prevBtn.addEventListener('click', () => {
        moverAnterior();
        resetTimer();
    });

    // Inicia o autoplay deste carrossel
    resetTimer();

    // Pausa o autoplay quando o mouse está em cima (opcional, melhora a UX)
    container.addEventListener('mouseenter', () => clearInterval(interval));
    container.addEventListener('mouseleave', resetTimer);
});




// Lógica para tornar os cards clicáveis (Geral)
document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('click', () => {
        const url = card.getAttribute('data-url');
        if (url) window.location.href = url;
    });
});


// ================= LOGIN =================


// verifica se existe usuário salvo
const usuarioSalvo = localStorage.getItem("usuarioLogado");

// elementos
const areaLogin = document.getElementById("area-login");
const usuarioArea = document.getElementById("usuario-area");
const usuarioHeader = document.getElementById("usuario-header");

// se estiver logado
if(usuarioSalvo){

    areaLogin.style.display = "none";

    usuarioArea.style.display = "flex";

    usuarioHeader.innerText = usuarioSalvo;
}

// abrir/fechar menu
function toggleMenuUsuario(){

    const menu = document.getElementById("menu-usuario");

    if(menu.style.display === "flex"){

        menu.style.display = "none";

    }else{

        menu.style.display = "flex";

    }
}
// editar nome
function editarNome(){

    const novoNome = prompt("Digite seu novo nome:");

    if(novoNome){

        localStorage.setItem("usuarioLogado", novoNome);

        usuarioHeader.innerText = novoNome;

        alert("Nome atualizado!");
    }
}

// editar nome
function editaremail(){

    const novoemail = prompt("Digite seu novo email:");

    if(novoemail){

        localStorage.setItem("usuarioLogado", novoemail);

        usuarioHeader.innerText = novoemail;

        alert("Email atualizado!");
    }
}



// logout
function logout(){

    localStorage.removeItem("usuarioLogado");

    window.location.reload();
}

async function salvarAlteracoes(){

    const novoNome = document.getElementById("novo-nome").value;

    const novoEmail = document.getElementById("novo-email").value;

    const novaSenha = document.getElementById("nova-senha").value;

    const emailAtual = localStorage.getItem("emailUsuario");

    try{

        const formData = new FormData();

        formData.append("emailAtual", emailAtual);

        formData.append("novoNome", novoNome);

        formData.append("novoEmail", novoEmail);

        formData.append("novaSenha", novaSenha);

        const resposta = await fetch("atualizar_usuario.php",{

            method: "POST",
            body: formData

        });

        const dados = await resposta.json();

        if(dados.success){

            // atualiza localStorage
            localStorage.setItem("usuarioLogado", novoNome);

            localStorage.setItem("emailUsuario", novoEmail);

            // atualiza nome na tela
            document.getElementById("usuario-header").innerText = novoNome;

            alert("Dados atualizados com sucesso!");

        }else{

            alert(dados.message);

        }

    }catch(erro){

        console.log(erro);

    }
}

