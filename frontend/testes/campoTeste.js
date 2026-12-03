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

function formatarMmSs(totalSegundos) {
  const segInteiros = Math.floor(totalSegundos);
  const minutos = Math.floor(segInteiros / 60);
  const segundos = segInteiros % 60;

  const mm = String(minutos).padStart(2, '0');
  const ss = String(segundos).padStart(2, '0');

  return `${mm}:${ss}`;
}

function obterSegundosDecorridos() {
  const atualMs = cronometroId ? (Date.now() - inicioTimestamp) : 0;
  return (tempoAcumuladoMs + atualMs) / 1000;
}

function atualizarCronometro() {
  const totalSegundos = obterSegundosDecorridos();
  $('#tempo').text(formatarMmSs(totalSegundos));
}

function iniciarCronometro() {
  if (cronometroId !== null) return; // já está a correr

  inicioTimestamp = Date.now();
  atualizarCronometro();
  cronometroId = setInterval(atualizarCronometro, 100); // verifica a cada 100ms, mas mostra só mm:ss inteiro
}

function pausarCronometro() {
  if (cronometroId === null) return;

  tempoAcumuladoMs += Date.now() - inicioTimestamp;
  clearInterval(cronometroId);
  cronometroId = null;
  atualizarCronometro();
}

let periodo = 0;
let desporto = 'basquetebol';

function reiniciarCronometro() {
  pausarCronometro();
  tempoAcumuladoMs = 0;
  inicioTimestamp = null;
  $('#tempo').text('00:00');
}

function atualizarTextoPeriodo() {
  const infoDesporto = DESPORTOS[desporto];
  const nomePeriodo = infoDesporto.nomes[periodo - 1] || periodo;
  $('#periodo').text(nomePeriodo);
}

function atualizarPeriodo() {
  const infoDesporto = DESPORTOS[desporto];

  // Se ainda não estamos no último período, avança para o próximo
  if (periodo < infoDesporto.periodos) {
    periodo++;

    atualizarTextoPeriodo();

    // Reinicia o relógio quando muda de período (a partir do 2º)
    if (periodo > 1) {
      reiniciarCronometro();
    }

    // Se acabámos de entrar no último período, muda logo o botão para "Terminar Análise"
    if (periodo === infoDesporto.periodos) {
      $('#btnPeriodo').text('Terminar Análise');
    }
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
    }
}

const jogo_id = 4
const listasCarregadas = { titulares: false, suplentes: false }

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
        botao.data("jogadorId", jogador.id);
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

function getMetricasByPosicao(){
  
}


$(function () {
  atualizarPeriodo();
  mostrarListaJogadores('titulares');

  $('.player-list').on('click', '.player-option', function () {
    const botao = $(this)
    const jaSelecionado = botao.attr('aria-pressed') === 'true'

    $('.player-option').removeClass('is-selected').attr('aria-pressed', 'false')

    if (jaSelecionado) {
      $('#jogadorSelecionado').text('Nenhum jogador selecionado')
      return
    }

    botao.addClass('is-selected').attr('aria-pressed', 'true')

    const numero = botao.find('.player-number').text()
    const nome = botao.find('.player-name').text()
    const posicao = botao.find('.player-position').text()
    $('#jogadorSelecionado').text('#' + numero + ' ' + nome + ' · ' + posicao)

    const jogadorId = $(this).data("jogadorId");
  })
});