




let botao = document.querySelector('#botao');
botao.addEventListener('click', function (event) {
    event.preventDefault();

    let usuario = document.querySelector('#usuario').value;
    let email = document.querySelector('#email').value;
    let senha = document.querySelector('#senha').value;
    let senha2 = document.querySelector('#senha2').value;
    let credenciais = document.querySelector('#credenciais');



    if (email === "" || senha === "" || usuario === "") {
        credenciais.innerText = "por favor, preencha todos os campos!";
        return; // para aqui se algum campo estiver vazio
    }
    if (senha.length < 8) {
        credenciais.innerText = "caramba! a senha precisa ter mais de 8 dígitos";
        return;
    } else if (senha !== senha2) {
        credenciais.innerText = "as senhas não coincidem!";
        return;
    }

    alert(`Bem-vindo(a) ${usuario}! Conta criada com sucesso no email ${email}`);

    window.location.href = "logado.html";
    localStorage.setItem("nomeUsuario", usuario);


});