(function () {
    "use strict";

    const assets = "../../imgs/desportos/";
    const defaults = {
        sports: [
            { id: 2, name: "Futebol", icon: assets + "icone_futebol.png" },
            { id: 1, name: "Basquetebol", icon: assets + "icone_basquetebol.png" },
            { id: 3, name: "Voleibol", icon: assets + "icone_voleibol.png" },
            { id: 4, name: "Andebol", icon: assets + "icone_andebol.png" }
        ],
        countries: [
            { id: "PT", name: "Portugal" },
            { id: "ES", name: "Espanha" }
        ],
        leagues: {
            PT: [{ id: "evora", name: "Campeonato Distrital de Évora" }, { id: "liga3", name: "Liga 3" }],
            ES: [{ id: "tercera", name: "Tercera Federación" }]
        },
        teams: [
            { id: "gd-montado", name: "GD Montado", league: "evora", country: "PT", initials: "GDM", verified: true },
            { id: "gd-montemor", name: "GD Montemor", league: "evora", country: "PT", initials: "GDM", verified: false }
        ],
        plans: [
            { id: "gratis", name: "Grátis", price: "0 €", featured: false, features: ["Registo de métricas do jogo ao vivo", "Gestão da equipa e dos jogadores", "Resumo do jogo"] },
            { id: "resumo", name: "Resumo", price: "19 € / mês", featured: true, features: ["Tudo do plano Grátis", "Resumo da época", "Somatórios e médias por jogador", "Exportação para Excel"] },
            { id: "analise", name: "Análise", price: "99 € / mês", featured: false, features: ["Tudo do plano Resumo", "Análise estatística avançada", "Insights de jogo para jogo", "Relatórios técnicos individuais"] }
        ]
    };

    let data = window.ONBOARDING_DATA ? Object.assign({}, defaults, window.ONBOARDING_DATA) : defaults;
    const storageKey = "gestorOnboardingData";

    function readStoredData() {
        try {
            return JSON.parse(sessionStorage.getItem(storageKey) || "{}");
        } catch (error) {
            return {};
        }
    }

    function writeStoredData(savedData) {
        try {
            sessionStorage.setItem(storageKey, JSON.stringify(savedData));
        } catch (error) {
            // A persistência não deve impedir a navegação quando o storage não estiver disponível.
        }
    }

    function controlKey(control) {
        if (control.type === "radio") return control.name;
        return control.id || control.name;
    }

    function saveControl(control) {
        if (!control || (!control.id && !control.name)) return;
        if (control.type === "radio" && !control.checked) return;

        const savedData = readStoredData();
        savedData[controlKey(control)] = control.type === "checkbox"
            ? control.checked
            : control.value;
        writeStoredData(savedData);
    }

    function restoreFields() {
        const savedData = readStoredData();
        const country = document.querySelector("[data-country-select]");

        if (country && savedData[country.id]) {
            country.value = savedData[country.id];
            renderLeagues(country.value);
        }

        document.querySelectorAll("input, select").forEach(function (control) {
            const key = controlKey(control);
            if (!Object.prototype.hasOwnProperty.call(savedData, key)) return;

            if (control.type === "radio") {
                control.checked = String(control.value) === String(savedData[key]);
            } else if (control.type === "checkbox") {
                control.checked = Boolean(savedData[key]);
            } else {
                control.value = savedData[key];
            }
        });
    }

    document.addEventListener("input", function (event) {
        saveControl(event.target);
    });

    document.addEventListener("change", function (event) {
        saveControl(event.target);
    });

    function option(value, label) {
        const node = document.createElement("option");
        node.value = value;
        node.textContent = label;
        return node;
    }

    function renderSports() {
        const grid = document.querySelector("[data-sports-source]");
        if (!grid) return;
        grid.innerHTML = "";
        data.sports.forEach(function (sport) {
            const label = document.createElement("label");
            label.className = "sport-option";
            label.innerHTML =
                '<input type="radio" name="sport" value="' + sport.id + '">' +
                '<img src="' + sport.icon + '" alt=""><span><strong>' + sport.name + "</strong></span>";
            grid.appendChild(label);
        });
    }

    function renderPlans() {
        const grid = document.querySelector("[data-plans-source]");
        if (!grid) return;
        grid.innerHTML = "";
        data.plans.forEach(function (plan) {
            const card = document.createElement("label");
            card.className = "plan-card" + (plan.featured ? " featured" : "");
            card.innerHTML =
                '<input type="radio" name="plan" value="' + plan.id + '">' +
                "<h2>" + plan.name + '</h2><div class="price">' + plan.price + "</div>" +
                "<ul>" + plan.features.map(function (feature) { return "<li>" + feature + "</li>"; }).join("") + "</ul>";
            grid.appendChild(card);
        });
    }

    function renderLeagues(countryId) {
        const select = document.querySelector("[data-league-select]");
        if (!select) return;
        select.innerHTML = "";
        (data.leagues[countryId] || []).forEach(function (league) {
            select.appendChild(option(league.id, league.name));
        });
        renderTeams();
    }

    function renderCountries() {
        const select = document.querySelector("[data-country-select]");
        if (!select) return;
        select.innerHTML = "";
        data.countries.forEach(function (country) {
            select.appendChild(option(country.id, country.name));
        });
        select.value = data.countries[0] ? data.countries[0].id : "";
        select.addEventListener("change", function () { renderLeagues(select.value); });
        renderLeagues(select.value);
    }

    function renderTeams() {
        const container = document.getElementById("teamResults");
        const country = document.querySelector("[data-country-select]");
        const league = document.querySelector("[data-league-select]");
        const search = document.querySelector("[data-team-search]");
        if (!container || !country || !league) return;
        const query = search ? search.value.trim().toLowerCase() : "";
        const teams = data.teams.filter(function (team) {
            return team.country === country.value && team.league === league.value &&
                (!query || team.name.toLowerCase().includes(query));
        });
        container.innerHTML = "";
        if (!teams.length) {
            container.innerHTML = '<div class="empty-state">Nenhuma equipa encontrada.</div>';
            return;
        }
        teams.forEach(function (team) {
            const card = document.createElement("label");
            card.className = "team-card";
            card.innerHTML =
                '<input type="radio" name="team" value="' + team.id + '">' +
                '<span class="team-badge">' + (team.initials || team.name.slice(0, 3)) + '</span>' +
                "<span><strong>" + team.name + "</strong><small>" +
                ((data.leagues[team.country] || []).find(function (item) { return item.id === team.league; }) || {}).name + "</small></span>" +
                '<span class="' + (team.verified ? "verified" : "") + '">' + (team.verified ? "Verificada" : "Não verificada") + "</span>";
            container.appendChild(card);
        });
    }

    async function fetchJson(url) {
        const response = await fetch(url, { headers: { Accept: "application/json" } });
        if (!response.ok) throw new Error("Não foi possível carregar " + url);
        return response.json();
    }

    window.OnboardingAPI = {
        setData: function (next) { data = Object.assign({}, data, next); renderSports(); renderCountries(); renderPlans(); },
        loadSports: function (url) { return fetchJson(url).then(function (items) { data.sports = items; renderSports(); }); },
        loadCountries: function (url) { return fetchJson(url).then(function (items) { data.countries = items; renderCountries(); }); },
        loadLeagues: function (url) { return fetchJson(url).then(function (items) { data.leagues = items; renderCountries(); }); },
        loadTeams: function (url) { return fetchJson(url).then(function (items) { data.teams = items; renderTeams(); }); },
        loadPlans: function (url) { return fetchJson(url).then(function (items) { data.plans = items; renderPlans(); }); }
    };

    renderSports();
    renderPlans();
    renderCountries();
    restoreFields();

    const teamSearch = document.querySelector("[data-team-search]");
    if (teamSearch) teamSearch.addEventListener("input", renderTeams);
    const leagueSelect = document.querySelector("[data-league-select]");
    if (leagueSelect) leagueSelect.addEventListener("change", renderTeams);

    document.querySelectorAll("[data-next]").forEach(function (button) {
        button.addEventListener("click", function () {
            const step = button.closest(".step-content");
            if (!step) return;
            if (step.id === "registroForm") location.href = "gestor-desporto.html";
            if (step.id === "sportForm") location.href = "gestor-clube.html";
            if (step.id === "clubForm") location.href = "gestor-planos.html";
            if (step.id === "planForm") {
                alert("Configuração concluída.");
                location.href = "index.html";
            }
        });
    });
})();
