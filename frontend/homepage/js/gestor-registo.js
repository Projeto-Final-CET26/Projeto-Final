let url = 'http://127.0.0.1:8000';
let selecaoPendente = null; // { ligaId, equipaId, equipaNome }
let debounceTimer = null;

function validarGestor() {}
function validarModalidade() {}

// Carrega países da API e alimenta tanto o seletor da página como o do modal.
function getPaises() {
    $.ajax({
        url: url + '/paises',
        method: 'GET',
        success: function (paises) {
            let html = '';
            let opcoes = '';

            paises.forEach(function (pais) {
                html += `<option value="${pais.id}" data-logo="${pais.logo_url || ''}">${pais.desc}</option>`;
                opcoes += `
                    <button type="button" role="option" class="country-option" data-value="${pais.id}">
                        ${pais.logo_url ? `<img src="${pais.logo_url}" alt="">` : ''}
                        <span>${pais.desc}</span>
                    </button>
                `;
            });

            $('#pais').html(html);
            $('#pais-opcoes-lista').html(opcoes);

            // O modal tem o seu próprio select escondido e a sua própria lista visual.
            // Os mesmos dados da API são usados para os alimentar, mas ficam independentes
            // dos controis de país e liga da página principal.
            let modalHtml = '';
            let modalOpcoes = '';
            paises.forEach(function (pais) {
                // Option real: guarda o ID e o logo para a lógica de seleção do modal.
                modalHtml += `<option value="${pais.id}" data-logo="${pais.logo_url || ''}">${pais.desc}</option>`;

                // Opção visual: mostra a bandeira e o nome numa lista pesquisável.
                modalOpcoes += `
                    <button type="button" role="option" class="country-option" data-value="${pais.id}">
                        ${pais.logo_url ? `<img src="${pais.logo_url}" alt="">` : ''}
                        <span>${pais.desc}</span>
                    </button>
                `;
            });

            // Coloca os options no select oculto e os botões na lista personalizada.
            $('#equipa-modal-pais').html(modalHtml);
            $('#equipa-modal-pais-opcoes-lista').html(modalOpcoes);

            let dados = JSON.parse(sessionStorage.getItem('gestorOnboardingData') || '{}');
            $('#pais').val(dados.pais || 142);

            actualizarLogoPais();
            getLigas();
        },
        error: function (erro) {
            console.log('Erro ao carregar países:', erro);
        }
    });
}

// Atualiza o texto e a bandeira do país selecionado na página principal.
function actualizarLogoPais() {
    let pais = $('#pais option:selected');
    let logo = pais.attr('data-logo');

    $('#pais-nome').text(pais.text().trim());

    if (logo) {
        $('#pais-logo').attr('src', logo).removeAttr('hidden');
    } else {
        $('#pais-logo').attr('hidden', true);
    }

    $('#pais-options .country-option').removeClass('is-selected');
    $('#pais-options .country-option[data-value="' + pais.val() + '"]').addClass('is-selected');
}

// Carrega as ligas associadas ao país selecionado.
function getLigas() {
    let pais_id = $('#pais').val();

    $.ajax({
        url: url + '/ligas/pais/' + pais_id,
        method: 'GET',
        success: function (ligas) {
            let html = ligas.map(liga => `<option value="${liga.id}">${liga.desc}</option>`).join('');

            $('#liga').removeClass('league-empty').html(html);

            if (selecaoPendente && selecaoPendente.ligaId) {
                $('#liga').val(String(selecaoPendente.ligaId));
            }

            getEquipas();
        },
        error: function (erro) {
            let html = '';
            if (erro.status == 404) {
                html = `<option value="" class="league-empty-option" selected disabled>Sem ligas disponíveis</option>`;
            }
            $('#liga').toggleClass('league-empty', erro.status == 404).html(html);
            $('#equipas').html('');
            selecaoPendente = null;
        }
    });
}

// Carrega as equipas da liga atual e atualiza o seletor personalizado.
function getEquipas() {
    let liga_id = $('#liga').val();
    let pesquisa = $('#teamSearch').val();

    if (!liga_id) {
        $('#equipas').html('');
        return;
    }

    $.ajax({
        url: url + '/equipas/liga/' + liga_id,
        method: 'GET',
        data: { pesquisa: pesquisa },
        success: function (equipas) {
            let html = equipas.map(equipa => `
                <button type="button" class="country-option" data-value="${equipa.id}">
                    <span>${equipa.nome}</span>
                </button>
            `).join('');

            $('#team-opcoes-lista').html(html);

            if (equipas.length > 0) {
                $('#equipas').html(equipas.map(e => `<option value="${e.id}">${e.nome}</option>`).join(''));

                if (selecaoPendente && selecaoPendente.equipaId) {
                    const targetId = String(selecaoPendente.equipaId);
                    if ($('#equipas option[value="' + targetId + '"]').length === 0) {
                        $('#equipas').append(`<option value="${targetId}">${selecaoPendente.equipaNome}</option>`);
                    }
                    $('#equipas').val(targetId);
                    $('#team-nome').text(selecaoPendente.equipaNome);
                    selecaoPendente = null;
                } else {
                    $('#equipas').val(equipas[0].id);
                    $('#team-nome').text(equipas[0].nome);
                }
            } else {
                if (selecaoPendente && selecaoPendente.equipaId) {
                    const targetId = String(selecaoPendente.equipaId);
                    $('#equipas').html(`<option value="${targetId}">${selecaoPendente.equipaNome}</option>`).val(targetId);
                    $('#team-nome').text(selecaoPendente.equipaNome);
                    selecaoPendente = null;
                } else {
                    $('#team-nome').text('Não existem equipas associadas');
                    $('#equipas').html('');
                }
            }
        },
        error: function (erro) {
            $('#equipas').html('');
            $('#team-opcoes-lista').html('');
            selecaoPendente = null;
            console.log('Erro ao pesquisar equipas:', erro);
        }
    });
}

// Pesquisa equipas em várias ligas/países através do endpoint global.
function pesquisarEquipas() {
    const pesquisa = ($('#teamSearch').val() || '').trim();

    if (!pesquisa) {
        $('#team-opcoes-lista').html('');
        getEquipas();
        return;
    }

    $.ajax({
        url: url + '/pesquisar/equipas',
        method: 'GET',
        data: { nome: pesquisa },
        success: function (equipas) {
            let html = equipas.map(equipa => `
                <button type="button"
                        class="country-option search-team-option"
                        data-equipa-id="${equipa.id}"
                        data-equipa-nome="${equipa.nome}"
                        data-liga-id="${equipa.liga_id}"
                        data-pais-id="${equipa.pais_id}">
                    <span>${equipa.nome}</span>
                </button>
            `).join('');

            $('#team-opcoes-lista').html(html);
        },
        error: function (erro) {
            console.log('Erro ao pesquisar equipas:', erro.status, erro.responseText);
        }
    });
}

//Funções do modal

// Atualiza o nome e a bandeira do país selecionado no modal
function actualizarPaisModal(){
    let pais = $('#equipa-modal-pais option:selected');
    let logo = pais.attr('data-logo');

    $('#equipa-modal-pais-nome').text(pais.text().trim());

    if(logo){
        $('#equipa-modal-pais-logo').attr('src', logo).removeAttr('hidden');
    }else{
        $('#equipa-modal-pais-logo').attr('hidden', true);
    }
}


// Vai buscar as ligas do país selecionado no modal
function getLigasModal(){
    let pais_id = $('#equipa-modal-pais').val();

    $('#equipa-modal-liga').html('<option value="">A carregar ligas...</option>');

    if(!pais_id){
        $('#equipa-modal-liga').html('<option value="">Selecione uma liga</option>');
        return;
    }

    $.ajax({
        url: url + '/ligas/pais/' + pais_id,
        method: 'GET',

        success: function(ligas){
            let html = '<option value="">Selecione uma liga</option>';

            ligas.forEach(function(liga){
                html += `
                    <option value="${liga.id}">
                        ${liga.desc}
                    </option>
                `;
            });

            $('#equipa-modal-liga').html(html);
        },

        error: function(erro){
            let mensagem = erro.status == 404
                ? 'Sem ligas disponíveis'
                : 'Erro ao carregar ligas';

            $('#equipa-modal-liga').html(`
                <option value="">${mensagem}</option>
            `);
        }
    });
}

function criarEquipa() {
    let nome = $('#equipa-modal-nome').val().trim();
    let campo_id = null;
    let liga_id = $('#equipa-modal-liga').val();
    let cidade = $('#equipa-modal-cidade').val().trim();
    let ano_fundacao = $('#equipa-modal-ano').val();


    $.ajax({
        url: `${url}/equipas`,
        method: 'POST',
        contentType: 'application/json',
        data: JSON.stringify({
            nome,
            campo_id,
            liga_id: Number(liga_id),
            desporto_id: 1,
            cidade,
            ano_fundacao,
            logo_url: null
        })
    })

    .done(function(equipa) {
        alert('Equipa criada!');

        selecaoPendente = {
            ligaId: equipa.liga_id,
            equipaId: equipa.id,
            equipaNome: equipa.nome
        };

        $('#criarEquipaModal').prop('hidden', true);

        $('#equipa-modal-nome, #equipa-modal-cidade, #equipa-modal-ano').val('');
        $('#equipa-modal-logo').val('');

        let pais_id = $('#equipa-modal-pais').val();
        $('#pais').val(pais_id).trigger('change');
    })

    .fail(function(erro) {
        console.log('Erro ao criar equipa:', erro.responseJSON);
        alert('Não foi possível criar a equipa.');
    });
}

$(document).ready(function () {
    if (!$('#pais').length) return;

    // Abre o modal de criação manual de equipa.
    $('#manualTeam').on('click', function () {
        $('#criarEquipaModal').prop('hidden', false);
    });

    // Os dois botões de fecho usam o mesmo comportamento.
    $('#fecharCriarEquipa, #cancelarCriarEquipa').on('click', function () {
        $('#criarEquipaModal').prop('hidden', true);
    });

    // Fechar também ao clicar no fundo do overlay, mas não ao clicar no próprio modal.
    $('#criarEquipaModal').on('click', function (event) {
        if ($(event.target).is('#criarEquipaModal')) {
            $('#criarEquipaModal').prop('hidden', true);
        }
    });

    // Abre/fecha a lista personalizada de países do modal.
    $('#equipa-modal-pais-picker').on('click', function () {
        let opcoes = $('#equipa-modal-pais-options');
        let aberto = opcoes.prop('hidden');
        opcoes.prop('hidden', !aberto);
        $(this).attr('aria-expanded', String(aberto));

        // Ao abrir, limpa o filtro anterior e coloca o foco no campo de pesquisa.
        if (aberto) {
            $('#equipa-modal-pais-pesquisa').val('').trigger('input').trigger('focus');
        }
    });

    // Pesquisa visual dos países do modal: esconde opções cujo nome não contém o texto.
    $('#equipa-modal-pais-pesquisa').on('input', function () {
        let pesquisa = $(this).val().toLowerCase().trim();
        $('#equipa-modal-pais-opcoes-lista .country-option').each(function () {
            let nome = $(this).find('span').text().toLowerCase();
            $(this).toggle(nome.includes(pesquisa));
        });
    });

    // Ao selecionar uma opção visual, sincroniza o respetivo select escondido.
    $('#equipa-modal-pais-opcoes-lista').on('click', '.country-option', function () {
        let id = $(this).attr('data-value');
        $('#equipa-modal-pais').val(id).trigger('change');

        // Depois da seleção, a lista fecha e o botão deixa de estar marcado como aberto.
        $('#equipa-modal-pais-options').attr('hidden', true);
        $('#equipa-modal-pais-picker').attr('aria-expanded', 'false');
    });

    // O change no select representa a seleção efetiva do país no modal.
    $('#equipa-modal-pais').on('change', function () {
        let pais = $('#equipa-modal-pais option:selected');
        let logo = pais.attr('data-logo');

        // Atualiza o nome mostrado no botão personalizado.
        $('#equipa-modal-pais-nome').text(pais.text().trim());

        // Atualiza a bandeira, ou esconde-a caso o país não tenha logo.
        if (logo) {
            $('#equipa-modal-pais-logo').attr('src', logo).removeAttr('hidden');
        } else {
            $('#equipa-modal-pais-logo').attr('hidden', true);
        }
    });

    // Clique num país da lista visual (registado uma única vez)
    $('#pais-opcoes-lista').on('click', '.country-option', function () {
        let id = $(this).attr('data-value');
        $('#pais').val(id).trigger('change');
        $('#pais-options').attr('hidden', true);
        $('#pais-picker').attr('aria-expanded', 'false');
    });

    $('#pais').on('change', function () {
        actualizarLogoPais();

        let dados = JSON.parse(sessionStorage.getItem('gestorOnboardingData') || '{}');
        dados.pais = $(this).val();
        sessionStorage.setItem('gestorOnboardingData', JSON.stringify(dados));

        getLigas();
    });

    $('#pais-picker').on('click', function () {
        let opcoes = $('#pais-options');
        let aberto = opcoes.prop('hidden');
        opcoes.prop('hidden', !aberto);
        $(this).attr('aria-expanded', String(aberto));

        if (aberto) {
            $('#pais-pesquisa').val('');
            $('#pais-opcoes-lista .country-option').show();
            $('#pais-pesquisa').trigger('focus');
        }
    });

    $('#pais-pesquisa').on('input', function () {
        let pesquisa = $(this).val().toLowerCase().trim();
        $('#pais-opcoes-lista .country-option').each(function () {
            let nome = $(this).find('span').text().toLowerCase();
            $(this).toggle(nome.includes(pesquisa));
        });
    });

    $('#team-picker').on('click', function () {
        let opcoes = $('#team-options');
        let aberto = opcoes.prop('hidden');
        opcoes.prop('hidden', !aberto);
        $(this).attr('aria-expanded', String(aberto));

        if (aberto) {
            $('#teamSearch').trigger('focus');
        }
    });

    $('#liga').on('change', function () {
        $('#teamSearch').val('');
        $('#team-nome').text('Selecione uma equipa');
        getEquipas();
    });

    // Apenas UM listener de input para pesquisa global (com debounce).
    $('#teamSearch').on('input', function () {
        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(pesquisarEquipas, 200);
    });

    // Seleção vinda da pesquisa global (sincroniza País -> Liga -> Equipa).
    $('#team-opcoes-lista').on('click', '.search-team-option', function () {
        const equipaId = $(this).data('equipa-id');
        const equipaNome = $(this).data('equipa-nome');
        const ligaId = $(this).data('liga-id');
        const paisId = $(this).data('pais-id');

        selecaoPendente = { ligaId, equipaId, equipaNome };

        $('#teamSearch').val(equipaNome);
        $('#team-opcoes-lista').empty();
        $('#team-options').attr('hidden', true);
        $('#team-picker').attr('aria-expanded', 'false');

        if (String($('#pais').val()) !== String(paisId)) {
            $('#pais').val(paisId).trigger('change');
        } else {
            $('#liga').val(String(ligaId)).trigger('change');
        }
    });

    // Seleção normal da lista da liga atual.
    $('#team-opcoes-lista').on('click', '.country-option:not(.search-team-option)', function () {
        let id = $(this).attr('data-value');
        let nome = $(this).find('span').text();

        $('#equipas').val(id);
        $('#team-nome').text(nome);
        $('#team-options').attr('hidden', true);
        $('#team-picker').attr('aria-expanded', 'false');
    });

    // Ao abrir o modal, utiliza o país atualmente selecionado na página
    $('#manualTeam').on('click', function(){

        $('#criarEquipaModal').prop('hidden', false);

        let pais_id = $('#pais').val();

        if(pais_id){
            $('#equipa-modal-pais').val(pais_id).trigger('change');
        }
    });

    // Quando se altera o país no modal, atualiza a bandeira e as ligas
    $('#equipa-modal-pais').on('change', function(){

        actualizarPaisModal();

        getLigasModal();
    });


    // Botão para criar a equipa
    $('#criarEquipa').on('click', function(){
        criarEquipa();
    });

    $(document).on('click', function (event) {
        if (!$(event.target).closest('.country-select').length) {
            $('#pais-options, #team-options').attr('hidden', true);
            $('#pais-picker, #team-picker').attr('aria-expanded', 'false');
        }
    });

    // Inicia o fluxo: países -> ligas -> equipas.
    getPaises();
});