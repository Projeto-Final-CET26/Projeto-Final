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
function atualizarJogadorNoCampo(numeroJogador) {
  $('.player-badge').removeClass('is-selected').attr('aria-pressed', 'false');

  $('[data-numero-camisola="' + numeroJogador + '"]').addClass('is-selected').attr('aria-pressed', 'true');
}

// Event listener para cliques nos jogadores do campo
$(document).on('click', '.player-badge', function() {
  limparPosicaoMetrica();
  $('#seccaoPosicaoMetrica').prop('hidden', true);
  const badge = $(this);
  const numeroJogador = badge.attr('data-numero-camisola');
  const jaSelecionado = badge.attr('aria-pressed') === 'true';

  // Desseleccionar todos os jogadores
  $('.player-badge').removeClass('is-selected').attr('aria-pressed', 'false');
  $('.player-option').removeClass('is-selected').attr('aria-pressed', 'false');

  if (jaSelecionado) {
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
      return $(this).find('.player-number').text() == numeroJogador;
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
