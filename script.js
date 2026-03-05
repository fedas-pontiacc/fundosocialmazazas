// ========== DADOS ESTÁTICOS ==========

// Membros do fundo
const membros = [
    { nome: 'Inês Caetano', contribuicao: 250 },
    { nome: 'Witta', contribuicao: 250 },
    { nome: 'LuCaetano', contribuicao: 250 },
    { nome: 'JANU', contribuicao: 250 },
    { nome: 'Sheila Cíntia', contribuicao: 250 },
    { nome: 'Dudassss', contribuicao: 250 },
    { nome: 'TXITXO', contribuicao: 250 },
    { nome: 'JuCaetano', contribuicao: 250 },
    { nome: 'Fucho', contribuicao: 250 },
    { nome: 'TXUTXU', contribuicao: 250 },
    { nome: 'Da Conceição', contribuicao: 250 }
];

// Eventos (aniversários, missas, sentadas, viagens)
const eventos = [
    {
        tipo: 'Aniversário',
        nome: 'Aniversário da mãe de Tássia',
        data: '9 de Maio',
        descricao: 'Local por anunciar, confirme presença!'
    },
    
    {
        tipo: 'Sentada',
        nome: 'Sentada Vs Mazazas',
        data: 'Dezemba Time',
        descricao: 'Até perder cartão de eleitor kkkk.'
    }
];

// ========== FUNÇÕES DE RENDERIZAÇÃO ==========

// Calcula total do fundo
const total = membros.reduce((acc, membro) => acc + membro.contribuicao, 0);
document.getElementById('total').innerText = `Total Acumulado: ${total} MT`;

// Renderiza membros
const grid = document.getElementById('membrosGrid');
membros.forEach(membro => {
    const card = document.createElement('div');
    card.className = 'membro-card';
    card.innerHTML = `
        <div class="nome">${membro.nome}</div>
        <div class="valor">${membro.contribuicao} <span class="moeda">MT</span></div>
    `;
    grid.appendChild(card);
});

// Renderiza eventos
const eventosGrid = document.getElementById('eventosGrid');
eventos.forEach(evento => {
    const card = document.createElement('div');
    card.className = 'evento-card';
    card.innerHTML = `
        <div class="evento-tipo">${evento.tipo}</div>
        <div class="evento-nome">${evento.nome}</div>
        <div class="evento-data">${evento.data}</div>
        <div class="evento-descricao">${evento.descricao}</div>
    `;
    eventosGrid.appendChild(card);
});

// ========== SISTEMA DE ABAS ==========
const tabButtons = document.querySelectorAll('.tab-button');
const tabContents = document.querySelectorAll('.tab-content');

tabButtons.forEach(button => {
    button.addEventListener('click', () => {
        const tabId = button.getAttribute('data-tab');
        
        // Remove active de todos
        tabButtons.forEach(btn => btn.classList.remove('active'));
        tabContents.forEach(content => content.classList.remove('active'));
        
        // Ativa o clicado
        button.classList.add('active');
        document.getElementById(tabId).classList.add('active');
    });
});