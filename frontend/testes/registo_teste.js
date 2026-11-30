const url_api = "http://127.0.0.1:8000/"

async function registar_teste() {
    const primeiro_nome = $('#primeiroNomeInput').val();
    const apelido = $('#apelidoInput').val();
    const email = $('#emailInput').val();
    const password = $('#passwordInput').val();
    const tipo_utilizador = parseInt($('#tipoUtilizadorSelect').val(), 10);
    const foto_url = $('#fotoUrlInput').val();

    try {
        const res = await fetch(url_api + "utilizadores", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                    primeiro_nome: primeiro_nome,
                    apelido: apelido,
                    tipo: tipo_utilizador,
                    password: password,
                    email: email,
                    foto_url: foto_url
            })
        });

        if (!res) {
            alert("Erro");
            console.log("Erro ao comunicar com API");
            return;
        }
        
        const data = await res.json();
        console.log(data);
        window.location.href = `login_teste.html?email=${data.email}`;


    }
    catch (error) {
        alert("Erro");
        console.log(error)
    }


}