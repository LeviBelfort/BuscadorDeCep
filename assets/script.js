//viacep.com.br/ws/${cep}/json/ 


const searchCep = async () => {
    const cep = document.querySelector('#cep').value
    const areaResultado = document.querySelector('.resultado')


    if (!cep) {
        areaResultado.innerHTML = 'Por favor, digite um CEP.';
        return;
    }

    areaResultado.innerHTML = 'Buscando...'

    try {
        const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);

        if (!response.ok) {
            throw new Error('Falha na requisição. Verifique o CEP digitado.');
        }

        const json = await response.json();

        if (json.erro) {
            areaResultado.innerHTML = 'CEP não encontrado.';
        }
        else {
            areaResultado.innerHTML = `
                <p><strong>CEP:</strong> ${json.cep}</p>
                <p><strong>Logradouro:</strong> ${json.logradouro}</p>
                <p><strong>Bairro:</strong> ${json.bairro}</p>
                <p><strong>Cidade:</strong> ${json.localidade} - ${json.uf}</p>
                <p><strong>Estado:</strong> ${json.estado}</p>
                <p><strong>Região:</strong> ${json.regiao}</p>
                <p><strong>DDD:</strong> ${json.ddd}</p>`
        }
    }
    catch (error) {
        console.log("Erro na busca:", error);
        areaResultado.innerHTML = 'Ocorreu um erro ao buscar o CEP.'

    }

    document.querySelector('#cep').value = ''


}

document.querySelector('#searchButton').addEventListener('click', searchCep)