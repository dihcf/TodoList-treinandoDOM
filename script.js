// Seleciona o elemento <form> do HTML
const form = document.querySelector("form");

// Seleciona a lista <ul> onde os itens serão adicionados
const ul = document.querySelector("ul");

// Cria um "template" de item da lista com elementos <li>, <span> e <button>
const liCreate = {
    li: document.createElement("li"),
    span: document.createElement("span"),
    button: document.createElement("button"),
}

// Define as classes CSS para estilização do <li>
liCreate.li.setAttribute("class","px-4 py-2 bg-white hover:bg-sky-100 hover:text-sky-900 border-b last:border-none border-gray-200 transition-all duration-300 ease-in-out flex justify-between");

// Define as classes do botão de deletar e seu texto
liCreate.button.setAttribute("class", "text-red-700 delete");
liCreate.button.textContent = "X";

// Monta a estrutura do template: adiciona <span> e <button> dentro do <li>
liCreate.li.appendChild(liCreate.span);
liCreate.li.appendChild(liCreate.button);

// Escuta o evento de envio do formulário
form.addEventListener("submit", function(event) {
    event.preventDefault(); // Impede o envio tradicional do formulário (que recarregaria a página)

    const input = form.querySelector("input"); // Pega o campo de texto do formulário
    const value = input.value.trim(); // Pega o valor do input e remove espaços em branco das extremidades

    if (value == "") return; // Se o input estiver vazio, não faz nada

    const li = liCreate.li.cloneNode(true); // Clona o template completo do <li>
    li.querySelector("span").textContent = value; // Coloca o texto digitado dentro do <span>
    ul.appendChild(li); // Adiciona o novo <li> na lista <ul>

    input.value = ""; // Limpa o campo de texto após adicionar
});

// Escuta cliques dentro da lista
ul.addEventListener("click", function(event) {
    // Verifica se o clique foi em um botão com a classe "delete"
    if (event.target.classList.contains('delete')) {
        // Confirma se o usuário quer deletar o item
        if (confirm("Deseja Deletar esse item")) {
            event.target.parentElement.remove(); // Remove o <li> que contém o botão clicado
        }
    }
});
