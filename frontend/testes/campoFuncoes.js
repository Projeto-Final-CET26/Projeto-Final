// Mapeamento de posições para coordenadas do campo (formação 4-3-3)
// Com suporte para múltiplos jogadores na mesma posição
const posicaoMapeamento = {
  'GR': [{ x: 8, y: 50 }],
  'LD': [{ x: 18, y: 22 }],
  'DC': [{ x: 22, y: 35 }, { x: 22, y: 65 }],
  'LE': [{ x: 18, y: 78 }],
  'MDF': [{ x: 42, y: 50 }],
  'MC': [{ x: 50, y: 35 }, { x: 50, y: 65 }],
  'ED': [{ x: 72, y: 25 }],
  'MO': [{ x: 65, y: 50 }],
  'EE': [{ x: 72, y: 75 }],
  'PL': [{ x: 85, y: 50 }]
};

// Contadores para controlar quantos jogadores de cada posição foram renderizados
const posicaoContadores = {};

// Armazenar dados dos jogadores por seu número de camisola
const jogadoresPorNumero = {};
let coordenadasMetrica = null;
let marcadorPosicao = null;
let posicaoInicialMarcador = null;
let marcadorTemporario = false;
let arrastoPosicao = null;

function limparPosicaoMetrica() {
  if (marcadorPosicao) {
    marcadorPosicao.removeClass('is-positioning');
    if (marcadorTemporario) {
      marcadorPosicao.remove();
    } else if (posicaoInicialMarcador) {
      marcadorPosicao.css(posicaoInicialMarcador);
    }
  }
  coordenadasMetrica = null;
  marcadorPosicao = null;
  posicaoInicialMarcador = null;
  marcadorTemporario = false;
  arrastoPosicao = null;
  $('#selecaoPosicaoMetrica').prop('hidden', true);
  $('#posicaoMetricaTexto').text('Local não selecionado (opcional).');
}

function iniciarPosicaoMetrica() {
  limparPosicaoMetrica();
  if (!submetricaSelecionada) return;

  $('#selecaoPosicaoMetrica').prop('hidden', false);
  const jogador = $('.player-option.is-selected');
  if (!jogador.length) {
    $('#posicaoMetricaTexto').text('Selecione um jogador para indicar o local.');
    return;
  }

  const numero = jogador.find('.player-number').text();
  const jogadorId = jogador.data('jogadorId');
  marcadorPosicao = $('.player-badge').filter(function() {
    return $(this).data('jogadorId') === jogadorId;
  }).first();

  if (!marcadorPosicao.length) {
    const nome = jogador.find('.player-name').text();
    renderizarJogadorNoCampo({
      numero_camisola: numero,
      id: jogadorId,
      primeiro_nome: nome,
      apelido: '',
      posicao_sigla: jogador.find('.player-position').text(),
      posicao_id: jogador.data('posicaoId')
    }, { x: 50, y: 50 });
    marcadorPosicao = $('#campoJogadores .player-badge').last();
    marcadorPosicao.addClass('is-selected').attr('aria-pressed', 'true');
    marcadorTemporario = true;
  }

  posicaoInicialMarcador = {
    left: marcadorPosicao[0].style.left,
    top: marcadorPosicao[0].style.top
  };
  marcadorPosicao.addClass('is-positioning');
}

function definirPosicaoMetrica(x, y) {
  const limitar = valor => Math.round(Math.max(0, Math.min(100, valor)) * 100) / 100;
  coordenadasMetrica = { posicao_X: limitar(x), posicao_Y: limitar(y) };
  marcadorPosicao.css({
    left: coordenadasMetrica.posicao_X + '%',
    top: coordenadasMetrica.posicao_Y + '%'
  });
  $('#posicaoMetricaTexto').text(
    `Local: X ${coordenadasMetrica.posicao_X}% · Y ${coordenadasMetrica.posicao_Y}%`
  );
}

$(document).on('pointerdown', '.player-badge.is-positioning', function(event) {
  if (event.button !== 0) return;
  const pointer = event.originalEvent;
  arrastoPosicao = { id: pointer.pointerId, x: pointer.clientX, y: pointer.clientY, movido: false };
  this.setPointerCapture(pointer.pointerId);
});

$(document).on('pointermove', '.player-badge.is-positioning', function(event) {
  const pointer = event.originalEvent;
  if (!arrastoPosicao || pointer.pointerId !== arrastoPosicao.id) return;
  if (!arrastoPosicao.movido && Math.hypot(pointer.clientX - arrastoPosicao.x, pointer.clientY - arrastoPosicao.y) < 3) return;
  arrastoPosicao.movido = true;
  const campo = $('#campoJogadores')[0].getBoundingClientRect();
  definirPosicaoMetrica((pointer.clientX - campo.left) / campo.width * 100,
    (pointer.clientY - campo.top) / campo.height * 100);
});

$(document).on('pointerup pointercancel', '.player-badge.is-positioning', function() {
  arrastoPosicao = null;
});

$(document).on('keydown', '.player-badge.is-positioning', function(event) {
  const movimentos = {
    ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1]
  };
  const movimento = movimentos[event.key];
  if (!movimento) return;
  event.preventDefault();
  const x = coordenadasMetrica ? coordenadasMetrica.posicao_X : parseFloat(this.style.left);
  const y = coordenadasMetrica ? coordenadasMetrica.posicao_Y : parseFloat(this.style.top);
  definirPosicaoMetrica(x + movimento[0], y + movimento[1]);
});

// Carrega os jogadores e renderiza no campo
function carregarEExibirJogadoresNoCampo() {
  const container = $('#campoJogadores');
  container.empty();

  $.ajax({
    url: url + '/jogo_jogadores/' + jogo_id + '/titulares',
    method: 'GET',
    success: function(jogadores) {
      if (!Array.isArray(jogadores) || jogadores.length === 0) {
        container.append(
          $('<p>', { class: 'pitch-players-message' })
            .text('A carregar jogadores...')
        );
        return;
      }

      // Armazenar dados dos jogadores
      jogadores.forEach(function(jogador) {
        jogadoresPorNumero[jogador.numero_camisola] = {
          nome: jogador.primeiro_nome + ' ' + jogador.apelido,
          posicao_sigla: jogador.posicao_sigla,
          posicao_id: jogador.posicao_id,
          numero: jogador.numero_camisola
        };
      });

      // Renderizar cada jogador no campo
      jogadores.forEach(function(jogador, index) {
        // Inicializar contador para esta posição se não existir
        if (!posicaoContadores[jogador.posicao_sigla]) {
          posicaoContadores[jogador.posicao_sigla] = 0;
        }

        const indiceNaPosicao = posicaoContadores[jogador.posicao_sigla];
        posicaoContadores[jogador.posicao_sigla]++;

        const coords = obterCoordenadas(jogador.posicao_sigla, indiceNaPosicao);
        renderizarJogadorNoCampo(jogador, coords);
      });
    },
    error: function(erro) {
      console.error('Erro ao carregar jogadores:', erro);
      container.append(
        $('<p>', { class: 'pitch-players-message' })
          .text('Erro ao carregar jogadores do campo.')
      );
    }
  });
}

// Obter coordenadas para o jogador baseado na sua posição
function obterCoordenadas(posicaoSigla, jogadorIndex) {
  const posicoes = posicaoMapeamento[posicaoSigla];
  
  if (!posicoes) {
    return { x: 50, y: 50 };
  }

  // Usar o índice dentro da posição, ou o primeiro se não houver mais
  const index = Math.min(jogadorIndex, posicoes.length - 1);
  return posicoes[index];
}

// Renderizar um jogador no campo
function renderizarJogadorNoCampo(jogador, coords) {
  const container = $('#campoJogadores');
  const percentX = coords.x;
  const percentY = coords.y;

  const badge = $('<button>', {
    type: 'button',
    class: 'player-badge',
    'aria-pressed': 'false',
    'data-numero-camisola': jogador.numero_camisola,
    'data-jogador-id': jogador.id,
    'data-posicao-id': jogador.posicao_id,
    title: jogador.primeiro_nome + ' ' + jogador.apelido
  });

  badge.css({
    left: percentX + '%',
    top: percentY + '%'
  });

  badge.append(
    $('<div>', { class: 'player-circle' })
      .text(jogador.numero_camisola)
  );

  badge.append(
    $('<div>', { class: 'player-info' })
      .append(
        $('<div>', { class: 'player-name' })
          .text(jogador.primeiro_nome.substring(0, 8))
      )
      .append(
        $('<div>', { class: 'player-position' })
          .text(jogador.posicao_sigla)
      )
  );

  container.append(badge);
}

// Atualizar o jogador selecionado no campo (destacar)
function atualizarJogadorNoCampo(jogadorId) {
  $('.player-badge').removeClass('is-selected').attr('aria-pressed', 'false');

  $('.player-badge').filter(function() {
    return $(this).data('jogadorId') === jogadorId;
  }).addClass('is-selected').attr('aria-pressed', 'true');
}

// Event listener para cliques nos jogadores do campo
$(document).on('click', '.player-badge', function() {
  const badge = $(this);
  if (badge.hasClass('is-positioning')) return;
  const numeroJogador = badge.attr('data-numero-camisola');
  const jogadorId = badge.data('jogadorId');
  const jaSelecionado = badge.attr('aria-pressed') === 'true';

  // Desseleccionar todos os jogadores
  $('.player-badge').removeClass('is-selected').attr('aria-pressed', 'false');
  $('.player-option').removeClass('is-selected').attr('aria-pressed', 'false');

  if (jaSelecionado) {
    limparPosicaoMetrica();
    metricaSelecionada = null;
    submetricaSelecionada = null;
    $('#registoMetricaSection').prop('hidden', true);
    posicaoSelecionadaId = null;
    pedidoMetricasPosicaoAtual++;
    $('#porPosicaoMetricas').prop('disabled', true).attr('aria-pressed', 'false');
    $('#metricasPosicao').prop('hidden', true).empty();
    $('.metric-chip').attr('aria-pressed', 'false');
    $('.submetric-list').remove();
    pedidoSubmetricasAtual++;
    $('#jogadorSelecionado').text('Nenhum jogador selecionado');
    return;
  }

  // Seleccionar o jogador
  badge.addClass('is-selected').attr('aria-pressed', 'true');

  // Encontrar e seleccionar o jogador correspondente na barra lateral
  const jogadorDados = jogadoresPorNumero[numeroJogador];
  if (jogadorDados) {
    const playerOption = $('.player-option').filter(function() {
      return $(this).data('jogadorId') === jogadorId;
    });

    if (playerOption.length > 0) {
      playerOption.click(); // Simular clique no jogador da sidebar
    }
  }
});

// Inicializar - carregar jogadores quando o documento está pronto
$(document).ready(function() {
  carregarEExibirJogadoresNoCampo();
});
