// Edite aqui as 8 dicas da caça ao tesouro
const PISTAS = {
  1: {
    titulo: "Pista 1: O Começo",
    icone: "☕",
    texto: "É onde o dia sempre começa com um cheirinho bom. Procure perto de onde fazemos o café!"
  },
  2: {
    titulo: "Pista 2: Memórias",
    icone: "📸",
    texto: "Um lugar que guarda rostos felizes e momentos antigos. Olhe atrás do porta-retrato da sala."
  },
  3: {
    titulo: "Pista 3: Frescor",
    icone: "❄️",
    texto: "Eu guardo as coisas mais gostosas e geladas da festa. Abra a porta com cuidado!"
  },
  4: {
    titulo: "Pista 4: Descanso",
    icone: "🛋️",
    texto: "Perfeito para assistir a um filme e relaxar. Procure debaixo da almofada mais macia."
  },
  5: {
    titulo: "Pista 5: Reflexo",
    icone: "🪞",
    texto: "Sempre mostra a aniversariante mais linda! O próximo código está colado por perto."
  },
  6: {
    titulo: "Pista 6: Ar Livre",
    icone: "🌿",
    texto: "Onde o vento bate e as plantas crescem. Vá até o vaso maior da varanda ou quintal."
  },
  7: {
    titulo: "Pista 7: Quase Lá!",
    icone: "📚",
    texto: "Um lugar cheio de histórias. Procure na estante ao lado dos seus livros favoritos."
  },
  8: {
    titulo: "🎉 Parabéns! Você Achou!",
    icone: "🎁",
    texto: "Você completou toda a caça ao tesouro! Olhe dentro da caixa embrulhada no lugar onde todos estão esperando para cantar parabéns!"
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
    statusTexto.textContent = "Você completou todas as 8 pistas! Feliz aniversário! 🥳";
  }

  // Atualiza cada um dos 8 blocos
  for (let i = 1; i <= 8; i++) {
    const bloco = document.getElementById(`bloco-${i}`);
    const iconeEl = bloco.querySelector('.icone');
    const tituloEl = bloco.querySelector('h2');
    const conteudoEl = bloco.querySelector('.conteudo');

    bloco.classList.remove('bloqueado', 'ativo', 'concluido');

    if (i < progressoAtual) {
      // Pistas anteriores: marcadas como concluídas (dica ocultada)
      bloco.classList.add('concluido');
      iconeEl.textContent = "✅";
      tituloEl.textContent = `Pista ${i} Concluída`;
      conteudoEl.textContent = "Você já passou por aqui!";
    } else if (i === progressoAtual) {
      // Pista atual: revelada em destaque
      bloco.classList.add('ativo');
      iconeEl.textContent = PISTAS[i].icone;
      tituloEl.textContent = PISTAS[i].titulo;
      conteudoEl.textContent = PISTAS[i].texto;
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