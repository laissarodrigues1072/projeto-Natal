// 1. CAPTURA DOS ELEMENTOS DO DOM
const form = document.getElementById('formulario-endereco');
const btnBuscar = document.getElementById('botao-buscar');
const campoCep = document.getElementById('campo-cep');
const mensagemStatus = document.getElementById('mensagem-status');
const campoLogradouro = document.getElementById('campo-logradouro');
const campoBairro = document.getElementById('campo-bairro');
const campoCidade = document.getElementById('campo-cidade');
const campoEstado = document.getElementById('campo-estado');
const campoNumero = document.getElementById('campo-numero');

// 2. BUSCA DE CEP AO CLICAR NO BOTÃO "BUSCAR"
btnBuscar.addEventListener('click', async () => {
    mensagemStatus.textContent = '';
    mensagemStatus.className = 'mensagem';

    // Sanitização do CEP
    const cepLimpo = campoCep.value.replace(/\D/g, '');

    if (cepLimpo.length !== 8) {
        exibirMensagem('O CEP informado deve conter exatamente 8 dígitos.', 'erro');
        limparCamposEndereco();
        return;
    }

    const url = `https://viacep.com.br/ws/${cepLimpo}/json/`;

    try {
        exibirMensagem('Consultando CEP nos servidores...', 'carregando');

        const resposta = await fetch(url);
        const dados = await resposta.json();

        if (dados.erro) {
            exibirMensagem('CEP não encontrado na base de dados nacional.', 'erro');
            limparCamposEndereco();
            return;
        }

        campoLogradouro.value = dados.logradouro;
        campoBairro.value = dados.bairro;
        campoCidade.value = dados.localidade;
        campoEstado.value = dados.uf;

        mensagemStatus.textContent = '';
        campoNumero.focus();

    } catch (erro) {
        console.error('Falha de conexão com a API:', erro);
        exibirMensagem('Falha de conexão ao buscar o CEP. Verifique sua rede.', 'erro');
        limparCamposEndereco();
    }
});

// 3. CONCLUIR CADASTRO AO CLICAR EM "CONCLUIR CADASTRO"
form.addEventListener('submit', (evento) => {
    evento.preventDefault();

    // Garante que o usuário buscou um endereço válido antes de concluir
    if (!campoLogradouro.value) {
        exibirMensagem('Por favor, clique em "Buscar" para preencher o endereço antes de concluir.', 'erro');
        return;
    }

    alert('Cadastro concluído com sucesso!');
    form.reset();
    mensagemStatus.textContent = '';
});

function limparCamposEndereco() {
    campoLogradouro.value = '';
    campoBairro.value = '';
    campoCidade.value = '';
    campoEstado.value = '';
}

function exibirMensagem(texto, tipo) {
    mensagemStatus.textContent = texto;
    mensagemStatus.className = `mensagem ${tipo}`;
}
