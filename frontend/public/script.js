
document.addEventListener('DOMContentLoaded', () => {

    const form = document.getElementById('form-agendamento');
    const prestadorSelect = document.getElementById('prestador');
    const dataInput = document.getElementById('data');
    const temaSugeridoContainer = document.getElementById('tema-sugerido-container');
    const temaSugeridoTexto = document.getElementById('tema-sugerido-texto');
    const listaFestas = document.getElementById('lista-festas');
    const saudacaoContainer = document.getElementById('saudacao');

    // Mesma lógica de temas do backend para feedback instantâneo ao usuário
    const TEMAS_POR_DIA_JS = {
        0: "Caça ao Tesouro na Selva (Domingo)", // getDay() considera Domingo como 0
        1: "Festa do Pijama Monstruosa (Segunda)",
        2: "Aventura Pirata (Terça)",
        3: "Exploradores do Espaço (Quarta)",
        4: "Oficina de Super-Heróis (Quinta)",
        5: "Baile das Princesas e Príncipes (Sexta)",
        6: "Viagem ao Mundo dos Dinossauros (Sábado)",
    };

    // --- Funções de Negócio e UI ---

    function exibirSaudacaoManaus() {
        const agora = new Date();
        // Converte a hora local para UTC e depois aplica o offset de Manaus (GMT-4)
        const horaManaus = new Date(agora.getTime() + (agora.getTimezoneOffset() * 60000) + (-4 * 3600000));
        const hora = horaManaus.getHours();

        let saudacao;
        if (hora >= 5 && hora < 12) {
            saudacao = 'Bom dia, Manaus! ☀️ Vamos planejar uma festa incrível?';
        } else if (hora >= 12 && hora < 18) {
            saudacao = 'Boa tarde, Manaus! 🌤️ Hora de organizar os detalhes.';
        } else {
            saudacao = 'Boa noite, Manaus! 🌙 Planejando sonhos para amanhã.';
        }
        saudacaoContainer.textContent = saudacao;
    }

    // --- Funções de Carregamento de Dados ---
    
    async function fetchPrestadores() {
        try {
            const response = await fetch('/api/prestadores');
            const prestadores = await response.json();

            prestadorSelect.innerHTML = '<option value="">Selecione um prestador</option>'; // Limpa e adiciona a opção padrão
            prestadores.forEach(p => {
                const option = document.createElement('option');
                option.value = p.id;
                option.textContent = p.nome;
                prestadorSelect.appendChild(option);
            });
        } catch (error) {
            console.error('Erro ao buscar prestadores:', error);
            prestadorSelect.innerHTML = '<option value="">Erro ao carregar</option>';
        }
    }

    async function fetchFestas() {
        try {
            const response = await fetch('/api/festas');
            const festas = await response.json();
            
            listaFestas.innerHTML = ''; // Limpa a lista
            if (festas.length === 0) {
                listaFestas.innerHTML = '<li class="list-group-item">Nenhuma festa agendada ainda.</li>';
                return;
            }

            festas.forEach(festa => {
                const li = document.createElement('li');
                li.className = 'list-group-item'; // Classe base

                let nomePrestadorHTML = `<strong>${festa.prestador.nome}</strong>`;

                // Lógica de diferenciação para o prestador VIP
                if (festa.prestador.nome === 'Mimos da Ayla') {
                    li.classList.add('card-vip'); // Adiciona a classe VIP
                    nomePrestadorHTML += ' ⭐'; // Adiciona o ícone de estrela
                }

                // Formata a data para o padrão brasileiro
                const dataFormatada = new Date(festa.data + 'T00:00:00').toLocaleDateString('pt-BR');
                
                li.innerHTML = `
                    <div>
                        <h6 class="mb-1">${festa.tema}</h6>
                        <small class="text-muted">com ${nomePrestadorHTML}</small>
                    </div>
                    <span>${dataFormatada}</span>
                `;
                listaFestas.appendChild(li);
            });
        } catch (error) {
            console.error('Erro ao buscar festas:', error);
            listaFestas.innerHTML = '<li class="list-group-item">Erro ao carregar festas.</li>';
        }
    }

    // --- Event Listeners ---

    dataInput.addEventListener('input', () => {
        const dataValue = dataInput.value;
        if (dataValue) {
            // O construtor new Date() com string 'YYYY-MM-DD' pode ter problemas de fuso. 
            // Adicionar 'T00:00:00' trata a data como local.
            const dataObj = new Date(dataValue + 'T00:00:00');
            const diaDaSemana = dataObj.getDay(); // Domingo = 0, Sábado = 6
            const tema = TEMAS_POR_DIA_JS[diaDaSemana] || "Tema Livre";
            
            temaSugeridoTexto.textContent = tema;
            temaSugeridoContainer.style.display = 'block';
        } else {
            temaSugeridoContainer.style.display = 'none';
        }
    });

    form.addEventListener('submit', async (event) => {
        event.preventDefault(); // Impede o recarregamento da página

        const agendamento = {
            prestador_id: prestadorSelect.value,
            data: dataInput.value
        };

        try {
            const response = await fetch('/api/festas', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(agendamento)
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.erro || 'Erro ao agendar festa.');
            }

            // Sucesso!
            form.reset(); // Limpa o formulário
            temaSugeridoContainer.style.display = 'none'; // Esconde o tema
            await fetchFestas(); // Atualiza a lista de festas

        } catch (error) {
            console.error('Erro no agendamento:', error);
            alert(error.message);
        }
    });

    // --- Carga Inicial ---
    exibirSaudacaoManaus();
    fetchPrestadores();
    fetchFestas();
});
