const equipa_id = 2


// Carrega os países no select de nacionalidade do perfil.
function getPaises(){
    $.ajax({
        url: `${url}paises`,
        method: 'GET'
    })

    .done(function(paises){
        let html = '<option value="" selected disabled>Selecione uma nacionalidade</option>';

        let opcoes = '';

        paises.forEach(function(pais){
            html += `<option value="${pais.id}" data-logo="${pais.logo_url || ''}">${pais.desc}</option>`;
            opcoes += `
                <button type="button" class="nationality-option" data-value="${pais.id}" data-logo="${pais.logo_url || ''}">
                    ${pais.logo_url ? `<img src="${pais.logo_url}" alt="">` : ''}
                    <span>${pais.desc}</span>
                </button>
            `;
        });

        $('#detalhe-nacionalidade').html(html);
        $('#detalhe-nacionalidade-lista').html(opcoes);
        actualizarBandeiraNacionalidade();

        // Seleciona a nacionalidade do jogador quando o card já estiver aberto.
        let nacionalidade = $('#jogadores-plantel tr.is-selected').attr('data-nacionalidade');

        if(nacionalidade){
            $('#detalhe-nacionalidade').val(nacionalidade);
            actualizarBandeiraNacionalidade();
        }
    })

    .fail(function(erro){
        console.log('Erro ao carregar países:', erro);
    });
}


// Atualiza a bandeira ao lado do select de nacionalidade.
function actualizarBandeiraNacionalidade(){
    let pais = $('#detalhe-nacionalidade option:selected');
    let logo = pais.attr('data-logo');

    $('#detalhe-nacionalidade-nome').text(pais.text().trim() || 'Selecione uma nacionalidade');
    $('#detalhe-nacionalidade-lista .nationality-option').removeClass('is-selected');
    $('#detalhe-nacionalidade-lista .nationality-option[data-value="' + pais.val() + '"]').addClass('is-selected');

    if(logo){
        $('#detalhe-nacionalidade-logo').attr('src', logo).removeAttr('hidden');
    }else{
        $('#detalhe-nacionalidade-logo').attr('hidden', true).removeAttr('src');
    }
}


// Carrega os jogadores da equipa e cria as linhas clicáveis da tabela.
function getJogadores(){
    $.ajax({
        url: `${url}jogadores/equipa/${equipa_id}`,
        method: 'GET',
    })

    .done(function(jogadores) {
        let numJogadores = `<strong>${jogadores.length}</strong><span>Jogadores</span>`
        $('#allJogadores').html(numJogadores)

        let tabela = ''
        // Os dados são colocados como data-* na linha para alimentar o card lateral.
        for (let jogador of jogadores){
            tabela += `
            <tr class="jogador-linha"
                data-id="${jogador.id || ''}"
                data-primeiro-nome="${jogador.primeiro_nome || ''}"
                data-apelido="${jogador.apelido || ''}"
                data-nascimento="${jogador.data_nascimento || ''}"
                data-altura="${jogador.altura_cm || ''}"
                data-peso="${jogador.peso_kg || ''}"
                data-camisola="${jogador.numero_camisola || ''}"
                data-nacionalidade="${jogador.nacionalidade || ''}"
                data-posicao="${jogador.posicao || ''}">
                <td>${jogador.numero_camisola}</td>
                <td>${jogador.primeiro_nome} ${jogador.apelido}</td>
                <td>${jogador.posicao}</td>
                <td>${calculaIdade(jogador.data_nascimento)}</td>
                <td>${jogador.altura_cm}cm</td>
                <td>${jogador.peso_kg}kg</td>
                <td>${jogador.jogos || ''}</td>
                <td>${jogador.golos || ''}</td>
                <td>${jogador.estado || ''}</td>
                <td>•••</td>
            </tr>
        `
        }
        

        $('#jogadores-plantel').html(tabela)
    })

    .fail(function(erro) {
        console.log('Erro ao criar equipa:', erro.responseJSON);
    });
}

function editarJogador(){
    let primeiro_nome = $('#detalhe-primeiro-nome').val()
    let apelido = $('#detalhe-apelido').val()
    let data_nascimento = $('#detalhe-nascimento').val()
    let altura_cm = Number($('#detalhe-altura').val())
    let peso_kg = Number($('#detalhe-peso').val())
    let numero_camisola = $('#detalhe-camisola').val()
    let nacionalidade = $('#detalhe-nacionalidade').val()

    let foto_url = ''

    let parametrosUrl = new URLSearchParams(window.location.search);
    let jogadorId = parametrosUrl.get('jogador');

    $.ajax({
        url: `${url}plantel/jogador/${jogadorId}`,
        method: 'PUT',
        contentType: 'application/json',
        data: JSON.stringify({
            primeiro_nome,
            apelido,
            nacionalidade: Number(nacionalidade),
            data_nascimento,
            altura_cm,
            peso_kg,
            foto_url,
            numero_camisola: numero_camisola ? Number(numero_camisola) : null
        })
    })
    .done(function(obj) {
        alert('Sucesso!')
        getJogadores()
    })
    .fail(function(erro) {
        console.log('Erro ao atualizar jogador:', erro.responseJSON);
    });
}

function getPosicoes(){
    $.ajax({
        url: `${url}jogadores/equipa/${equipa_id}`,
        method: 'GET',
    })

    .done(function(jogadores) {
        let numJogadores = `<strong>${jogadores.length}</strong><span>Jogadores</span>`
        $('#allJogadores').html(numJogadores)

        let tabela = ''
        // Os dados são colocados como data-* na linha para alimentar o card lateral.
        for (let jogador of jogadores){
            tabela += `
            <tr class="jogador-linha"
                data-id="${jogador.id || ''}"
                data-primeiro-nome="${jogador.primeiro_nome || ''}"
                data-apelido="${jogador.apelido || ''}"
                data-nascimento="${jogador.data_nascimento || ''}"
                data-altura="${jogador.altura_cm || ''}"
                data-peso="${jogador.peso_kg || ''}"
                data-camisola="${jogador.numero_camisola || ''}"
                data-nacionalidade="${jogador.nacionalidade || ''}"
                data-posicao="${jogador.posicao || ''}">
                <td>${jogador.numero_camisola}</td>
                <td>${jogador.primeiro_nome} ${jogador.apelido}</td>
                <td>${jogador.posicao}</td>
                <td>${calculaIdade(jogador.data_nascimento)}</td>
                <td>${jogador.altura_cm}cm</td>
                <td>${jogador.peso_kg}kg</td>
                <td>${jogador.jogos || ''}</td>
                <td>${jogador.golos || ''}</td>
                <td>${jogador.estado || ''}</td>
                <td>•••</td>
            </tr>
        `
        }
        

        $('#jogadores-plantel').html(tabela)
    })

    .fail(function(erro) {
        console.log('Erro ao criar equipa:', erro.responseJSON);
    });
}

function calculaIdade(data_nascimento){
    return new Date().getFullYear() - new Date(data_nascimento).getFullYear() - (new Date() < new Date(new Date().getFullYear(), new Date(data_nascimento).getMonth(), new Date(data_nascimento).getDate()) ? 1 : 0)
}

$(function (){
    getPaises()
    getJogadores()

    // Abre/fecha a lista personalizada de nacionalidades.
    $('#detalhe-nacionalidade-picker').on('click', function(){
        let opcoes = $('#detalhe-nacionalidade-options');
        let aberto = opcoes.prop('hidden');

        opcoes.prop('hidden', !aberto);
        $(this).attr('aria-expanded', String(aberto));

        if(aberto){
            $('#detalhe-nacionalidade-pesquisa').val('').trigger('input').trigger('focus');
        }
    });

    // Filtra os países pela pesquisa dentro do controlo.
    $('#detalhe-nacionalidade-pesquisa').on('input', function(){
        let pesquisa = $(this).val().toLowerCase().trim();

        $('#detalhe-nacionalidade-lista .nationality-option').each(function(){
            let nome = $(this).find('span').text().toLowerCase();
            $(this).toggle(nome.includes(pesquisa));
        });
    });

    // Seleciona uma nacionalidade na lista visual.
    $('#detalhe-nacionalidade-lista').on('click', '.nationality-option', function(){
        let id = $(this).attr('data-value');

        $('#detalhe-nacionalidade').val(id).trigger('change');
        $('#detalhe-nacionalidade-options').attr('hidden', true);
        $('#detalhe-nacionalidade-picker').attr('aria-expanded', 'false');
    });

    // Atualiza a bandeira quando se muda de nacionalidade.
    $('#detalhe-nacionalidade').on('change', actualizarBandeiraNacionalidade);

    // Se o URL já tiver um jogador, restaura a seleção depois da tabela ser carregada.
    $(document).on('ajaxComplete', function (event, request, settings) {
        if(!settings.url || settings.url.indexOf('jogadores/equipa') == -1){
            return;
        }

        let jogadorId = new URL(window.location.href).searchParams.get('jogador');

        if(jogadorId){
            let linha = $('#jogadores-plantel .jogador-linha[data-id="' + jogadorId + '"]');

            if(linha.length){
                linha.trigger('click');
            }
        }
    });

    // Quando se clica numa linha da tabela, abre o card lateral do jogador.
    $('#jogadores-plantel').on('click', '.jogador-linha', function () {
        let linha = $(this);

        // Clicar novamente no jogador selecionado remove a seleção e fecha o card.
        if(linha.hasClass('is-selected')){
            linha.removeClass('is-selected');
            $('#jogador-detalhes').prop('hidden', true);

            // Remove o jogador da query string ao desselecionar.
            let urlAtual = new URL(window.location.href);
            urlAtual.searchParams.delete('jogador');
            window.history.replaceState({}, '', urlAtual);
            return;
        }

        $('#jogadores-plantel tr').removeClass('is-selected');
        linha.addClass('is-selected');

        let primeiroNome = linha.attr('data-primeiro-nome');
        let apelido = linha.attr('data-apelido');
        let posicao = linha.attr('data-posicao');

        $('#detalhe-nome').text(primeiroNome + ' ' + apelido);
        $('#detalhe-posicao').text(posicao);
        $('#detalhe-primeiro-nome').val(primeiroNome);
        $('#detalhe-apelido').val(apelido);
        $('#detalhe-nascimento').val(linha.attr('data-nascimento'));
        $('#detalhe-altura').val(linha.attr('data-altura'));
        $('#detalhe-peso').val(linha.attr('data-peso'));
        $('#detalhe-camisola').val(linha.attr('data-camisola'));
        $('#detalhe-nacionalidade').val(linha.attr('data-nacionalidade') || '');
        actualizarBandeiraNacionalidade();

        $('#jogador-detalhes').prop('hidden', false);

        // Adiciona o ID do jogador à query string ao selecionar.
        let urlAtual = new URL(window.location.href);
        urlAtual.searchParams.set('jogador', linha.attr('data-id'));
        window.history.replaceState({}, '', urlAtual);
    });

    // Troca o conteúdo dos quatro menus do card lateral.
    $('.player-detail-tab').on('click', function () {
        let tab = $(this).attr('data-tab');

        $('.player-detail-tab').removeClass('is-active');
        $(this).addClass('is-active');

        $('.player-detail-tab-content').prop('hidden', true);
        $('.player-detail-tab-content[data-content="' + tab + '"]').prop('hidden', false);
    });
})