




let botao = document.querySelector('#botao');
botao.addEventListener('click', function (event) {
    event.preventDefault();

    let usuario = document.querySelector('#usuario').value;
    let senha = document.querySelector('#senha').value
    let senhaErrada = document.querySelector('#senhaErrada')

    // valida se os campos estão preenchidos
    if (usuario === "" || senha === "") {
        senhaErrada.innerText = "por favor, preencha todos os campos!";
        return; // para aqui se algum campo estiver vazio
    } else if (senha !== "12345678" || usuario !== "bia") {
        senhaErrada.innerText = "credenciais incorretas"
        return;
    }

    // mostra alert com o email (pode adicionar senha se quiser, mas cuidado)
    alert(`Bem-vindo(a) de volta ${usuario}!`)

    // redireciona para logado.html
    window.location.href = "logado.html";

    localStorage.setItem("nomeUsuario", usuario);


});