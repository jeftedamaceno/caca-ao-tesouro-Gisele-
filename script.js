const TOTAL_PISTAS = 6;

// Fotos de reserva (que não foram usadas nas 6 pistas principais)
const FOTOS_RESERVA = [
  "imagens/image5.jpeg",
  "imagens/image8.jpeg"
];

const PISTAS = {
  1: {
    titulo: "A Primeira Pista",
    icone: "📜",
    carta: "imagens/pista1.jpeg",
    foto: "imagens/image1.jpeg"
  },
  2: {
    titulo: "A Segunda Pista",
    icone: "🌸",
    carta: "imagens/pista2.jpeg",
    foto: "imagens/image2.jpeg"
  },
  3: {
    titulo: "A Terceira Pista",
    icone: "❄️",
    carta: "imagens/pista3.jpeg",
    foto: "imagens/image3.jpeg"
  },
  4: {
    titulo: "A Quarta Pista",
    icone: "🌊",
    carta: "imagens/pista4.jpeg",
    foto: "imagens/image4.jpeg"
  },
  5: {
    titulo: "A Quinta Pista",
    icone: "🗝️",
    carta: "imagens/pista5.jpeg",
    foto: "imagens/image5.jpeg"
  },
  6: {
    titulo: "🎉 O Destino Final!",
    icone: "🎁",
    carta: "imagens/pista6.jpeg",
    foto: "imagens/image6.jpg"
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

// Função que cria a imagem com troca automática para reserva se der erro
function criarImagemComReserva(srcPrincipal, altTexto, listaReservas) {
  const img = document.createElement('img');
  img.src = srcPrincipal;
  img.alt = altTexto;
  img.className = 'foto-pista';

  let indiceReserva = 0;

  img.onerror = () => {
    // Tenta a extensão alternativa (.jpeg <-> .jpg) antes de usar a reserva
    if (img.dataset.tentouExtensao !== 'sim') {
      img.dataset.tentouExtensao = 'sim';
      if (srcPrincipal.endsWith('.jpg')) {
        img.src = srcPrincipal.replace(/\.jpg$/, '.jpeg');
        return;
      } else if (srcPrincipal.endsWith('.jpeg')) {
        img.src = srcPrincipal.replace(/\.jpeg$/, '.jpg');
        return;
      }
    }

    // Se ainda falhar, troca automaticamente para uma foto de reserva não usada
    if (indiceReserva < listaReservas.length) {
      img.src = listaReservas[indiceReserva];
      indiceReserva++;
    } else {
      // Para não entrar em loop se todas falharem
      img.onerror = null;
    }
  };

  return img;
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
      conteudoEl.textContent = "";

      const galeria = document.createElement('div');
      galeria.className = 'galeria-pista';

      // Adiciona a carta (pistaX.jpeg)
      if (PISTAS[i].carta) {
        const imgCarta = criarImagemComReserva(
          PISTAS[i].carta,
          `Carta da ${PISTAS[i].titulo}`,
          []
        );
        galeria.appendChild(imgCarta);
      }

      // Adiciona a foto da Gizely (com troca automática se falhar)
      if (PISTAS[i].foto) {
        const imgFoto = criarImagemComReserva(
          PISTAS[i].foto,
          `Foto da ${PISTAS[i].titulo}`,
          FOTOS_RESERVA
        );
        galeria.appendChild(imgFoto);
      }

      bloco.appendChild(galeria);
    }else {
  bloco.classList.add('bloqueado');
  iconeEl.textContent = "🔒";
  tituloEl.textContent = i === TOTAL_PISTAS ? "O Destino Final!" : `Pista ${i}`;
  conteudoEl.textContent = i === 1
    ? "Escaneie QRcode com a Deyviane para iniciar o jogo!"
    : `Escaneie o QR Code #${i} no momento certo para revelar!`;
}
// Botão para reiniciar o jogo
document.getElementById('btn-reset').addEventListener('click', () => {
  if (confirm("Tem certeza que deseja reiniciar o progresso da caça ao tesouro?")) {
    localStorage.removeItem('progressoAniversario');
    window.location.href = window.location.pathname;
  }
});

atualizarTela();