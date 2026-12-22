let url = 'http://127.0.0.1:8000/';
let topItems = [
    { id: 'visao-geral', label: 'Visão geral', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M9 20v-6h6v6"/></svg>' },
    { id: 'clube', label: 'Clube', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11z"/></svg>' },
    { id: 'plantel', label: 'Plantel', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>' },
    { id: 'metricas', label: 'Métricas', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="M7 16v2M12 11v7M17 7v11"/></svg>' },
    { id: 'taticas', label: 'Táticas', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 3v18"/></svg>' },
    { id: 'jogos', label: 'Jogos', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 21h8M12 17v4"/><path d="M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M7 6H4v2a4 4 0 0 0 4 4M17 6h3v2a4 4 0 0 1-4 4"/></svg>' },
    { id: 'ao-vivo', label: 'Ao vivo', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/></svg>' },
    { id: 'historico', label: 'Histórico', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>' }
];

let sideMenus = {
    'visao-geral': [
        { id: 'resumo', label: 'Resumo' },
        { id: 'noticias', label: 'Notícias' }
    ],
    'clube': [
        { id: 'dados', label: 'Dados' },
        { id: 'definicoes', label: 'Definições' }
    ],
    'plantel': [
        { id: 'jogadores', label: 'Jogadores', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>' },
        { id: 'taticas', label: 'Táticas', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 3v18"/></svg>' },
        { id: 'lesoes', label: 'Lesões', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M9 12h6M12 9v6"/></svg>' }
    ],
    'metricas': [
        { id: 'equipa', label: 'Equipa' },
        { id: 'jogadores', label: 'Jogadores' }
    ],
    'taticas': [
        { id: 'esquemas', label: 'Esquemas' },
        { id: 'treinos', label: 'Treinos' }
    ],
    'jogos': [
        { id: 'calendario', label: 'Calendário' },
        { id: 'convocatorias', label: 'Convocatórias' }
    ],
    'ao-vivo': [
        { id: 'jogo', label: 'Jogo' }
    ],
    'historico': [
        { id: 'registos', label: 'Registos' }
    ]
};

function renderNavbar() {
    let activeTop = $('body').attr('data-active-top') || 'plantel';
    let html = '';

    topItems.forEach(function (item) {
        let active = item.id == activeTop ? ' is-active' : '';
        let href = item.id == 'plantel' ? 'plantel-jogadores.html' : '#';

        html += `
            <a class="gestor-top-link${active}" href="${href}" data-top="${item.id}">
                <span class="top-icon" aria-hidden="true">${item.icon}</span>
                <span>${item.label}</span>
            </a>
        `;
    });

    $('#gestor-navbar').html(`
        <header class="gestor-navbar">
            <a class="gestor-brand" href="plantel-jogadores.html" aria-label="ScoutLine">
                <img src="../../imgs/desportos/icone_futebol.png" alt="">
            </a>
            <nav class="gestor-top-nav" aria-label="Navegação principal">${html}</nav>
        </header>
    `);
}

function renderSidebar() {
    let activeTop = $('body').attr('data-active-top') || 'plantel';
    let activeSide = $('body').attr('data-active-side') || '';
    let items = sideMenus[activeTop] || [];
    let html = '';

    items.forEach(function (item) {
        let active = item.id == activeSide ? ' is-active' : '';
        let href = activeTop == 'plantel' && item.id == 'jogadores' ? 'plantel-jogadores.html' : '#';

        html += `
            <a class="gestor-side-link${active}" href="${href}">
                <span aria-hidden="true">${item.icon || ''}</span>
                ${item.label}
            </a>
        `;
    });

    let titulo = 'Plantel';

    if (activeTop != 'plantel') {
        let itemTop = topItems.find(function (item) {
            return item.id == activeTop;
        });

        titulo = itemTop ? itemTop.label : '';
    }

    $('#gestor-sidebar').html(`
        <div class="gestor-sidebar-heading">
            <span>GESTOR</span>
            <h2>${titulo}</h2>
            <p>${activeTop == 'plantel' ? 'Gerir o plantel da equipa.' : ''}</p>
        </div>
        <nav class="gestor-side-nav" aria-label="Navegação lateral">${html}</nav>
        <div class="gestor-club">
            <svg class="gestor-club-shield" viewBox="0 0 64 64" aria-hidden="true">
                <path d="M32 3 54 12v16c0 15-9 26-22 33C19 54 10 43 10 28V12z" fill="#eef4f1" stroke="#087858" stroke-width="3"/>
                <path d="M32 3v58M10 18h44M10 30h44" stroke="#087858" stroke-width="5"/>
                <text x="32" y="58" text-anchor="middle" font-size="8" font-weight="800" fill="#087858">GDM</text>
            </svg>
            <div>
                <strong>GD Montado</strong>
                <small>Época 2026/27</small>
            </div>
            <svg class="gestor-club-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>
        </div>
    `);
}

$(document).ready(function () {
    renderNavbar();
    renderSidebar();

    $('#gestor-navbar').on('click', '[data-top]', function (event) {
        event.preventDefault();

        let top = $(this).attr('data-top');

        $('body').attr('data-active-top', top);
        $('body').attr('data-active-side', top == 'plantel' ? 'jogadores' : '');

        renderNavbar();
        renderSidebar();
    });
});
