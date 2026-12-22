const TOTAL_PISTAS = 6;

// Cada pista exibe a carta (pista1.jpeg a pista6.jpeg) e uma foto inteira da Gizely
const PISTAS = {
  1: {
    titulo: "A Primeira Pista",
    icone: "📜",
    texto: "Leia a carta com atenção e dê o primeiro passo.",
    carta: "imagens/pista1.jpeg",
    foto: "imagens/image2.jpeg"
  },
  2: {
    titulo: "A Segunda Pista",
    icone: "🌸",
    texto: "Siga o sorriso. O segundo passo começa agora.",
    carta: "imagens/pista2.jpeg",
    foto: "imagens/image3.jpeg"
  },
  3: {
    titulo: "A Terceira Pista",
    icone: "❄️",
    texto: "Siga o rastro do gelo. O mistério está bem guardado.",
    carta: "imagens/pista3.jpeg",
    foto: "imagens/image6.jpg"
  },
  4: {
    titulo: "A Quarta Pista",
    icone: "🌊",
    texto: "Leve a guardiã com você. A maré indica o caminho.",
    carta: "imagens/pista4.jpeg",
    foto: "imagens/image7.jpeg"
  },
  5: {
    titulo: "A Quinta Pista",
    icone: "🗝️",
    texto: "Apenas siga a guardiã. O destino revelará o sabor.",
    carta: "imagens/pista5.jpeg",
    foto: "imagens/image4.jpeg"
  },
  6: {
    titulo: "🎉 O Destino Final!",
    icone: "🎁",
    texto: "A mesa está posta. A celebração finalmente começou! Feliz aniversário, Gizely!",
    carta: "imagens/pista6.jpeg",
    foto: "imagens/image1.jpeg"
  }
};

// Lê o parâmetro ?pista=X da URL
const params = new URLSearchParams(window.location.search);
const pistaDaUrl = parseInt(params.get('pista'), 10);

// Recupera o progresso salvo no celular
let progressoAtual = parseInt(localStorage.getItem('progressoAniversario'), 10) || 0;

// Verifica se a pista da URL é válida e segue a ordem correta
if (pistaDaUrl >= 1 && pistaDaUrl <= TOTAL_PISTAS) {
  if (pistaDaUrl === progressoAtual + 1) {
    progressoAtual = pistaDaUrl;
    localStorage.setItem('progressoAniversario', progressoAtual);
  } else if (pistaDaUrl > progressoAtual + 1) {
    alert(`Opa! Você encontrou a Pista ${pistaDaUrl}, mas ainda falta encontrar a Pista ${progressoAtual + 1} primeiro! 😉`);
  }
}

function atualizarTela() {
  const statusTexto = document.getElementById('status-progresso');
  const barraFill = document.getElementById('progresso-fill');

  // Atualiza barra e texto de progresso
  const porcentagem = (progressoAtual / TOTAL_PISTAS) * 100;
  barraFill.style.width = `${porcentagem}%`;

  if (progressoAtual === 0) {
    statusTexto.textContent = "Escaneie o QR Code #1 para começar a aventura!";
  } else if (progressoAtual < TOTAL_PISTAS) {
    statusTexto.textContent = `Você está na pista ${progressoAtual} de ${TOTAL_PISTAS}. Continue seguindo os sinais!`;
  } else {
    statusTexto.textContent = "Você completou todas as 6 pistas! Feliz aniversário, Gizely! 🥳";
  }

  // Atualiza os 6 blocos
  for (let i = 1; i <= TOTAL_PISTAS; i++) {
    const bloco = document.getElementById(`bloco-${i}`);
    const iconeEl = bloco.querySelector('.icone');
    const tituloEl = bloco.querySelector('h2');
    const conteudoEl = bloco.querySelector('.conteudo');

    // Limpa classes e galeria anterior
    bloco.classList.remove('bloqueado', 'ativo', 'concluido');
    const galeriaAntiga = bloco.querySelector('.galeria-pista');
    if (galeriaAntiga) galeriaAntiga.remove();

    if (i < progressoAtual) {
      bloco.classList.add('concluido');
      iconeEl.textContent = "✅";
      tituloEl.textContent = `Pista ${i} Concluída`;
      conteudoEl.textContent = "Você já passou por aqui!";
    } else if (i === progressoAtual) {
      bloco.classList.add('ativo');
      iconeEl.textContent = PISTAS[i].icone;
      tituloEl.textContent = PISTAS[i].titulo;
      conteudoEl.textContent = PISTAS[i].texto;

      const galeria = document.createElement('div');
      galeria.className = 'galeria-pista';

      // Adiciona a carta (pistaX.jpeg)
      if (PISTAS[i].carta) {
        const imgCarta = document.createElement('img');
        imgCarta.src = PISTAS[i].carta;
        imgCarta.alt = `Carta da ${PISTAS[i].titulo}`;
        imgCarta.className = 'foto-pista';
        galeria.appendChild(imgCarta);
      }

      // Adiciona a foto da Gizely inteira, sem cortes
      if (PISTAS[i].foto) {
        const imgFoto = document.createElement('img');
        imgFoto.src = PISTAS[i].foto;
        imgFoto.alt = `Foto da ${PISTAS[i].titulo}`;
        imgFoto.className = 'foto-pista';
        galeria.appendChild(imgFoto);
      }

      bloco.appendChild(galeria);
    } else {
      bloco.classList.add('bloqueado');
      iconeEl.textContent = "🔒";
      tituloEl.textContent = i === TOTAL_PISTAS ? "O Destino Final!" : `Pista ${i}`;
      conteudoEl.textContent = `Escaneie o QR Code #${i} no momento certo para revelar!`;
    }
  }
}

// Botão para reiniciar o jogo
document.getElementById('btn-reset').addEventListener('click', () => {
  if (confirm("Tem certeza que deseja reiniciar o progresso da caça ao tesouro?")) {
    localStorage.removeItem('progressoAniversario');
    window.location.href = window.location.pathname;
  }
});

atualizarTela();