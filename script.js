const TOTAL_PISTAS = 6;

// Fotos de reserva (caso alguma imagem principal falhe)
const FOTOS_RESERVA = [
  "imagens/image7.jpeg",
  "imagens/image8.jpeg"
];

// Mapeamento alinhado: pistaX com imageX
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
const pistaDaUrl = parseInt(params.get("pista"), 10);

// Recupera o progresso salvo no navegador
let progressoAtual = parseInt(localStorage.getItem("progressoAniversario"), 10) || 0;

// Valida a ordem das pistas
if (!Number.isNaN(pistaDaUrl) && pistaDaUrl >= 1 && pistaDaUrl <= TOTAL_PISTAS) {
  if (pistaDaUrl === progressoAtual + 1) {
    progressoAtual = pistaDaUrl;
    localStorage.setItem("progressoAniversario", String(progressoAtual));
  } else if (pistaDaUrl > progressoAtual + 1) {
    alert(`Opa! Você encontrou a Pista ${pistaDaUrl}, mas ainda falta encontrar a Pista ${progressoAtual + 1} primeiro! 😉`);
  }
}

// Cria elemento <img> com fallback automático de extensão e fotos de reserva
function criarImagemComReserva(srcPrincipal, altTexto, listaReservas) {
  const img = document.createElement("img");
  img.src = srcPrincipal;
  img.alt = altTexto;
  img.className = "foto-pista";

  let indiceReserva = 0;

  img.onerror = function () {
    // 1. Tenta inverter .jpg <-> .jpeg uma única vez
    if (img.dataset.tentouExtensao !== "sim") {
      img.dataset.tentouExtensao = "sim";
      if (srcPrincipal.endsWith(".jpg")) {
        img.src = srcPrincipal.replace(/\.jpg$/, ".jpeg");
        return;
      }
      if (srcPrincipal.endsWith(".jpeg")) {
        img.src = srcPrincipal.replace(/\.jpeg$/, ".jpg");
        return;
      }
    }

    // 2. Se ainda falhar, usa uma das fotos de reserva
    if (indiceReserva < listaReservas.length) {
      img.src = listaReservas[indiceReserva];
      indiceReserva += 1;
    } else {
      img.onerror = null;
    }
  };

  return img;
}

function atualizarTela() {
  const statusTexto = document.getElementById("status-progresso");
  const barraFill = document.getElementById("progresso-fill");

  if (barraFill) {
    const porcentagem = (progressoAtual / TOTAL_PISTAS) * 100;
    barraFill.style.width = `${porcentagem}%`;
  }

  if (statusTexto) {
    if (progressoAtual === 0) {
      statusTexto.textContent = "Escaneie o QR Code #1 para começar a aventura!";
    } else if (progressoAtual < TOTAL_PISTAS) {
      statusTexto.textContent = `Você está na pista ${progressoAtual} de ${TOTAL_PISTAS}. Continue seguindo os sinais!`;
    } else {
      statusTexto.textContent = "Você completou todas as 6 pistas! Feliz aniversário, Gizely! 🥳";
    }
  }

  for (let i = 1; i <= TOTAL_PISTAS; i += 1) {
    const bloco = document.getElementById(`bloco-${i}`);
    if (!bloco) continue;

    const iconeEl = bloco.querySelector(".icone");
    const tituloEl = bloco.querySelector("h2");
    const conteudoEl = bloco.querySelector(".conteudo");

    bloco.classList.remove("bloqueado", "ativo", "concluido");

    const galeriaAntiga = bloco.querySelector(".galeria-pista");
    if (galeriaAntiga) galeriaAntiga.remove();

    if (i < progressoAtual) {
      bloco.classList.add("concluido");
      if (iconeEl) iconeEl.textContent = "✅";
      if (tituloEl) tituloEl.textContent = `Pista ${i} Concluída`;
      if (conteudoEl) conteudoEl.textContent = "Você já passou por aqui!";
    } else if (i === progressoAtual) {
      bloco.classList.add("ativo");
      if (iconeEl) iconeEl.textContent = PISTAS[i].icone;
      if (tituloEl) tituloEl.textContent = PISTAS[i].titulo;
      if (conteudoEl) conteudoEl.textContent = "";

      const galeria = document.createElement("div");
      galeria.className = "galeria-pista";

      if (PISTAS[i].carta) {
        galeria.appendChild(
          criarImagemComReserva(PISTAS[i].carta, `Carta da ${PISTAS[i].titulo}`, [])
        );
      }

      if (PISTAS[i].foto) {
        galeria.appendChild(
          criarImagemComReserva(PISTAS[i].foto, `Foto da ${PISTAS[i].titulo}`, FOTOS_RESERVA)
        );
      }

      bloco.appendChild(galeria);
    } else {
      bloco.classList.add("bloqueado");
      if (iconeEl) iconeEl.textContent = "🔒";
      if (tituloEl) {
        tituloEl.textContent = i === TOTAL_PISTAS ? "O Destino Final!" : `Pista ${i}`;
      }
      if (conteudoEl) {
        conteudoEl.textContent =
          i === 1
            ? "Escaneie QRcode com a Deyviane para iniciar o jogo!"
            : `Escaneie o QR Code #${i} no momento certo para revelar!`;
      }
    }
  }
}

const btnReset = document.getElementById("btn-reset");
if (btnReset) {
  btnReset.addEventListener("click", () => {
    if (confirm("Tem certeza que deseja reiniciar o progresso da caça ao tesouro?")) {
      localStorage.removeItem("progressoAniversario");
      window.location.href = window.location.pathname;
    }
  });
}

atualizarTela();