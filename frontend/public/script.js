document.addEventListener('DOMContentLoaded', () => {

    const form = document.getElementById('form-agendamento');
    const prestadorSelect = document.getElementById('prestador');
    const dataInput = document.getElementById('data');
    const temaSugeridoContainer = document.getElementById('tema-sugerido-container');
    const temaSugeridoTexto = document.getElementById('tema-sugerido-texto');
    const listaFestas = document.getElementById('lista-festas');
    const saudacaoContainer = document.getElementById('saudacao');

    // Sincronizado com o Backend para feedback visual imediato
    const TEMAS_POR_DIA_JS = {
        0: "Caça ao Tesouro na Selva (Domingo)",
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
            if (!response.ok) throw new Error('Falha ao buscar prestadores');
            const prestadores = await response.json();

            prestadorSelect.innerHTML = '<option value="">Selecione um prestador</option>';
            prestadores.forEach(p => {
                const option = document.createElement('option');
                option.value = p.id;
                // Mantém o nome limpo no select, mas a lógica VIP brilha na lista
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
            if (!response.ok) throw new Error('Falha ao buscar festas');
            const festas = await response.json();
            
            listaFestas.innerHTML = '';
            if (festas.length === 0) {
                listaFestas.innerHTML = '<li class="list-group-item">Nenhuma festa agendada ainda.</li>';
                return;
            }

            festas.forEach(festa => {
                const li = document.createElement('li');
                li.className = 'list-group-item d-flex justify-content-between align-items-center';

                let nomePrestadorHTML = `<strong>${festa.prestador.nome}</strong>`;

                // Lógica VIP para Mimos da Ayla
                if (festa.prestador.nome.includes('Mimos da Ayla')) {
                    li.classList.add('card-vip');
                    nomePrestadorHTML = `<span class="badge-vip">⭐ ${festa.prestador.nome}</span>`;
                }

                const dataFormatada = new Date(festa.data + 'T00:00:00').toLocaleDateString('pt-BR');
                
                li.innerHTML = `
                    <div>
                        <h6 class="mb-0">${festa.tema}</h6>
                        <small class="text-muted">com ${nomePrestadorHTML}</small>
                    </div>
                    <span class="badge bg-primary rounded-pill">${dataFormatada}</span>
                `;
                listaFestas.appendChild(li);
            });
        } catch (error) {
            console.error('Erro ao buscar festas:', error);
            listaFestas.innerHTML = '<li class="list-group-item text-danger">Erro ao carregar festas.</li>';
        }
    }

    // --- Event Listeners ---

    dataInput.addEventListener('input', () => {
        const dataValue = dataInput.value;
        if (dataValue) {
            const dataObj = new Date(dataValue + 'T00:00:00');
            const diaDaSemana = dataObj.getDay(); 
            const tema = TEMAS_POR_DIA_JS[diaDaSemana] || "Tema Livre";
            
            temaSugeridoTexto.textContent = tema;
            temaSugeridoContainer.style.display = 'block';
        } else {
            temaSugeridoContainer.style.display = 'none';
        }
    });

    form.addEventListener('submit', async (event) => {
        event.preventDefault();

        const agendamento = {
            prestador_id: prestadorSelect.value,
            data: dataInput.value
        };

        if(!agendamento.prestador_id || !agendamento.data) {
            alert("Por favor, selecione o prestador e a data.");
            return;
        }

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

            form.reset();
            temaSugeridoContainer.style.display = 'none';
            await fetchFestas();
            alert("Festa agendada com sucesso! 🎈");

        } catch (error) {
            console.error('Erro no agendamento:', error);
            alert(error.message);
        }
    });

    // --- Inicialização ---
    exibirSaudacaoManaus();
    fetchPrestadores();
    fetchFestas();
    fetchTemas();
});

// Função Robusta para a Galeria
async function fetchTemas() {
    const galleryGrid = document.getElementById('gallery-grid');
    // Imagem de fallback caso o Unsplash falhe
    const fallbackImg = "https://images.unsplash.com/photo-1530103043960-ef38714abb15?q=80&w=500";

    try {
        const response = await fetch('/api/temas');
        if (!response.ok) throw new Error('Falha ao buscar temas');
        const temas = await response.json();

        galleryGrid.innerHTML = '';

        temas.forEach(tema => {
            const card = document.createElement('div');
            card.className = 'gallery-card';

            // Criando a imagem com tratamento de erro (Fallback)
            const img = document.createElement('img');
            img.src = tema.imagem;
            img.alt = tema.nome;
            img.loading = "lazy"; // Performance: carrega conforme o scroll
            img.onerror = function() {
                this.src = fallbackImg;
                this.onerror = null; 
            };

            const overlay = document.createElement('div');
            overlay.className = 'card-overlay';
            overlay.innerHTML = `<span>${tema.nome}</span>`;

            card.appendChild(img);
            card.appendChild(overlay);
            galleryGrid.appendChild(card);
        });

    } catch (error) {
        console.error('Erro ao buscar temas da galeria:', error);
        galleryGrid.innerHTML = '<p class="text-center text-danger">Não foi possível carregar a galeria de inspiração.</p>';
    }
}