javascript
// ========== MENU HAMBURGUER PARA MOBILE ==========
// Função para abrir/fechar o menu em dispositivos móveis
function toggleMenu() {
    const menuLinks = document.getElementById('menuLinks');
    menuLinks.classList.toggle('ativo');
    
    // Animação do ícone hamburguer
    const hamburguer = document.querySelector('.menu-hamburguer');
    hamburguer.classList.toggle('ativo');
}

// Fechar o menu ao clicar em um link (para mobile)
document.querySelectorAll('.menu-links a').forEach(link => {
    link.addEventListener('click', () => {
        const menuLinks = document.getElementById('menuLinks');
        menuLinks.classList.remove('ativo');
    });
});

// ========== FUNÇÕES DE INTERATIVIDADE ==========

// Função 1: Mostrar mensagem quando clicar nos tópicos (Slide 1)
function mostrarMensagem(tipo) {
    const mensagemDiv = document.getElementById('mensagem');
    let texto = '';
    
    // Escolhe a mensagem baseada no que foi clicado
    switch(tipo) {
        case 'desafio':
            texto = '🌎 O Brasil precisa conciliar crescimento com preservação!';
            break;
        case 'producao':
            texto = '🏭 Produzir de forma sustentável é possível e necessário!';
            break;
        case 'preservacao':
            texto = '🌳 Preservar hoje garante nosso futuro!';
            break;
        case 'futuro':
            texto = '🤝 Juntos podemos construir um Brasil mais sustentável!';
            break;
        default:
            texto = '🌱 Brasil Sustentável: nosso compromisso com o futuro!';
    }
    
    // Mostra a mensagem com animação
    mensagemDiv.textContent = texto;
    mensagemDiv.classList.add('mostrar');
    
    // Esconde a mensagem após 3 segundos
    setTimeout(() => {
        mensagemDiv.classList.remove('mostrar');
    }, 3000);
}

// Função 2: Mudar cor do card ao passar o mouse (Slide 2)
function mudarCor(elemento) {
    elemento.style.backgroundColor = 'var(--azul-bebe)';
    elemento.style.transform = 'scale(1.02)';
}

function voltarCor(elemento) {
    elemento.style.backgroundColor = 'white';
    elemento.style.transform = 'scale(1)';
}

// Função 3: Destacar item ao clicar (Slide 3)
function destacarItem(elemento) {
    // Remove destaque de todos os itens
    document.querySelectorAll('.item-lista').forEach(item => {
        item.style.backgroundColor = 'white';
        item.style.transform = 'scale(1)';
        item.style.boxShadow = 'none';
    });
    
    // Destaca o item clicado
    elemento.style.backgroundColor = 'var(--azul-claro)';
    elemento.style.transform = 'scale(1.02)';
    elemento.style.boxShadow = '0 4px 8px rgba(0,0,0,0.2)';
    
    // Muda a cor do texto do parágrafo dentro do item
    const paragrafo = elemento.querySelector('p');
    if (paragrafo) {
        paragrafo.style.color = 'white';
    }
}

// Função 4: Mostrar/esconder detalhes ao clicar (Slide 4)
function toggleDetalhe(elemento) {
    const detalhe = elemento.querySelector('.detalhe');
    
    if (detalhe.style.display === 'none' || detalhe.style.display === '') {
        detalhe.style.display = 'block';
        elemento.style.backgroundColor = 'var(--azul-bebe)';
    } else {
        detalhe.style.display = 'none';
        elemento.style.backgroundColor = 'white';
    }
}

// Função 5: Animar gráfico (Slide 5)
function animarGrafico() {
    const barra1 = document.getElementById('barra1');
    const barra2 = document.getElementById('barra2');
    
    // Alturas aleatórias para simular dados diferentes
    const altura1 = Math.floor(Math.random() * 150) + 50; // Entre 50 e 200
    const altura2 = Math.floor(Math.random() * 150) + 50;
    
    barra1.style.height = altura1 + 'px';
    barra2.style.height = altura2 + 'px';
    
    // Muda a cor das barras
    barra1.style.backgroundColor = 'var(--azul-escuro)';
    barra2.style.backgroundColor = 'var(--azul-medio)';
    
    // Volta à cor original após 1 segundo
    setTimeout(() => {
        barra1.style.backgroundColor = 'var(--azul-claro)';
        barra2.style.backgroundColor = 'var(--azul-claro)';
    }, 500);
}

// Função 6: Mudar citação (Slide 6)
function mudarCitacao() {
    const citacaoElement = document.getElementById('citacao-texto');
    const citacoes = [
        '"Desenvolvimento sustentável não é um ponto de chegada, mas um caminho que precisamos construir juntos."',
        '"O futuro pertence àqueles que entendem que preservar é a única forma de prosperar."',
        '"Produzir com responsabilidade é plantar hoje a colheita de amanhã."',
        '"Brasil sustentável: onde o crescimento econômico e a natureza caminham juntos."',
        '"Cuidar da natureza é o melhor investimento que podemos fazer."'
    ];
    
    // Escolhe uma citação aleatória
    const indiceAleatorio = Math.floor(Math.random() * citacoes.length);
    citacaoElement.textContent = citacoes[indiceAleatorio];
    
    // Animação da citação
    citacaoElement.style.animation = 'none';
    citacaoElement.offsetHeight; // Força reflow
    citacaoElement.style.animation = 'slideIn 0.5s';
}

// ========== FUNÇÕES ADICIONAIS ==========

// Scroll suave ao clicar nos links do menu
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Detectar quando um slide está visível e adicionar animação
window.addEventListener('scroll', () => {
    const slides = document.querySelectorAll('.slide');
    
    slides.forEach(slide => {
        const slideTop = slide.getBoundingClientRect().top;
        const slideBottom = slide.getBoundingClientRect().bottom;
        
        // Se o slide estiver visível na tela
        if (slideTop < window.innerHeight && slideBottom > 0) {
            slide.style.opacity = '1';
            slide.style.transform = 'translateY(0)';
        }
    });
});

// Inicializar com opacidade 0 para animação de entrada
document.querySelectorAll('.slide').forEach(slide => {
    slide.style.opacity = '0';
    slide.style.transform = 'translateY(20px)';
    slide.style.transition = 'all 0.6s';
});

// ========== MENSAGEM DE BOAS-VINDAS ==========
// Mostra uma mensagem quando a página carrega
window.onload = function() {
    setTimeout(() => {
        alert('🌱 Bem-vinda ao site sobre Brasil Sustentável! 🌱\n\nClique nos elementos azuis para ver interatividade!');
    }, 500);
};
