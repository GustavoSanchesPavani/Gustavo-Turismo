
document.addEventListener('DOMContentLoaded', () => {

  // Cabeçalho
  const cabecalho = document.getElementById('cabecalho');
  const alternadorMenu = document.getElementById('alternador-menu');
  const menuMobile = document.getElementById('menu-mobile');
  const iconeMenuAbrir = document.getElementById('icone-menu-abrir');
  const iconeMenuFechar = document.getElementById('icone-menu-fechar');

  // Alterar fundo do cabeçalho ao rolar
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      cabecalho.classList.add('rolado');
    } else {
      cabecalho.classList.remove('rolado');
    }
  });

  // Abrir/Fechar menu mobile
  alternadorMenu.addEventListener('click', () => {
    menuMobile.classList.toggle('escondido');
    iconeMenuAbrir.classList.toggle('escondido');
    iconeMenuFechar.classList.toggle('escondido');
  });

  // Fechar menu mobile ao clicar em um link
  const linksMobile = document.querySelectorAll('#menu-mobile a');
  linksMobile.forEach(link => {
    link.addEventListener('click', () => {
      menuMobile.classList.add('escondido');
      iconeMenuAbrir.classList.remove('escondido');
      iconeMenuFechar.classList.add('escondido');
    });
  });

  // Depoimentos (Carrossel)
  const slidesDepoimento = document.querySelectorAll('.slide-depoimento');
  const botoesNavegacaoDepoimento = document.querySelectorAll('.botao-navegacao-depoimento');
  const linhaNavegacao = document.querySelector('.linha-navegacao-depoimento-ativa');
  let indiceAtivo = 0;
  let intervaloDepoimento;

  function mostrarDepoimento(indice) {
    // Esconde todos os slides
    slidesDepoimento.forEach(slide => {
      slide.classList.remove('ativo');
    });

    // Mostra o slide correto
    slidesDepoimento[indice].classList.add('ativo');

    // Atualiza os botões de navegação
    botoesNavegacaoDepoimento.forEach(botao => {
        botao.classList.remove('ativo');
    });
    const botaoAtivo = botoesNavegacaoDepoimento[indice];
    botaoAtivo.classList.add('ativo');

    // Move a linha animada
    if (linhaNavegacao && botaoAtivo) {
        linhaNavegacao.style.width = `${botaoAtivo.offsetWidth}px`;
        linhaNavegacao.style.left = `${botaoAtivo.offsetLeft}px`;
    }

    indiceAtivo = indice;
  }
  
  function iniciarCarrosselDepoimentos() {
    intervaloDepoimento = setInterval(() => {
        const proximoIndice = (indiceAtivo + 1) % slidesDepoimento.length;
        mostrarDepoimento(proximoIndice);
    }, 5000);
  }

  function pararCarrosselDepoimentos() {
      clearInterval(intervaloDepoimento);
  }

  botoesNavegacaoDepoimento.forEach(botao => {
      botao.addEventListener('click', () => {
          pararCarrosselDepoimentos(); // Para o carrossel automático
          const indice = parseInt(botao.getAttribute('data-index'));
          mostrarDepoimento(indice);
          iniciarCarrosselDepoimentos(); // Reinicia o carrossel
      });
  });

  // Inicia o carrossel de depoimentos
  if (slidesDepoimento.length > 0) {
    mostrarDepoimento(0);
    iniciarCarrosselDepoimentos();
  }

  // Ano Dinâmico no Rodapé
  const elementoAno = document.getElementById('ano-atual');
  if (elementoAno) {
    elementoAno.textContent = new Date().getFullYear();
  }

  // Rolagem Suave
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

});
