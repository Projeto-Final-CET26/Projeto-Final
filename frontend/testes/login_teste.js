function msgRegisto() {
    const params = new URLSearchParams(window.location.search);
    if (params.has('email')) {
        const email = params.get('email');
        $('#msg-registo').text(`Registo efetuado com sucesso para ${email}!`);
    }
}


$(function () {
    msgRegisto();
});