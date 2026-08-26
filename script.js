// Mostra os detalhes do carro
function verCarro(nomeCarro) {

    alert(
        "Você selecionou o " +
        nomeCarro +
        "!\n\nEm breve um vendedor entrará em contato com você."
    );

}


// Botão de contato
function contato() {

    alert(
        "Olá! 🚗\n\n" +
        "Obrigado por entrar em contato com a AutoLux!\n\n" +
        "Um de nossos vendedores entrará em contato com você."
    );

}


// Mensagem no console
console.log("AutoLux carregada com sucesso!");


// Efeito no menu ao clicar
const links = document.querySelectorAll("nav a");

links.forEach(function(link) {

    link.addEventListener("click", function() {

        console.log(
            "Você acessou: " + link.textContent
        );

    });

});