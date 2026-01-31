const listMassagem = document.getElementById('list-massagens');
const listClientes = document.getElementById('list-clientes');

document.addEventListener('load', getMassagens());

async function getMassagens() {
    const response = await fetch('http://localhost:3000/massagens');
    let massagens = await response.json();

    console.log(massagens)

    listMassagem.innerHTML = " ";

    massagens.forEach(massagem => {
        const li = document.createElement('li');
        li.classList = "massagens-list";
        li.dataset.id = massagem.id_massagem;

        visualizarMassagens(massagem, li);

        listMassagem.appendChild(li);
    });
}

function visualizarMassagens(massagem, container) {
    container.innerHTML = " ";

    const linha = document.createElement('ul');
    const texto = document.createElement('span');

    texto.innerHTML = `<b>${massagem.nome_cliente}</b> - Data: ${massagem.data_massagem} - Tempo: ${massagem.tempo}`
        
    linha.appendChild(texto);
    container.appendChild(linha);
};

async function getClientes() {
    const response = await fetch('http://localhost:3000/clientes');
    const clientes = await response.json();

    listClientes.innerHTML = " ";

    clientes.forEach(cliente => {
        visualizarCliente(cliente, listClientes);
    })
};

function visualizarCliente(cliente, container) {
    const ul = document.createElement('ul')
    ul.classList = "cliente-elemento";
    ul.dataset.id = cliente.id_cliente;

    const texto = document.createElement('span');
    texto.innerHTML = `<b>${cliente.nome}</b> - Quantida de massagens: ${cliente.qtd_massagem}`

    ul.appendChild(texto);
    container.appendChild(ul);
}