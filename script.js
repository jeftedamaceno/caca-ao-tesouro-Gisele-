// Edite os textos e confira se os nomes das imagens batem com a pasta 'imagens/'
const PISTAS = {
  1: {
    titulo: "Pista 1: O Começo",
    icone: "🌸",
    texto: "Um lugar cheio de charme e boas lembranças em Icaraizinho!",
    imagem: "imagens/image2.jpeg"
  },
  2: {
    titulo: "Pista 2: Doce Sorriso",
    icone: "🌳",
    texto: "Procure onde a sombra é boa e o dia fica mais leve.",
    imagem: "imagens/image3.jpeg"
  },
  3: {
    titulo: "Pista 3: Entre as Árvores",
    icone: "🍃",
    texto: "A próxima dica está bem perto da natureza.",
    imagem: "imagens/image6.jpg"
  },
  4: {
    titulo: "Pista 4: Boas Águas",
    icone: "🌊",
    texto: "Um momento refrescante! Vá até o lugar que lembra esse passeio.",
    imagem: "imagens/image7.jpeg"
  },
  5: {
    titulo: "Pista 5: Raízes",
    icone: "✨",
    texto: "Quase lá! Continue seguindo o caminho das pistas.",
    imagem: "imagens/image5.jpeg"
  },
  6: {
    titulo: "Pista 6: Noite Especial",
    icone: "🌙",
    texto: "Um lugar tranquilo para sentar e aproveitar a noite.",
    imagem: "imagens/image4.jpeg"
  },
  7: {
    titulo: "Pista 7: Quase no Tesouro!",
    icone: "⭐",
    texto: "A última parada antes da grande surpresa!",
    imagem: "imagens/image1.jpeg"
  },
  8: {
    titulo: "🎉 Parabéns! Você Achou!",
    icone: "🎁",
    texto: "Você completou toda a caça ao tesouro! Feliz aniversário, Gisele!",
    imagem: "imagens/image8.jpeg"
  }
};

// Lê o parâmetro ?pista=X da URL
const params = new URLSearchParams(window.location.search);
const pistaDaUrl = parseInt(params.get('pista'), 10);

// Recupera o progresso salvo no celular (qual a última pista já desbloqueada)
let progressoAtual = parseInt(localStorage.getItem('progressoAniversario'), 10) || 0;

// Verifica se a pista da URL é válida e segue a ordem correta
if (pistaDaUrl >= 1 && pistaDaUrl <= 8) {
  if (pistaDaUrl === progressoAtual + 1) {
    // Seguiu a ordem certa: avança!
    progressoAtual = pistaDaUrl;
    localStorage.setItem('progressoAniversario', progressoAtual);
  } else if (pistaDaUrl > progressoAtual + 1) {
    // Pulou uma pista: avisa para voltar e seguir a ordem
    alert(`Opa! Você encontrou a Pista ${pistaDaUrl}, mas ainda falta encontrar a Pista ${progressoAtual + 1} primeiro! 😉`);
  }
}

function atualizarTela() {
  const statusTexto = document.getElementById('status-progresso');
  const barraFill = document.getElementById('progresso-fill');

  // Atualiza barra e texto de progresso
  const porcentagem = (progressoAtual / 8) * 100;
  barraFill.style.width = `${porcentagem}%`;

  if (progressoAtual === 0) {
    statusTexto.textContent = "Escaneie o QR Code #1 para começar a aventura!";
  } else if (progressoAtual < 8) {
    statusTexto.textContent = `Você está na pista ${progressoAtual} de 8. Continue procurando!`;
  } else {
    statusTexto.textContent = "Você completou todas as 8 pistas! Feliz aniversário, Gisele! 🥳";
  }

  // Atualiza cada um dos 8 blocos
  for (let i = 1; i <= 8; i++) {
    const bloco = document.getElementById(`bloco-${i}`);
    const iconeEl = bloco.querySelector('.icone');
    const tituloEl = bloco.querySelector('h2');
    const conteudoEl = bloco.querySelector('.conteudo');

    // Remove classes e foto antiga se já existir no card
    bloco.classList.remove('bloqueado', 'ativo', 'concluido');
    const fotoAntiga = bloco.querySelector('.foto-pista');
    if (fotoAntiga) fotoAntiga.remove();

    if (i < progressoAtual) {
      // Pistas anteriores: marcadas como concluídas (dica ocultada)
      bloco.classList.add('concluido');
      iconeEl.textContent = "✅";
      tituloEl.textContent = `Pista ${i} Concluída`;
      conteudoEl.textContent = "Você já passou por aqui!";
    } else if (i === progressoAtual) {
      // Pista atual: revelada em destaque com a foto
      bloco.classList.add('ativo');
      iconeEl.textContent = PISTAS[i].icone;
      tituloEl.textContent = PISTAS[i].titulo;
      conteudoEl.textContent = PISTAS[i].texto;

      if (PISTAS[i].imagem) {
        const img = document.createElement('img');
        img.src = PISTAS[i].imagem;
        img.alt = PISTAS[i].titulo;
        img.className = 'foto-pista';
        bloco.appendChild(img);
      }
    } else {
      // Pistas futuras: bloqueadas
      bloco.classList.add('bloqueado');
      iconeEl.textContent = "🔒";
      tituloEl.textContent = i === 8 ? "O Grande Tesouro!" : `Pista ${i}`;
      conteudoEl.textContent = `Escaneie o QR Code #${i} no momento certo para revelar!`;
    }
  }
}

// Botão para reiniciar o jogo (ótimo para você testar antes da festa)
document.getElementById('btn-reset').addEventListener('click', () => {
  if (confirm("Tem certeza que deseja reiniciar o progresso da caça ao tesouro?")) {
    localStorage.removeItem('progressoAniversario');
    window.location.href = window.location.pathname; // Limpa a URL e recarrega
  }
});

// Executa ao carregar a página
atualizarTela();