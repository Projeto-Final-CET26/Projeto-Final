let url = 'http://127.0.0.1:8000'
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
let desporto = 'futebol';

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

const jogo_id = 4
const desporto_id = 2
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
  resultados.prop('hidden', false).empty().append(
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
      resultados.empty()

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
  resultados.prop('hidden', false).empty().append(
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

      resultados.empty()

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
  const lista = $('<div>', {
    class: 'submetric-list',
    role: 'group',
    'aria-label': 'Submétricas da métrica selecionada',
    'aria-live': 'polite'
  }).append(
    $('<p>', { class: 'metric-list-message', role: 'status' })
      .text('A carregar submétricas...')
  )
  resultados.append(lista)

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
            .text('Não foi possível carregar as submétricas.')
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
            .text('Não foi possível carregar as submétricas.')
        )
      }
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
    }
  })
}

function atualizarSecaoRegistoMetrica() {
  if (!metricaSelecionada) {
    $('#registoMetricaSection').prop('hidden', true)
    return
  }

  $('#metricaSelecionada').text(metricaSelecionada.descricao)
  
  if (submetricaSelecionada) {
    $('#submetricaSelecionada').show()
    $('#submetricaNome').text(submetricaSelecionada.descricao)
  } else {
    $('#submetricaSelecionada').hide()
  }

  const tempoAtual = obterSegundosDecorridos()
  $('#tempoRegisto').text(formatarMmSs(tempoAtual))
  
  $('#registoMetricaSection').prop('hidden', false)
}

function registarMetrica(sucesso) {
  if (!metricaSelecionada || !posicaoSelecionadaId) {
    mostrarMensagemRegisto('Selecione um jogador e uma métrica', false)
    return
  }

  // Desabilitar botões e mostrar loading
  $('#btnSucesso, #btnInsucesso, #btnNA').prop('disabled', true).addClass('btn-loading')
  
  const jogo_id = 4
  const desporto_id = 2
  const equipa_id = 1
  const periodo_atual = periodo || 1
  const tempo_segundos = obterSegundosDecorridos()
  
  const jogadorSelecionadoTexto = $('#jogadorSelecionado').text()
  const numeroJogador = parseInt(jogadorSelecionadoTexto.match(/#(\d+)/)?.[1])
  
  if (!numeroJogador) {
    mostrarMensagemRegisto('Erro ao obter o número do jogador', false)
    $('#btnSucesso, #btnInsucesso, #btnNA').prop('disabled', false).removeClass('btn-loading')
    return
  }

  let sucessoValor = 'N/A'
  if (sucesso === true) {
    sucessoValor = 'S'
  } else if (sucesso === false) {
    sucessoValor = 'N'
  }

  const payload = {
    jogo_id: jogo_id,
    jogador_id: numeroJogador,
    equipa_id: equipa_id,
    metrica_id: metricaSelecionada.id,
    periodo: periodo_atual,
    tempo_segundos: tempo_segundos,
    sucesso: sucessoValor,
    tem_posicao: 'S',
    obs: null,
    submetrica_id: submetricaSelecionada?.id || null
  }

  $.ajax({
    type: 'POST',
    url: url + '/metricas/registo',
    contentType: 'application/json',
    data: JSON.stringify(payload),
    success: function (data) {
      let mensagem = `Métrica "${metricaSelecionada.descricao}" registada com sucesso`
      if (submetricaSelecionada) {
        mensagem += ` › ${submetricaSelecionada.descricao}`
      }
      mensagem += ` às ${formatarMmSs(tempo_segundos)}`
      
      mostrarMensagemRegisto(mensagem, true)
      
      // Reabilitar botões
      $('#btnSucesso, #btnInsucesso, #btnNA').prop('disabled', false).removeClass('btn-loading')
      
      // Atualizar histórico
      carregarHistorico()
      
      setTimeout(() => {
        metricaSelecionada = null
        submetricaSelecionada = null
        $('.metric-chip').attr('aria-pressed', 'false')
        $('.submetric-chip').attr('aria-pressed', 'false')
        $('.submetric-list').remove()
        pedidoSubmetricasAtual++
        $('#registoMetricaSection').prop('hidden', true)
      }, 2000)
    },
    error: function (xhr, status, error) {
      let mensagemErro = 'Erro ao registar métrica'
      if (xhr.responseJSON?.detail) {
        mensagemErro = xhr.responseJSON.detail
      }
      mostrarMensagemRegisto(mensagemErro, false)
      
      // Reabilitar botões
      $('#btnSucesso, #btnInsucesso, #btnNA').prop('disabled', false).removeClass('btn-loading')
    }
  })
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

function carregarHistorico() {
  const jogo_id = 4 // ID fixo do jogo para esta demonstração
  
  $.ajax({
    type: 'GET',
    url: url + `/metricas/registo/jogo/${jogo_id}`,
    success: function (data) {
      exibirHistorico(data)
    },
    error: function (xhr, status, error) {
      const $lista = $('#listaHistorico')
      $lista.html('<p class="history-message error">Erro ao carregar histórico</p>')
    }
  })
}

function exibirHistorico(registos) {
  const $lista = $('#listaHistorico')
  
  if (!registos || registos.length === 0) {
    $lista.html('<p class="history-message">Nenhum registo ainda</p>')
    return
  }
  
  let html = ''
  registos.forEach(registo => {
    const statusClass = registo.sucesso === 'S' ? 'sucesso' : (registo.sucesso === 'N' ? 'insucesso' : 'na')
    const statusText = registo.sucesso === 'S' ? '✓ Sucesso' : (registo.sucesso === 'N' ? '✗ Insucesso' : '◯ N/A')
    const tempo = formatarMmSs(registo.tempo_segundos)
    
    html += `
      <div class="history-item" data-registo-id="${registo.id}">
        <div class="history-time">${tempo}</div>
        <div class="history-content">
          <strong>Jogador #${registo.jogador_id}</strong>
          <small>Período ${registo.periodo}</small>
        </div>
        <div class="history-status ${statusClass}">${statusText}</div>
        <div class="history-actions">
          <button type="button" class="btn-history-action edit" title="Editar" onclick="editarRegisto(${registo.id})">✏️</button>
          <button type="button" class="btn-history-action delete" title="Deletar" onclick="deletarRegisto(${registo.id})">🗑️</button>
        </div>
      </div>
    `
  })
  
  $lista.html(html)
}

function editarRegisto(registoId) {
  // Buscar dados do registo
  $.ajax({
    type: 'GET',
    url: url + `/metricas/registo/jogo/4`,
    success: function (data) {
      const registo = data.find(r => r.id === registoId)
      if (!registo) {
        alert('Registo não encontrado')
        return
      }
      
      // Preencher modal com informações
      $('#editJogadorInfo').text(`Jogador #${registo.jogador_id}`)
      $('#editPeriodoInfo').text(`Período ${registo.periodo}`)
      $('#editTempoInfo').text(formatarMmSs(registo.tempo_segundos))
      
      // Limpar seleção anterior
      $('.btn-edit-status').removeClass('selected')
      
      // Selecionar status atual
      if (registo.sucesso === 'S') {
        $('#btnEditSucesso').addClass('selected')
      } else if (registo.sucesso === 'N') {
        $('#btnEditInsucesso').addClass('selected')
      } else {
        $('#btnEditNA').addClass('selected')
      }
      
      // Guardar ID do registo para usar em guardarEdicao()
      window.registoEmEdicao = registoId
      window.statusSelecionado = registo.sucesso
      
      // Abrir modal
      $('#modalEditarRegisto').prop('hidden', false)
    },
    error: function () {
      alert('Erro ao carregar registo')
    }
  })
}

function abrirModalEliminacao(registoId) {
  // Buscar dados do registo
  $.ajax({
    type: 'GET',
    url: url + `/metricas/registo/jogo/4`,
    success: function (data) {
      const registo = data.find(r => r.id === registoId)
      if (!registo) {
        alert('Registo não encontrado')
        return
      }
      
      // Preencher modal com informações
      $('#eliminarJogadorInfo').text(`Jogador #${registo.jogador_id}`)
      $('#eliminarPeriodoInfo').text(`Período ${registo.periodo}`)
      $('#eliminarTempoInfo').text(formatarMmSs(registo.tempo_segundos))
      
      // Mostrar resultado
      let resultadoTexto = 'N/A'
      if (registo.sucesso === 'S') {
        resultadoTexto = '✓ Sucesso'
      } else if (registo.sucesso === 'N') {
        resultadoTexto = '✗ Insucesso'
      }
      $('#eliminarResultadoInfo').text(resultadoTexto)
      
      // Guardar ID do registo para usar em confirmarEliminacao()
      window.registoParaEliminar = registoId
      
      // Abrir modal
      $('#modalEliminarRegisto').prop('hidden', false)
    },
    error: function () {
      alert('Erro ao carregar registo')
    }
  })
}

function confirmarEliminacao() {
  const registoId = window.registoParaEliminar
  if (!registoId) {
    alert('Erro: ID do registo não disponível')
    return
  }
  
  $.ajax({
    type: 'DELETE',
    url: url + `/metricas/registo/${registoId}`,
    success: function () {
      $('#modalEliminarRegisto').prop('hidden', true)
      window.registoParaEliminar = null
      carregarHistorico()
    },
    error: function (xhr, status, error) {
      alert('Erro ao deletar registo')
    }
  })
}

function deletarRegisto(registoId) {
  abrirModalEliminacao(registoId)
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

    if (!chip.hasClass('metric-chip')) return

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

  $('.actions-sidebar').on('click', '.submetric-chip', function () {
    const chip = $(this)
    const selecionado = chip.attr('aria-pressed') === 'true'
    chip.attr('aria-pressed', String(!selecionado))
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

  $('.actions-sidebar').on('click', '.submetric-chip', function () {
    const chip = $(this)
    const selecionado = chip.attr('aria-pressed') === 'true'
    chip.attr('aria-pressed', String(!selecionado))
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

  $('#btnSucesso').on('click', function () {
    registarMetrica(true)
  })

  $('#btnInsucesso').on('click', function () {
    registarMetrica(false)
  })

  $('#btnNA').on('click', function () {
    registarMetrica(null)
  })

  // Event listeners para modal de edição
  $('.btn-edit-status').on('click', function () {
    $('.btn-edit-status').removeClass('selected')
    $(this).addClass('selected')
    window.statusSelecionado = $(this).data('status')
  })

  $('#btnFecharModal, #btnCancelarEdicao').on('click', function () {
    $('#modalEditarRegisto').prop('hidden', true)
    window.registoEmEdicao = null
    window.statusSelecionado = null
  })

  $('#btnGuardarEdicao').on('click', function () {
    if (!window.registoEmEdicao || !window.statusSelecionado) {
      alert('Erro: dados inválidos')
      return
    }

    const statusMap = {
      'S': 'S',
      'N': 'N',
      'N/A': 'N/A'
    }

    // Buscar dados completos do registo para enviar tudo (PUT requer todos os campos)
    $.ajax({
      type: 'GET',
      url: url + `/metricas/registo/jogo/4`,
      success: function (data) {
        const registo = data.find(r => r.id === window.registoEmEdicao)
        if (!registo) {
          alert('Registo não encontrado')
          return
        }

        // Preparar dados completos com o novo status
        const dadosAtualizados = {
          jogador_id: registo.jogador_id,
          equipa_id: registo.equipa_id,
          jogo_id: registo.jogo_id,
          metrica_id: registo.metrica_id,
          periodo: registo.periodo,
          tempo_segundos: registo.tempo_segundos,
          sucesso: statusMap[window.statusSelecionado] || window.statusSelecionado,
          tem_posicao: registo.tem_posicao,
          obs: registo.obs,
          submetrica_id: registo.submetrica_id
        }

        $.ajax({
          type: 'PUT',
          url: url + `/metricas/registo/${window.registoEmEdicao}`,
          contentType: 'application/json',
          data: JSON.stringify(dadosAtualizados),
          success: function () {
            $('#modalEditarRegisto').prop('hidden', true)
            window.registoEmEdicao = null
            window.statusSelecionado = null
            carregarHistorico()
          },
          error: function (xhr) {
            console.error('Erro:', xhr)
            alert('Erro ao guardar alterações')
          }
        })
      },
      error: function () {
        alert('Erro ao carregar dados do registo')
      }
    })
  })

  // Carregar histórico quando a página carrega
  carregarHistorico()

  // Atualizar histórico ao clicar no botão de refresh
  $('#btnAtualizarHistorico').on('click', function () {
    carregarHistorico()
  })

  // Event listeners para o modal de eliminação
  $('#btnFecharModalEliminar, #btnCancelarEliminacao').on('click', function () {
    $('#modalEliminarRegisto').prop('hidden', true)
    window.registoParaEliminar = null
  })

  $('#btnConfirmarEliminacao').on('click', function () {
    confirmarEliminacao()
  })
});