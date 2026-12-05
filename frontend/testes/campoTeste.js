let url = 'http://127.0.0.1:8000'
const jogo_id = 4
const desporto_id = 2
const DESPORTO_POR_ID = {
  1: 'basquetebol',
  2: 'futebol',
  3: 'voleibol',
  4: 'andebol'
}
const DESPORTOS = {
  futebol:     { periodos: 2, duracao: 2700, nomes: ['1ª parte', '2ª parte'] },
  andebol:     { periodos: 2, duracao: 1800, nomes: ['1ª parte', '2ª parte'] },
  basquetebol: { periodos: 4, duracao: 600,  nomes: ['1º quarto', '2º quarto', '3º quarto', '4º quarto'] },
  voleibol:    { periodos: 5, duracao: null, nomes: ['1º set', '2º set', '3º set', '4º set', '5º set'] } // sem relógio
};

let inicioTimestamp = null;
let tempoAcumuladoMs = 0;
let cronometroId = null;

function mostrarErroCronometro(mensagem, erro) {
  console.error(mensagem, erro);
  $('#erroCronometro').text(mensagem).prop('hidden', false);
}

function guardarCronometro() {
  const estado = {
    periodo,
    tempoAcumuladoMs,
    inicioTimestamp,
    emExecucao: cronometroId !== null
  };
  try {
    localStorage.setItem(`cronometro:${jogo_id}:${desporto}`, JSON.stringify(estado));
    $('#erroCronometro').prop('hidden', true);
  } catch (erro) {
    mostrarErroCronometro('Não foi possível guardar o cronómetro neste navegador.', erro);
  }
}

function restaurarCronometro() {
  let guardado;
  try {
    guardado = localStorage.getItem(`cronometro:${jogo_id}:${desporto}`);
  } catch (erro) {
    mostrarErroCronometro('Não foi possível ler o cronómetro guardado neste navegador.', erro);
    return false;
  }
  if (guardado === null) return false;

  let estado;
  try {
    estado = JSON.parse(guardado);
  } catch (erro) {
    mostrarErroCronometro('O cronómetro guardado é inválido; foi iniciado um novo.', erro);
    return false;
  }
  if (!estado || !Number.isInteger(estado.periodo)
      || estado.periodo < 1 || estado.periodo > DESPORTOS[desporto].periodos
      || !Number.isFinite(estado.tempoAcumuladoMs) || estado.tempoAcumuladoMs < 0
      || typeof estado.emExecucao !== 'boolean'
      || (estado.emExecucao && (!Number.isFinite(estado.inicioTimestamp)
          || estado.inicioTimestamp < 0 || estado.inicioTimestamp > Date.now()))
      || (!estado.emExecucao && estado.inicioTimestamp !== null)) {
    mostrarErroCronometro('O cronómetro guardado é inválido; foi iniciado um novo.', estado);
    return false;
  }

  periodo = estado.periodo;
  tempoAcumuladoMs = estado.tempoAcumuladoMs;
  inicioTimestamp = estado.inicioTimestamp;
  if (estado.emExecucao) {
    cronometroId = setInterval(atualizarCronometro, 100);
  }
  atualizarTextoPeriodo();
  atualizarCronometro();
  return true;
}

// Variáveis para registo de métrica
let metricaSelecionada = null;
let submetricaSelecionada = null;

function formatarMmSs(totalSegundos) {
  const segInteiros = Math.floor(totalSegundos);
  const minutos = Math.floor(segInteiros / 60);
  const segundos = segInteiros % 60;

  const mm = String(minutos).padStart(2, '0');
  const ss = String(segundos).padStart(2, '0');

  return `${mm}:${ss}`;
}

function converterMmSsParaSegundos(tempo) {
  const correspondencia = /^(\d+):([0-5]\d)$/.exec(String(tempo).trim())
  if (!correspondencia) return null
  const totalSegundos = Number(correspondencia[1]) * 60 + Number(correspondencia[2])
  return Number.isSafeInteger(totalSegundos) ? totalSegundos : null
}

function inicializarSliderTempo() {
  const duracao = DESPORTOS[desporto].duracao;
  const tempoMaximo = DESPORTOS[desporto].periodos * duracao;
  $('#sliderTempo').attr('max', tempoMaximo);
  $('#sliderTempo').val(0);
}

function obterSegundosDecorridos() {
  const atualMs = cronometroId ? (Date.now() - inicioTimestamp) : 0;
  return (tempoAcumuladoMs + atualMs) / 1000;
}


function atualizarCronometro() {
  const totalSegundos = obterSegundosDecorridos();
  $('#tempo').text(formatarMmSs(totalSegundos));
  
  // Atualizar slider
  const duracao = DESPORTOS[desporto].duracao;
  const duraTotalSegundos = Math.max(0, periodo - 1) * duracao + totalSegundos;
  const duracaoTotal = DESPORTOS[desporto].periodos * duracao;
  $('#sliderTempo').val(duraTotalSegundos);
  $('#sliderTempo').css('--value', (duracaoTotal > 0 ? duraTotalSegundos / duracaoTotal * 100 : 0) + '%');
}

function iniciarCronometro() {
  if (cronometroId !== null) return; // já está a correr

  inicioTimestamp = Date.now();
  atualizarCronometro();
  cronometroId = setInterval(atualizarCronometro, 100); // verifica a cada 100ms, mas mostra só mm:ss inteiro
  guardarCronometro();
}

function pausarCronometro() {
  if (cronometroId === null) return;

  tempoAcumuladoMs += Date.now() - inicioTimestamp;
  clearInterval(cronometroId);
  cronometroId = null;
  inicioTimestamp = null;
  atualizarCronometro();
  guardarCronometro();
}

let periodo = 0;
let desporto = DESPORTO_POR_ID[desporto_id] || 'futebol'

function limparTempoCronometro() {
  pausarCronometro();
  tempoAcumuladoMs = 0;
  inicioTimestamp = null;
  atualizarCronometro();
}

function reiniciarCronometro() {
  periodo = 1;
  limparTempoCronometro();
  atualizarTextoPeriodo();
  $('#btnPeriodo').text('Atualizar Período');
  guardarCronometro();
}

function atualizarTextoPeriodo() {
  const infoDesporto = DESPORTOS[desporto];
  const nomePeriodo = infoDesporto.nomes[periodo - 1] || periodo;
  $('#periodo').text(nomePeriodo);
  $('#btnPeriodo').text(periodo === infoDesporto.periodos ? 'Terminar Análise' : 'Atualizar Período');
}

function atualizarPeriodo() {
  const infoDesporto = DESPORTOS[desporto];

  // Se ainda não estamos no último período, avança para o próximo
  if (periodo < infoDesporto.periodos) {
    periodo++;

    atualizarTextoPeriodo();

    // Reinicia o relógio quando muda de período (a partir do 2º)
    if (periodo > 1) {
      limparTempoCronometro();
    }

    // Se acabámos de entrar no último período, muda logo o botão para "Terminar Análise"
    if (periodo === infoDesporto.periodos) {
      $('#btnPeriodo').text('Terminar Análise');
    }
    guardarCronometro();
  } else {
    // O utilizador clicou em "Terminar Análise" no último período
    pausarCronometro();
    console.log('Análise terminada!');
  }
}

function voltarPeriodo(){
    if(periodo > 1){
        periodo -= 1
        atualizarTextoPeriodo()
        atualizarCronometro()
        guardarCronometro()
    }
}

const listasCarregadas = { titulares: false, suplentes: false }
let posicaoSelecionadaId = null
let pedidoMetricasPosicaoAtual = 0


//ALIMENTA A SIDEBAR DA DIREITA, DEPENDENDO SE SÃO TITULARES OU SUPLENTES
function mostrarListaJogadores(tipo) {
  const titulares = tipo === 'titulares'
  const grupo = titulares ? 'Titulares' : 'Suplentes'
  const lista = $('#lista' + grupo)

  $('.player-tab').removeClass('is-active').attr('aria-pressed', 'false')
  $('#tab' + grupo).addClass('is-active').attr('aria-pressed', 'true')

  $('#mensagemSelecaoLista').prop('hidden', true)
  $('#painelTitulares').prop('hidden', !titulares)
  $('#painelSuplentes').prop('hidden', titulares)

  if (listasCarregadas[tipo]) return

  listasCarregadas[tipo] = true
  lista.empty().append(
    $('<li>', { class: 'player-list-message' }).text('A carregar jogadores...')
  )

  $.ajax({
    url: url + '/jogo_jogadores/' + jogo_id + '/' + tipo,
    method: 'GET',
    success: function(dados) {
      lista.empty()

      if (!Array.isArray(dados)) {
        listasCarregadas[tipo] = false
        console.error('A resposta dos ' + grupo.toLowerCase() + ' não é uma lista:', dados)
        lista.append(
          $('<li>', { class: 'player-list-message error' })
            .text('Não foi possível carregar os ' + grupo.toLowerCase() + '.')
        )
        return
      }

      $('#contagem' + grupo).text(dados.length)
      if (dados.length === 0) {
        lista.append(
          $('<li>', { class: 'player-list-message' })
            .text('Sem jogadores ' + grupo.toLowerCase() + '.')
        )
        return
      }

      dados.forEach(function(jogador) {
        const botao = $('<button>', {
          type: 'button',
          class: 'player-option',
          'aria-pressed': 'false'
        })
        botao.append($('<span>', { class: 'player-number' }).text(jogador.numero_camisola ?? '—'))
        botao.append($('<span>', { class: 'player-name' }).text(jogador.primeiro_nome + ' ' + jogador.apelido))
        botao.append($('<span>', { class: 'player-position' }).text(jogador.posicao_sigla))
        botao.data('jogadorId', jogador.id)
        botao.data("posicaoId", jogador.posicao_id);
        lista.append($('<li>').append(botao))
      })
    },
    error: function(erro) {
      listasCarregadas[tipo] = false
      console.error('Erro ao carregar ' + grupo.toLowerCase() + ':', erro)
      lista.empty().append(
        $('<li>', { class: 'player-list-message error' })
          .text('Não foi possível carregar os ' + grupo.toLowerCase() + '.')
      )
    }
  })
}

//CARREGA O CARD "AÇÕES GERAIS".
//FAZ UM GET DAS METRICAS EM QUE POSICAO_ID == NULL
function getMetricasGerais(){
  const acoes = $('#acoesRapidas')
  acoes.empty().append(
    $('<p>', { class: 'quick-actions-message', role: 'status' })
      .text('A carregar métricas...')
  )

  $.ajax({
    url: url + '/metricas/desporto/' + desporto_id,
    method: 'GET',
    success: function(metricas) {
      acoes.empty()

      if (!Array.isArray(metricas)) {
        console.error('A resposta das métricas gerais não é uma lista:', metricas)
        acoes.append(
          $('<p>', { class: 'quick-actions-message error', role: 'status' })
            .text('Não foi possível carregar as ações rápidas.')
        )
        return
      }

      if (metricas.length === 0) {
        acoes.append(
          $('<p>', { class: 'quick-actions-message', role: 'status' })
            .text('Não existem ações rápidas disponíveis.')
        )
        return
      }

      metricas.forEach(function(metrica) {
        if (metrica.id === undefined || typeof metrica.descricao !== 'string') {
          console.error('Métrica geral inválida:', metrica)
          return
        }

        acoes.append(
          $('<button>', {
            type: 'button',
            class: 'quick-action-chip',
            'aria-pressed': 'false',
            'aria-label': metrica.descricao
          })
            .attr('data-metrica-id', metrica.id)
            .attr('data-tem-sucesso', Number(metrica.tem_sucesso) === 1 ? '1' : '0')
            .text(metrica.descricao)
        )
      })

      if (acoes.children('.quick-action-chip').length === 0) {
        acoes.append(
          $('<p>', { class: 'quick-actions-message error', role: 'status' })
            .text('Não foi possível carregar as ações rápidas.')
        )
      }
    },
    error: function(erro) {
      console.error('Erro ao carregar métricas gerais:', erro)
      acoes.empty().append(
        $('<p>', { class: 'quick-actions-message' + (erro.status === 404 ? '' : ' error'), role: 'status' })
          .text(erro.status === 404
            ? 'Não existem ações rápidas disponíveis.'
            : 'Não foi possível carregar as ações rápidas.')
      )
    }
  })
}

let categoriasMetricasCarregadas = false
let pedidoSubmetricasAtual = 0
let pedidoEdicaoAtual = 0
let pedidoMetricasEdicaoAtual = 0
let pedidoSubmetricasEdicaoAtual = 0

//ALIMENTA DINÂMICAMENTE AS CATEGORIAS DAS MÉTRICAS TENDO EM CONTA O DESPORTO A SER ANALISADO
function getCategoriasMetricas(){
  const lista = $('#listaCategoriasMetricas')
  lista.empty().append(
    $('<p>', { class: 'metric-list-message', role: 'status' })
      .text('A carregar categorias...')
  )

  $.ajax({
    url: url + '/categoria/desporto/' + desporto_id,
    method: 'GET',
    success: function(categorias) {
      lista.empty()

      if (!Array.isArray(categorias)) {
        console.error('A resposta das categorias de métricas não é uma lista:', categorias)
        lista.append(
          $('<p>', { class: 'metric-list-message error', role: 'status' })
            .text('Não foi possível carregar as categorias.')
        )
        return
      }

      categoriasMetricasCarregadas = true
      if (categorias.length === 0) {
        lista.append(
          $('<p>', { class: 'metric-list-message', role: 'status' })
            .text('Não existem categorias disponíveis.')
        )
        return
      }

      categorias.forEach(function(categoria) {
        if (categoria.id === undefined || typeof categoria.desc !== 'string') {
          console.error('Categoria de métrica inválida:', categoria)
          return
        }

        lista.append(
          $('<button>', {
            type: 'button',
            class: 'metric-category-chip',
            'aria-expanded': 'false',
            'aria-controls': 'metricasDaCategoria'
          })
            .attr('data-categoria-id', categoria.id)
            .text(categoria.desc)
        )
      })

      if (lista.children('.metric-category-chip').length === 0) {
        lista.append(
          $('<p>', { class: 'metric-list-message error', role: 'status' })
            .text('Não foi possível carregar as categorias.')
        )
      }
    },
    error: function(erro) {
      console.error('Erro ao carregar categorias de métricas:', erro)
      categoriasMetricasCarregadas = erro.status === 404
      lista.empty().append(
        $('<p>', { class: 'metric-list-message' + (erro.status === 404 ? '' : ' error'), role: 'status' })
          .text(erro.status === 404
            ? 'Não existem categorias disponíveis.'
            : 'Não foi possível carregar as categorias.')
      )
    }
  })
}

//MOSTRA NA SIDEBAR DIREITA EM "TODAS" AS MÉTRICAS ORGANIZADAS POR categoriaId
function getMetricasByCategoria(categoriaId){
  const resultados = $('#metricasDaCategoria')
  const titulo = $('<h3>', { class: 'metric-section-label' }).text('Métricas')
  resultados.prop('hidden', false).empty().append(
    titulo,
    $('<p>', { class: 'metric-list-message', role: 'status' })
      .text('A carregar métricas...')
  )

  $.ajax({
    url: url + '/metricas/categoria/' + encodeURIComponent(categoriaId),
    method: 'GET',
    data: {
      categoria_inicial: categoriaId,
      categoria_final: categoriaId
    },
    success: function(metricas) {
      resultados.empty().append(titulo)

      if (!Array.isArray(metricas)) {
        console.error('A resposta das métricas por categoria não é uma lista:', metricas)
        resultados.append(
          $('<p>', { class: 'metric-list-message error', role: 'status' })
            .text('Não foi possível carregar as métricas.')
        )
        return
      }

      if (metricas.length === 0) {
        resultados.append(
          $('<p>', { class: 'metric-list-message', role: 'status' })
            .text('Não existem métricas nesta categoria.')
        )
        return
      }

      metricas.forEach(function(metrica) {
        if (metrica.id === undefined || typeof metrica.descricao !== 'string') {
          console.error('Métrica de categoria inválida:', metrica)
          return
        }

        resultados.append(
          $('<button>', {
            type: 'button',
            class: 'metric-chip',
            'aria-pressed': 'false'
          })
            .attr('data-metrica-id', metrica.id)
            .attr('data-tem-sucesso', Number(metrica.tem_sucesso) === 1 ? '1' : '0')
            .text(metrica.descricao)
        )
      })

      if (resultados.children('.metric-chip').length === 0) {
        resultados.append(
          $('<p>', { class: 'metric-list-message error', role: 'status' })
            .text('Não foi possível carregar as métricas.')
        )
      }
    },
    error: function(erro) {
      console.error('Erro ao carregar métricas da categoria:', erro)
      resultados.empty().append(
        titulo,
        $('<p>', { class: 'metric-list-message' + (erro.status === 404 ? '' : ' error'), role: 'status' })
          .text(erro.status === 404
            ? 'Não existem métricas nesta categoria.'
            : 'Não foi possível carregar as métricas.')
      )
    }
  })
}

//MOSTRA NA SIDEBAR DIREITA EM "POR POSIÇÃO" AS MÉTRICAS DA POSIÇÃO DO JOGADOR SELECIONADO
function getMetricasByPosicao(posicaoId){
  const pedidoId = ++pedidoMetricasPosicaoAtual
  const resultados = $('#metricasPosicao')
  const titulo = $('<h3>', { class: 'metric-section-label' }).text('Métricas')
  resultados.prop('hidden', false).empty().append(
    titulo,
    $('<p>', { class: 'metric-list-message', role: 'status' })
      .text('A carregar métricas da posição...')
  )

  $.ajax({
    url: url + '/metricas/posicao/' + encodeURIComponent(posicaoId),
    method: 'GET',
    success: function(metricas) {
      if (pedidoId !== pedidoMetricasPosicaoAtual
          || posicaoId !== posicaoSelecionadaId
          || $('#porPosicaoMetricas').attr('aria-pressed') !== 'true') return

      resultados.empty().append(titulo)

      if (!Array.isArray(metricas)) {
        console.error('A resposta das métricas por posição não é uma lista:', metricas)
        resultados.append(
          $('<p>', { class: 'metric-list-message error', role: 'status' })
            .text('Não foi possível carregar as métricas da posição.')
        )
        return
      }

      if (metricas.length === 0) {
        resultados.append(
          $('<p>', { class: 'metric-list-message', role: 'status' })
            .text('Não existem métricas para esta posição.')
        )
        return
      }

      metricas.forEach(function(metrica) {
        if (metrica.id === undefined || typeof metrica.descricao !== 'string') {
          console.error('Métrica de posição inválida:', metrica)
          return
        }

        resultados.append(
          $('<button>', {
            type: 'button',
            class: 'metric-chip',
            'aria-pressed': 'false'
          })
            .attr('data-metrica-id', metrica.id)
            .attr('data-tem-sucesso', Number(metrica.tem_sucesso) === 1 ? '1' : '0')
            .text(metrica.descricao)
        )
      })

      if (resultados.children('.metric-chip').length === 0) {
        resultados.append(
          $('<p>', { class: 'metric-list-message error', role: 'status' })
            .text('Não foi possível carregar as métricas da posição.')
        )
      }
    },
    error: function(erro) {
      if (pedidoId !== pedidoMetricasPosicaoAtual
          || posicaoId !== posicaoSelecionadaId
          || $('#porPosicaoMetricas').attr('aria-pressed') !== 'true') return

      console.error('Erro ao carregar métricas da posição:', erro)
      resultados.empty().append(
        titulo,
        $('<p>', { class: 'metric-list-message' + (erro.status === 404 ? '' : ' error'), role: 'status' })
          .text(erro.status === 404
            ? 'Não existem métricas para esta posição.'
            : 'Não foi possível carregar as métricas da posição.')
      )
    }
  })
}

//SEMPRE QUE SE CLICA NUMA MÉTRICA CHAMA-SE ESTA FUNÇÃO PARA MOSTRAR AS SUBMETRICAS ASSOCIADAS
function getSubmetricasByMetrica(metricaId, resultados, metricaChip){
  const pedidoId = ++pedidoSubmetricasAtual
  resultados.children(
    '.submetric-section-label, .submetric-list, .metric-result-heading, .metric-result-options'
  ).remove()
  const titulo = $('<h3>', {
    class: 'metric-section-label submetric-section-label'
  }).text('Submétricas')
  const lista = $('<div>', {
    class: 'submetric-list',
    role: 'group',
    'aria-label': 'Submétricas da métrica selecionada',
    'aria-live': 'polite'
  }).append(
    $('<p>', { class: 'metric-list-message', role: 'status' })
      .text('A carregar submétricas...')
  )
  resultados.append(titulo, lista)

  $.ajax({
    url: url + '/submetricas/metrica/' + encodeURIComponent(metricaId),
    method: 'GET',
    success: function(submetricas) {
      if (pedidoId !== pedidoSubmetricasAtual
          || !$.contains(document, metricaChip[0])
          || metricaChip.attr('aria-pressed') !== 'true') return

      lista.empty()

      if (!Array.isArray(submetricas)) {
        console.error('A resposta das submétricas não é uma lista:', submetricas)
        lista.append(
          $('<p>', { class: 'metric-list-message error', role: 'status' })
            .text('Não existem submétricas associadas.')
        )
        mostrarOpcoesResultado(resultados, metricaChip)
        return
      }

      if (submetricas.length === 0) {
        lista.append(
          $('<p>', { class: 'metric-list-message', role: 'status' })
            .text('Não existem submétricas para esta métrica.')
        )
        mostrarOpcoesResultado(resultados, metricaChip)
        return
      }

      submetricas.forEach(function(submetrica) {
        if (submetrica.id === undefined || typeof submetrica.descricao !== 'string') {
          console.error('Submétrica inválida:', submetrica)
          return
        }

        lista.append(
          $('<button>', {
            type: 'button',
            class: 'submetric-chip',
            'aria-pressed': 'false'
          })
            .attr('data-submetrica-id', submetrica.id)
            .text(submetrica.descricao)
        )
      })

      if (lista.children('.submetric-chip').length === 0) {
        lista.append(
          $('<p>', { class: 'metric-list-message error', role: 'status' })
            .text('Não existem submétricas para esta métrica.')
        )
      }
      mostrarOpcoesResultado(resultados, metricaChip)
    },
    error: function(erro) {
      if (pedidoId !== pedidoSubmetricasAtual
          || !$.contains(document, metricaChip[0])
          || metricaChip.attr('aria-pressed') !== 'true') return

      console.error('Erro ao carregar submétricas:', erro)
      lista.empty().append(
        $('<p>', { class: 'metric-list-message' + (erro.status === 404 ? '' : ' error'), role: 'status' })
          .text(erro.status === 404
            ? 'Não existem submétricas para esta métrica.'
            : 'Não foi possível carregar as submétricas.')
      )
      mostrarOpcoesResultado(resultados, metricaChip)
    }
  })
}

function mostrarOpcoesResultado(resultados, metricaChip) {
  if (metricaChip.attr('data-tem-sucesso') !== '1') return

  resultados.append(
    $('<h3>', { class: 'metric-section-label metric-result-heading' }).text('Resultado'),
    $('<div>', {
      class: 'metric-result-options',
      role: 'group',
      'aria-label': 'Resultado da métrica'
    }).append(
      $('<button>', {
        type: 'button',
        class: 'metric-result-option success',
        'data-sucesso': 'S',
        'aria-pressed': 'false'
      }).text('Sucesso'),
      $('<button>', {
        type: 'button',
        class: 'metric-result-option failure',
        'data-sucesso': 'N',
        'aria-pressed': 'false'
      }).text('Insucesso')
    )
  )
}


function mostrarMensagemRegisto(mensagem, sucesso) {
  const $msg = $('#mensagemRegistoMetrica')
  $msg.text(mensagem)
  $msg.removeClass('sucesso erro')
  $msg.addClass(sucesso ? 'sucesso' : 'erro')
  $msg.prop('hidden', false)
  
  setTimeout(() => {
    $msg.prop('hidden', true)
  }, 4000)
}

function carregarHistoricoRegistos(){
  const lista = $('#listaHistorico')
  lista.empty().append(
    $('<p>', { class: 'history-message' }).text('A carregar histórico...')
  )

  $.ajax({
    type: 'GET',
    url: url + '/registo_metricas/jogo/' + jogo_id,
    success: function (registos) {
      lista.empty()

      if (!Array.isArray(registos)) {
        console.error('A resposta do histórico não é uma lista:', registos)
        lista.append(
          $('<p>', { class: 'history-message error' })
            .text('Não foi possível carregar o histórico.')
        )
        return
      }

      if (registos.length === 0) {
        lista.append(
          $('<p>', { class: 'history-message' })
            .text('Ainda não existem registos neste jogo.')
        )
        return
      }

      registos.forEach(function (registo) {
        const nomePeriodo = DESPORTOS[desporto].nomes[registo.periodo - 1]
          || `${registo.periodo}º período`
        const numeroCamisola = registo.numero_camisola ?? '—'
        const estado = registo.sucesso === 'S'
          ? { texto: 'Sucesso', classe: 'sucesso' }
          : registo.sucesso === 'N'
            ? { texto: 'Insucesso', classe: 'insucesso' }
            : { texto: 'N/A', classe: 'na' }
        const item = $('<article>', { class: 'history-item' })
        const acoes = $('<div>', { class: 'history-actions' })

        item.append(
          $('<span>', { class: 'history-time' })
            .text(formatarMmSs(registo.tempo_segundos)),
          $('<div>', { class: 'history-content' }).append(
            $('<strong>').text(`#${numeroCamisola} ${registo.jogador_primeiro_nome} ${registo.jogador_apelido}`),
            $('<small>').text(`${nomePeriodo} · ${registo.metrica_descricao}`)
          ),
          $('<span>', { class: `history-status ${estado.classe}` })
            .text(estado.texto)
        )

        acoes.append(
          $('<button>', {
            type: 'button',
            class: 'btn-history-action edit',
            'data-registo-id': registo.id,
            'aria-label': 'Editar registo'
          }).append($('<i>', { class: 'fa fa-pencil', 'aria-hidden': 'true' })),
          $('<button>', {
            type: 'button',
            class: 'btn-history-action delete',
            'aria-label': 'Remover registo'
          }).attr('data-registo-id', registo.id)
            .append($('<i>', { class: 'fa fa-trash', 'aria-hidden': 'true' }))
        )
        item.append(acoes)
        lista.append(item)
      })
    },
    error: function (xhr) {
      console.error('Erro ao carregar o histórico:', xhr)
      lista.empty().append(
        $('<p>', { class: 'history-message error' })
          .text('Não foi possível carregar o histórico.')
      )
    }
  })
}

function getRegistoMetrica(registo_metrica_id) {
  return $.ajax({
    type: 'GET',
    url: url + '/registo_metricas/' + registo_metrica_id,
    dataType: 'json'
  })
}

function getAllJogadores() {
  return $.ajax({
    type: 'GET',
    url: url + '/jogo_jogadores/jogo/' + jogo_id + '/',
    dataType: 'json'
  })
}

function getRegistoSubmetricas() {
  return $.ajax({
    type: 'GET',
    url: url + '/registo_submetricas',
    dataType: 'json'
  })
}

function abrirModalEditarRegisto(registoId) {
  const pedidoId = ++pedidoEdicaoAtual
  window.registoEmEdicao = Number(registoId)
  window.registoOriginalEdicao = null
  window.submetricasOriginaisEdicao = []
  window.registoSubmetricasOriginaisEdicao = []
  $('#modalEditarRegisto').prop('hidden', false)
  $('#editJogador').empty().append($('<option>').text('A carregar jogadores...'))
  $('#editCategoriasMetricas').empty().append(
    $('<p>', { class: 'metric-list-message', role: 'status' }).text('A carregar categorias...')
  )
  $('#editMetricasDaCategoria').empty()
  $('#editSubmetricas').empty()

  $.when(
    getRegistoMetrica(registoId),
    getAllJogadores(),
    getRegistoSubmetricas()
  ).done(function(registoResposta, jogadoresResposta, relacoesResposta) {
    if (pedidoId !== pedidoEdicaoAtual) return

    const registo = registoResposta[0]
    const jogadores = jogadoresResposta[0]
    const relacoes = relacoesResposta[0]
    if (!Array.isArray(jogadores) || !Array.isArray(relacoes)) {
      console.error('Resposta inválida ao carregar os dados para edição.')
      $('#editJogador').empty().append($('<option>').text('Não foi possível carregar os dados.'))
      return
    }

    window.registoOriginalEdicao = registo
    const jogadorSelect = $('#editJogador').empty()
    jogadores.forEach(function(jogador) {
      const nome = [jogador.primeiro_nome, jogador.apelido].filter(Boolean).join(' ')
      const numero = jogador.numero_camisola ?? '—'
      const posicao = jogador.posicao_sigla || 'Posição não definida'
      jogadorSelect.append(
        $('<option>', { value: jogador.id })
          .text(`#${numero} ${nome} · ${posicao}`)
      )
    })
    jogadorSelect.val(String(registo.jogador_id))

    const periodoSelect = $('#editPeriodo').empty()
    DESPORTOS[desporto].nomes.forEach(function(nome, indice) {
      periodoSelect.append($('<option>', { value: indice + 1 }).text(nome))
    })
    periodoSelect.val(String(registo.periodo))
    $('#editTempo').val(formatarMmSs(registo.tempo_segundos))

    $('.btn-edit-status').removeClass('selected')
    $('.btn-edit-status').filter(function() {
      return $(this).data('status') === registo.sucesso
    }).addClass('selected')
    window.statusSelecionado = registo.sucesso

    const relacoesDoRegisto = relacoes
      .filter(function(relacao) {
        return Number(relacao.registo_metrica_id) === Number(registo.id)
      })
    window.registoSubmetricasOriginaisEdicao = relacoesDoRegisto
    const submetricasSelecionadas = relacoesDoRegisto
      .map(function(relacao) {
        return Number(relacao.submetrica_id)
      })
    if (submetricasSelecionadas.length === 0 && registo.submetrica_id) {
      submetricasSelecionadas.push(Number(registo.submetrica_id))
    }
    window.submetricasOriginaisEdicao = submetricasSelecionadas

    carregarCategoriasEdicao(registo.metrica_id, submetricasSelecionadas, pedidoId)
  }).fail(function(xhr) {
    if (pedidoId !== pedidoEdicaoAtual) return
    console.error('Erro ao carregar o registo para edição:', xhr)
    $('#editJogador').empty().append($('<option>').text('Não foi possível carregar o registo.'))
    $('#editCategoriasMetricas').empty().append(
      $('<p>', { class: 'metric-list-message error', role: 'status' })
        .text('Não foi possível carregar os dados do registo.')
    )
  })
}

function carregarCategoriasEdicao(metricaId, submetricasSelecionadas, pedidoId) {
  $.ajax({
    url: url + '/categoria/desporto/' + desporto_id,
    method: 'GET',
    dataType: 'json'
  }).done(function(categorias) {
    if (pedidoId !== pedidoEdicaoAtual) return
    const lista = $('#editCategoriasMetricas').empty()
    if (!Array.isArray(categorias)) {
      console.error('A resposta das categorias para edição não é uma lista:', categorias)
      lista.append(
        $('<p>', { class: 'metric-list-message error', role: 'status' })
          .text('Não foi possível carregar as categorias.')
      )
      return
    }

    categorias.forEach(function(categoria) {
      lista.append(
        $('<button>', {
          type: 'button',
          class: 'metric-category-chip',
          'aria-expanded': 'false'
        })
          .attr('data-categoria-id', categoria.id)
          .text(categoria.desc)
      )
    })

    function procurarCategoria(indice) {
      if (pedidoId !== pedidoEdicaoAtual) return
      if (indice >= categorias.length) {
        lista.append(
          $('<p>', { class: 'metric-list-message error', role: 'status' })
            .text('Não foi encontrada a categoria da métrica.')
        )
        return
      }

      const categoria = categorias[indice]
      $.ajax({
        url: url + '/metricas/categoria/' + encodeURIComponent(categoria.id),
        method: 'GET',
        data: {
          categoria_inicial: categoria.id,
          categoria_final: categoria.id
        },
        dataType: 'json'
      }).done(function(metricas) {
        if (pedidoId !== pedidoEdicaoAtual) return
        const metricaAtual = Array.isArray(metricas)
          ? metricas.find(function(metrica) {
              return Number(metrica.id) === Number(metricaId)
            })
          : null
        if (!metricaAtual) {
          procurarCategoria(indice + 1)
          return
        }

        lista.find('.metric-category-chip')
          .filter(function() {
            return Number($(this).attr('data-categoria-id')) === Number(categoria.id)
          })
          .attr('aria-expanded', 'true')
        renderizarMetricasEdicao(metricas, metricaId, submetricasSelecionadas, pedidoId)
      }).fail(function(xhr) {
        if (pedidoId !== pedidoEdicaoAtual) return
        if (xhr.status === 404) {
          procurarCategoria(indice + 1)
          return
        }
        console.error('Erro ao procurar a categoria da métrica:', xhr)
        lista.append(
          $('<p>', { class: 'metric-list-message error', role: 'status' })
            .text('Não foi possível carregar as categorias.')
        )
      })
    }

    procurarCategoria(0)
  }).fail(function(xhr) {
    if (pedidoId !== pedidoEdicaoAtual) return
    console.error('Erro ao carregar categorias para edição:', xhr)
    $('#editCategoriasMetricas').empty().append(
      $('<p>', { class: 'metric-list-message error', role: 'status' })
        .text('Não foi possível carregar as categorias.')
    )
  })
}

function carregarMetricasEdicao(categoriaId, pedidoId) {
  const metricasPedidoId = ++pedidoMetricasEdicaoAtual
  $('#editMetricasDaCategoria').empty().append(
    $('<p>', { class: 'metric-list-message', role: 'status' }).text('A carregar métricas...')
  )
  $('#editSubmetricas').empty()

  $.ajax({
    url: url + '/metricas/categoria/' + encodeURIComponent(categoriaId),
    method: 'GET',
    data: {
      categoria_inicial: categoriaId,
      categoria_final: categoriaId
    },
    dataType: 'json'
  }).done(function(metricas) {
    if (pedidoId !== pedidoEdicaoAtual || metricasPedidoId !== pedidoMetricasEdicaoAtual) return
    renderizarMetricasEdicao(metricas, null, [], pedidoId)
  }).fail(function(xhr) {
    if (pedidoId !== pedidoEdicaoAtual || metricasPedidoId !== pedidoMetricasEdicaoAtual) return
    console.error('Erro ao carregar métricas para edição:', xhr)
    $('#editMetricasDaCategoria').empty().append(
      $('<p>', { class: 'metric-list-message error', role: 'status' })
        .text('Não foi possível carregar as métricas.')
    )
  })
}

function renderizarMetricasEdicao(metricas, metricaSelecionadaId, submetricasSelecionadas, pedidoId) {
  const lista = $('#editMetricasDaCategoria').empty()
  if (!Array.isArray(metricas)) {
    console.error('A resposta das métricas para edição não é uma lista:', metricas)
    lista.append(
      $('<p>', { class: 'metric-list-message error', role: 'status' })
        .text('Não foi possível carregar as métricas.')
    )
    return
  }

  metricas.forEach(function(metrica) {
    const selecionada = Number(metrica.id) === Number(metricaSelecionadaId)
    lista.append(
      $('<button>', {
        type: 'button',
        class: 'metric-chip',
        'aria-pressed': String(selecionada)
      })
        .attr('data-metrica-id', metrica.id)
        .text(metrica.descricao)
    )
  })

  if (metricaSelecionadaId !== null) {
    carregarSubmetricasEdicao(metricaSelecionadaId, submetricasSelecionadas, pedidoId)
  }
}

function carregarSubmetricasEdicao(metricaId, submetricasSelecionadas, pedidoId) {
  const pedidoIdSubmetricas = ++pedidoSubmetricasEdicaoAtual
  const lista = $('#editSubmetricas').empty().append(
    $('<p>', { class: 'metric-list-message', role: 'status' }).text('A carregar submétricas...')
  )

  $.ajax({
    url: url + '/submetricas/metrica/' + encodeURIComponent(metricaId),
    method: 'GET',
    dataType: 'json'
  }).done(function(submetricas) {
    if (pedidoId !== pedidoEdicaoAtual || pedidoIdSubmetricas !== pedidoSubmetricasEdicaoAtual) return
    lista.empty()
    if (!Array.isArray(submetricas)) {
      console.error('A resposta das submétricas para edição não é uma lista:', submetricas)
      lista.append(
        $('<p>', { class: 'metric-list-message error', role: 'status' })
          .text('Não existem submétricas para esta métrica')
      )
      return
    }

    if (submetricas.length === 0) {
      lista.append(
        $('<p>', { class: 'metric-list-message', role: 'status' })
          .text('Não existem submétricas para esta métrica.')
      )
      return
    }

    submetricas.forEach(function(submetrica) {
      lista.append(
        $('<button>', {
          type: 'button',
          class: 'submetric-chip',
          'aria-pressed': String(submetricasSelecionadas.includes(Number(submetrica.id)))
        })
          .attr('data-submetrica-id', submetrica.id)
          .text(submetrica.descricao)
      )
    })
  }).fail(function(xhr) {
    if (pedidoId !== pedidoEdicaoAtual || pedidoIdSubmetricas !== pedidoSubmetricasEdicaoAtual) return
    console.error('Erro ao carregar submétricas para edição:', xhr)
    lista.empty().append(
      $('<p>', { class: 'metric-list-message error', role: 'status' })
        .text('Não existem submétricas para esta métrica.')
    )
  })
}

function editarRegistoSubmetricas(registoMetricaId, submetricaOriginalId, submetricaId) {
  return $.ajax({
    type: 'PUT',
    url: url + '/registo_submetricas/' + encodeURIComponent(registoMetricaId)
      + '/' + encodeURIComponent(submetricaOriginalId),
    contentType: 'application/json',
    data: JSON.stringify({
      submetrica_id: submetricaId,
      registo_metrica_id: registoMetricaId
    })
  })
}

function removerRegistoSubmetrica(registoMetricaId, submetricaId) {
  return $.ajax({
    type: 'DELETE',
    url: url + '/registo_submetricas/' + encodeURIComponent(registoMetricaId)
      + '/' + encodeURIComponent(submetricaId)
  })
}

function sincronizarRegistoSubmetricas(registoMetricaId, submetricaIds) {
  const originais = window.registoSubmetricasOriginaisEdicao || []
  const removidas = originais.filter(function(relacao) {
    return !submetricaIds.includes(Number(relacao.submetrica_id))
  })
  const novas = submetricaIds.filter(function(submetricaId) {
    return !originais.some(function(relacao) {
      return Number(relacao.submetrica_id) === submetricaId
    })
  })
  const quantidadeAtualizar = Math.min(removidas.length, novas.length)
  const pedidos = []

  for (let indice = 0; indice < quantidadeAtualizar; indice++) {
    const submetricaOriginalId = Number(removidas[indice].submetrica_id)
    if (!Number.isInteger(submetricaOriginalId) || submetricaOriginalId <= 0) {
      return $.Deferred().reject(new Error('ID inválido da submétrica original.')).promise()
    }
    pedidos.push(editarRegistoSubmetricas(
      registoMetricaId,
      submetricaOriginalId,
      novas[indice]
    ))
  }

  for (let indice = quantidadeAtualizar; indice < removidas.length; indice++) {
    const submetricaId = Number(removidas[indice].submetrica_id)
    if (!Number.isInteger(submetricaId) || submetricaId <= 0) {
      return $.Deferred().reject(new Error('ID inválido da submétrica a remover.')).promise()
    }
    pedidos.push(removerRegistoSubmetrica(registoMetricaId, submetricaId))
  }

  for (let indice = quantidadeAtualizar; indice < novas.length; indice++) {
    pedidos.push(registarSubmetrica(novas[indice], registoMetricaId))
  }

  return $.when.apply($, pedidos)
}

function removerRegistoMetrica(registo_metrica_id) {
  const registoId = Number(registo_metrica_id)

  const botaoConfirmar = $('#btnConfirmarEliminacao').prop('disabled', true)
  return $.ajax({
    type: 'DELETE',
    url: url + '/metricas/registo/' + registoId
  }).done(function() {
    $('#modalEliminarRegisto').prop('hidden', true)
    window.registoParaEliminar = null
    carregarHistoricoRegistos()
  }).fail(function(xhr) {
    console.error('Erro ao remover o registo:', xhr)
    alert('Erro ao remover o registo.')
  }).always(function() {
    botaoConfirmar.prop('disabled', false)
  })
}

function registarMetrica(dados) {
  return $.ajax({
    type: 'POST',
    url: url + '/metricas/registo',
    contentType: 'application/json',
    data: JSON.stringify(dados)
  })
}

function registarSubmetrica(submetricaId, registoMetricaId) {
  return $.ajax({
    type: 'POST',
    url: url + '/registo_submetricas',
    contentType: 'application/json',
    data: JSON.stringify({
      submetrica_id: submetricaId,
      registo_metrica_id: registoMetricaId
    })
  })
}

function mostrarFeedbackRegisto(mensagem, erro) {
  $('#mensagemRegistoFixa')
    .text(mensagem)
    .toggleClass('error', Boolean(erro))
    .prop('hidden', false)
}

function submeterRegistoMetrica() {
  const botao = $('#btnRegistar')
  const jogador = $('.player-option[aria-pressed="true"]').first()
  const metrica = $('.actions-sidebar .quick-action-chip[aria-pressed="true"], .actions-sidebar .metric-chip[aria-pressed="true"]').first()
  const jogadorId = Number(jogador.data('jogadorId'))
  const metricaId = Number(metrica.attr('data-metrica-id'))

  if (!Number.isInteger(jogadorId) || jogadorId <= 0) {
    mostrarFeedbackRegisto('Seleciona um jogador antes de registar.', true)
    return
  }

  if (!Number.isInteger(metricaId) || metricaId <= 0) {
    mostrarFeedbackRegisto('Seleciona uma métrica antes de registar.', true)
    return
  }

  const resultados = metrica.hasClass('quick-action-chip')
    ? metrica.closest('.quick-actions')
    : metrica.closest('.category-metrics')
  const temSucesso = metrica.attr('data-tem-sucesso') === '1'
  let sucesso = 'N/A'

  if (temSucesso) {
    const resultado = resultados
      .find('.metric-result-option[aria-pressed="true"]')
      .first()
    sucesso = resultado.attr('data-sucesso')

    if (sucesso !== 'S' && sucesso !== 'N') {
      mostrarFeedbackRegisto('Seleciona Sucesso ou Insucesso para esta métrica.', true)
      return
    }
  }

  const submetricasSelecionadas = resultados
    .find('.submetric-list .submetric-chip[aria-pressed="true"]')
  const submetricaIds = submetricasSelecionadas.map(function() {
    return Number($(this).attr('data-submetrica-id'))
  }).get()

  if (submetricaIds.some(function(id) {
    return !Number.isInteger(id) || id <= 0
  })) {
    mostrarFeedbackRegisto('Não foi possível identificar uma das submétricas selecionadas.', true)
    return
  }

  const dados = {
    jogador_id: jogadorId,
    equipa_id: 1,
    jogo_id: jogo_id,
    metrica_id: metricaId,
    periodo: periodo || 1,
    tempo_segundos: obterSegundosDecorridos(),
    sucesso: sucesso,
    tem_posicao: jogador.data('posicaoId') ? 'S' : 'N',
    obs: null,
    submetrica_id: null
  }

  botao.prop('disabled', true)
  mostrarFeedbackRegisto('A registar métrica...', false)

  registarMetrica(dados).done(function(registo) {
    const registoMetricaId = Number(registo && registo.id)

    if (!Number.isInteger(registoMetricaId) || registoMetricaId <= 0) {
      console.error('A resposta do registo não contém um ID válido:', registo)
      carregarHistoricoRegistos()
      mostrarFeedbackRegisto(
        'A métrica foi registada, mas não foi possível obter o ID para associar as submétricas.',
        true
      )
      botao.prop('disabled', false)
      return
    }

    const pedidosSubmetricas = submetricaIds.map(function(submetricaId) {
      return registarSubmetrica(submetricaId, registoMetricaId)
    })

    if (pedidosSubmetricas.length === 0) {
      carregarHistoricoRegistos()
      mostrarFeedbackRegisto('Métrica registada com sucesso.', false)
      botao.prop('disabled', false)
      return
    }

    $.when.apply($, pedidosSubmetricas)
      .done(function() {
        carregarHistoricoRegistos()
        mostrarFeedbackRegisto('Métrica e submétricas registadas com sucesso.', false)
        botao.prop('disabled', false)
      })
      .fail(function(xhr) {
        console.error('Erro ao associar submétricas ao registo:', xhr)
        carregarHistoricoRegistos()
        mostrarFeedbackRegisto(
          'A métrica foi registada, mas não foi possível associar todas as submétricas.',
          true
        )
        botao.prop('disabled', false)
      })
  }).fail(function(xhr) {
    console.error('Erro ao registar a métrica:', xhr)
    mostrarFeedbackRegisto('Não foi possível registar a métrica.', true)
    botao.prop('disabled', false)
  })
}



$(function () {
  inicializarSliderTempo();
  if (!restaurarCronometro()) {
    periodo = 1;
    atualizarTextoPeriodo();
    atualizarCronometro();
  }
  mostrarListaJogadores('titulares');
  getMetricasGerais();
  $('#btnRegistar').on('click', submeterRegistoMetrica)

  // Event listener para o slider de tempo
  $('#sliderTempo').on('input', function () {
    // Se o cronómetro está a correr, pausá-lo
    if (cronometroId !== null) {
      pausarCronometro();
    }
    
    const novoTempoTotal = parseInt($(this).val());
    const duracao = DESPORTOS[desporto].duracao;
    
    // Calcular novo período e tempo dentro do período
    // Período começa a 0 (antes de começar) mas o usuário vê "1º quarto"
    const novoPeriodoCalculado = Math.floor(novoTempoTotal / duracao);
    const novoPeriodo = Math.max(1, Math.min(novoPeriodoCalculado + 1, DESPORTOS[desporto].periodos));
    const novoTempoSegundos = novoTempoTotal % duracao;
    
    // Atualizar período se mudou
    if (novoPeriodo !== periodo) {
      periodo = novoPeriodo;
      atualizarTextoPeriodo();
    }
    
    // Atualizar o tempo acumulado
    tempoAcumuladoMs = novoTempoSegundos * 1000;
    inicioTimestamp = null;
    
    // Atualizar exibição
    atualizarCronometro();
    guardarCronometro();
  });

  $('#todasMetricas').on('click', function () {
    const botao = $(this)
    const abrir = botao.attr('aria-expanded') !== 'true'
    botao.attr('aria-expanded', String(abrir))
    $('#categoriasMetricas').prop('hidden', !abrir)
    $('#porPosicaoMetricas').attr('aria-pressed', 'false')
    $('#metricasPosicao').prop('hidden', true).empty()

    if (abrir && !categoriasMetricasCarregadas) {
      getCategoriasMetricas()
    }
  })

  $('#porPosicaoMetricas').on('click', function () {
    if (posicaoSelecionadaId === null) return

    if ($(this).attr('aria-pressed') !== 'true') {
      $('.metric-chip').attr('aria-pressed', 'false')
      $('.submetric-list').remove()
      pedidoSubmetricasAtual++
    }
    $(this).attr('aria-pressed', 'true')
    $('#todasMetricas').attr('aria-expanded', 'false')
    $('#categoriasMetricas').prop('hidden', true)
    getMetricasByPosicao(posicaoSelecionadaId)
  })

  $('#listaCategoriasMetricas').on('click', '.metric-category-chip', function () {
    const categoria = $(this)
    const jaAberta = categoria.attr('aria-expanded') === 'true'
    $('.metric-category-chip').attr('aria-expanded', 'false')
    $('#metricasDaCategoria').prop('hidden', true).empty()
    $('.submetric-list').remove()
    pedidoSubmetricasAtual++

    if (!jaAberta) {
      categoria.attr('aria-expanded', 'true')
      getMetricasByCategoria(categoria.attr('data-categoria-id'))
    }
  })

  $('.actions-sidebar').on('click', '.quick-action-chip, .metric-chip', function () {
    const chip = $(this)
    const selecionado = chip.attr('aria-pressed') === 'true'
    $('.quick-action-chip, .metric-chip').attr('aria-pressed', 'false')
    $('.submetric-chip').attr('aria-pressed', 'false')
    $('.submetric-list').remove()
    $('.submetric-section-label, .metric-result-heading, .metric-result-options').remove()
    pedidoSubmetricasAtual++
    
    // Limpar container de submétricas do registo
    $('#registoSubmetricasContainer').empty()

    if (selecionado) {
      $('#registoMetricaSection').prop('hidden', true)
      metricaSelecionada = null
      submetricaSelecionada = null
      return
    }

    chip.attr('aria-pressed', 'true')

    if (!chip.hasClass('metric-chip')) {
      if (chip.hasClass('quick-action-chip')) {
        mostrarOpcoesResultado(chip.closest('.quick-actions'), chip)
      }
      return
    }

    // Atualizar secção de registo com a métrica selecionada
    metricaSelecionada = {
      id: chip.data('metrica-id'),
      descricao: chip.text().trim()
    }
    submetricaSelecionada = null
    
    // Carregar submétricas para o registo
    $.ajax({
      url: url + '/submetricas/metrica/' + metricaSelecionada.id,
      method: 'GET',
      success: function(submetricas) {
        if (Array.isArray(submetricas) && submetricas.length > 0) {
          const submetricasDiv = $('<div>', {
            class: 'submetric-list',
            role: 'group',
            'aria-label': 'Submétricas da métrica selecionada'
          })
          
          submetricas.forEach(function(submetrica) {
            submetricasDiv.append(
              $('<button>', {
                type: 'button',
                class: 'submetric-chip registo-submetric-chip',
                'aria-pressed': 'false'
              })
                .attr('data-submetrica-id', submetrica.id)
                .text(submetrica.descricao)
            )
          })
          
          $('#registoSubmetricasContainer').empty().append(submetricasDiv)
        }
        atualizarSecaoRegistoMetrica()
      },
      error: function(erro) {
        atualizarSecaoRegistoMetrica()
      }
    })

    getSubmetricasByMetrica(
      chip.attr('data-metrica-id'),
      chip.closest('.category-metrics'),
      chip
    )
  })

  $('.actions-sidebar').on('click', '.category-metrics .submetric-chip', function () {
    const chip = $(this)
    const selecionado = chip.attr('aria-pressed') === 'true'
    chip.attr('aria-pressed', String(!selecionado))
  })

  $('.actions-sidebar').on('click', '.metric-result-option', function () {
    const botao = $(this)
    botao.closest('.metric-result-options')
      .find('.metric-result-option')
      .attr('aria-pressed', 'false')
    botao.attr('aria-pressed', 'true')
  })

  $('.player-list').on('click', '.player-option', function () {
    const botao = $(this)
    const jaSelecionado = botao.attr('aria-pressed') === 'true'

    $('.player-option').removeClass('is-selected').attr('aria-pressed', 'false')

    if (jaSelecionado) {
      posicaoSelecionadaId = null
      pedidoMetricasPosicaoAtual++
      $('#porPosicaoMetricas').prop('disabled', true).attr('aria-pressed', 'false')
      $('#metricasPosicao').prop('hidden', true).empty()
      $('.metric-chip').attr('aria-pressed', 'false')
      $('.submetric-list').remove()
      pedidoSubmetricasAtual++
      $('#jogadorSelecionado').text('Nenhum jogador selecionado')
      metricaSelecionada = null
      submetricaSelecionada = null
      $('#registoMetricaSection').prop('hidden', true)
      return
    }

    botao.addClass('is-selected').attr('aria-pressed', 'true')
    posicaoSelecionadaId = botao.data('posicaoId') ?? null
    pedidoMetricasPosicaoAtual++
    $('#porPosicaoMetricas')
      .prop('disabled', posicaoSelecionadaId === null)
      .attr('aria-pressed', String(posicaoSelecionadaId !== null))
    $('#todasMetricas').attr('aria-expanded', 'false')
    $('#categoriasMetricas').prop('hidden', true)
    $('.metric-chip').attr('aria-pressed', 'false')
    $('.submetric-list').remove()
    pedidoSubmetricasAtual++
    $('#metricasPosicao').prop('hidden', true).empty()

    const numero = botao.find('.player-number').text()
    const nome = botao.find('.player-name').text()
    const posicao = botao.find('.player-position').text()
    $('#jogadorSelecionado').text('#' + numero + ' ' + nome + ' · ' + posicao)

    if (posicaoSelecionadaId !== null) {
      getMetricasByPosicao(posicaoSelecionadaId)
      atualizarJogadorNoCampo(numero)
    } else {
      console.error('O jogador selecionado não tem uma posição associada.')
    }

  })

  $(document).on('click', '.registo-submetric-chip', function () {
    const chip = $(this)
    const selecionado = chip.attr('aria-pressed') === 'true'
    
    if (!selecionado) {
      // Desselecionar outras submétricas
      $('#registoSubmetricasContainer').find('.submetric-chip').attr('aria-pressed', 'false')
    }
    
    chip.attr('aria-pressed', String(!selecionado))
    
    if (!selecionado) {
      submetricaSelecionada = {
        id: chip.data('submetrica-id'),
        descricao: chip.text().trim()
      }
    } else {
      submetricaSelecionada = null
    }
    atualizarSecaoRegistoMetrica()
  })

  $('#editTempo').on('blur', function() {
    const tempoSegundos = converterMmSsParaSegundos($(this).val())
    if (tempoSegundos !== null) {
      $(this).val(formatarMmSs(tempoSegundos))
    }
  })

  $('#listaHistorico').on('click', '.btn-history-action.edit', function () {
    abrirModalEditarRegisto($(this).attr('data-registo-id'))
  })

  $('#listaHistorico').on('click', '.btn-history-action.delete', function () {
    const registoId = Number($(this).attr('data-registo-id'))
    if (!Number.isInteger(registoId) || registoId <= 0) {
      console.error('ID inválido no botão de remover:', $(this).attr('data-registo-id'))
      alert('Não foi possível identificar o registo a remover.')
      return
    }

    const item = $(this).closest('.history-item')
    const detalhes = item.find('.history-content small').text().split(' · ')
    window.registoParaEliminar = registoId
    $('#eliminarJogadorInfo').text(item.find('.history-content strong').text())
    $('#eliminarPeriodoInfo').text(detalhes[0] || '—')
    $('#eliminarTempoInfo').text(item.find('.history-time').text())
    $('#eliminarResultadoInfo').text(item.find('.history-status').text())
    $('#modalEliminarRegisto').prop('hidden', false)
  })

  $('#editCategoriasMetricas').on('click', '.metric-category-chip', function () {
    const categoria = $(this)
    $('#editCategoriasMetricas .metric-category-chip').attr('aria-expanded', 'false')
    categoria.attr('aria-expanded', 'true')
    carregarMetricasEdicao(categoria.attr('data-categoria-id'), pedidoEdicaoAtual)
  })

  $('#editMetricasDaCategoria').on('click', '.metric-chip', function () {
    const metrica = $(this)
    $('#editMetricasDaCategoria .metric-chip').attr('aria-pressed', 'false')
    metrica.attr('aria-pressed', 'true')
    const metricaId = Number(metrica.attr('data-metrica-id'))
    const submetricasSelecionadas = window.registoOriginalEdicao
      && Number(window.registoOriginalEdicao.metrica_id) === metricaId
      ? window.submetricasOriginaisEdicao || []
      : []
    carregarSubmetricasEdicao(metricaId, submetricasSelecionadas, pedidoEdicaoAtual)
  })

  $('#editSubmetricas').on('click', '.submetric-chip', function () {
    const chip = $(this)
    chip.attr('aria-pressed', String(chip.attr('aria-pressed') !== 'true'))
  })

  // Event listeners para modal de edição
  $('.btn-edit-status').on('click', function () {
    $('.btn-edit-status').removeClass('selected')
    $(this).addClass('selected')
    window.statusSelecionado = $(this).data('status')
  })

  $('#btnFecharModal, #btnCancelarEdicao').on('click', function () {
    $('#modalEditarRegisto').prop('hidden', true)
    pedidoEdicaoAtual++
    window.registoEmEdicao = null
    window.registoOriginalEdicao = null
    window.submetricasOriginaisEdicao = []
    window.registoSubmetricasOriginaisEdicao = []
    window.statusSelecionado = null
  })

  $('#btnGuardarEdicao').on('click', function () {
    const botaoGuardar = $(this)
    if (!window.registoEmEdicao || !window.statusSelecionado) {
      alert('Erro: dados inválidos')
      return
    }

    const registoId = Number(window.registoEmEdicao)
    botaoGuardar.prop('disabled', true)
    const botoesFechar = $('#btnFecharModal, #btnCancelarEdicao').prop('disabled', true)
    function desbloquearBotoes() {
      botaoGuardar.prop('disabled', false)
      botoesFechar.prop('disabled', false)
    }

    getRegistoMetrica(registoId).done(function(registo) {
      const jogadorId = Number($('#editJogador').val())
      const metricaId = Number(
        $('#editMetricasDaCategoria .metric-chip[aria-pressed="true"]').attr('data-metrica-id')
      )
      const periodoEditado = Number($('#editPeriodo').val())
      const tempoEditado = converterMmSsParaSegundos($('#editTempo').val())
      const submetricaIds = $('#editSubmetricas .submetric-chip[aria-pressed="true"]')
        .map(function() {
          return Number($(this).attr('data-submetrica-id'))
        })
        .get()

      if (!jogadorId || !metricaId || !periodoEditado || tempoEditado === null) {
        alert('Preencha jogador, métrica e período, e indique o tempo como mm:ss.')
        desbloquearBotoes()
        return
      }

      if (submetricaIds.some(function(id) {
        return !Number.isInteger(id) || id <= 0
      })) {
        alert('Não foi possível identificar uma das submétricas selecionadas.')
        desbloquearBotoes()
        return
      }

      const dadosAtualizados = {
        jogador_id: jogadorId,
        equipa_id: registo.equipa_id,
        jogo_id: registo.jogo_id,
        metrica_id: metricaId,
        periodo: periodoEditado,
        tempo_segundos: tempoEditado,
        sucesso: window.statusSelecionado,
        tem_posicao: registo.tem_posicao,
        obs: registo.obs,
        submetrica_id: registo.submetrica_id
      }

      $.ajax({
        type: 'PUT',
        url: url + '/registo_metricas/' + registoId,
        contentType: 'application/json',
        data: JSON.stringify(dadosAtualizados),
        success: function() {
          sincronizarRegistoSubmetricas(registoId, submetricaIds)
            .done(function() {
              desbloquearBotoes()
              $('#modalEditarRegisto').prop('hidden', true)
              window.registoEmEdicao = null
              window.registoOriginalEdicao = null
              window.submetricasOriginaisEdicao = []
              window.registoSubmetricasOriginaisEdicao = []
              window.statusSelecionado = null
              carregarHistoricoRegistos()
            })
            .fail(function(xhr) {
              console.error('Erro ao guardar as submétricas do registo:', xhr)
              desbloquearBotoes()
              alert('O registo foi atualizado, mas não foi possível guardar todas as submétricas.')
              abrirModalEditarRegisto(registoId)
            })
        },
        error: function(xhr) {
          console.error('Erro ao guardar alterações:', xhr)
          alert('Erro ao guardar alterações')
          desbloquearBotoes()
        }
      })
    }).fail(function(xhr) {
      console.error('Erro ao carregar os dados do registo:', xhr)
      alert('Erro ao carregar dados do registo')
      desbloquearBotoes()
    })
  })

  // Carregar histórico quando a página carrega
  carregarHistoricoRegistos()

  // Atualizar histórico ao clicar no botão de refresh
  $('#btnAtualizarHistorico').on('click', function () {
    carregarHistoricoRegistos()
  })

  // Event listeners para o modal de eliminação
  $('#btnFecharModalEliminar, #btnCancelarEliminacao').on('click', function () {
    $('#modalEliminarRegisto').prop('hidden', true)
    window.registoParaEliminar = null
  })

  $('#btnConfirmarEliminacao').on('click', function () {
    removerRegistoMetrica(window.registoParaEliminar)
  })
});