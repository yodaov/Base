(function () {
  "use strict";

  const DATA = window.YRP_DATA;
  const STORAGE_KEY = "youth-roster-lab-save-v1";
  const BASE_YEAR = 2026;

  const ROSTERS = {
    u23: { label: "U23", range: [20, 23] },
    u19: { label: "U19", range: [16, 19] },
    u15: { label: "U15", range: [12, 15] },
    u11: { label: "U11", range: [6, 11] },
    professional: { label: "Professional", range: [16, 35] }
  };

  const ROSTER_ORDER = ["u23", "u19", "u15", "u11", "professional"];
  const GENERATION_ROSTERS = ["u23", "u19", "u15", "u11"];
  const BASE_POSITIONS = ["GK", "RB", "CB", "LB", "DM", "CM", "AM", "RW", "LW", "CF", "ST"];
  const FEET = ["Right", "Left", "Both"];
  const DEVELOPMENT_TAGS = ["Late bloomer", "False positive", "Goat"];

  const OUTFIELD_QUALITIES = [
    "Finishing", "Long shots", "Positioning", "Dribbling", "Tackling", "Marking",
    "Interceptions", "Defensive positioning", "Aerial ability", "Strength",
    "Discipline", "Blocking", "Stamina", "Leadership", "Teamwork",
    "Mental toughness", "Consistency", "Determination", "Pace", "Passing",
    "Ball control", "Vision", "Crossing"
  ];

  const KEEPER_QUALITIES = ["Long Reach", "Quick Reflexes", "Positioning", "1v1"];

  const POSITION_QUALITIES = {
    GK: ["Long Reach", "Quick Reflexes", "Positioning", "1v1", "Leadership", "Mental toughness"],
    RB: ["Pace", "Crossing", "Stamina", "Tackling", "Teamwork"],
    LB: ["Pace", "Crossing", "Stamina", "Tackling", "Teamwork"],
    CB: ["Marking", "Aerial ability", "Strength", "Blocking", "Defensive positioning"],
    DM: ["Interceptions", "Tackling", "Passing", "Defensive positioning", "Discipline"],
    CM: ["Passing", "Ball control", "Stamina", "Teamwork", "Vision"],
    AM: ["Vision", "Dribbling", "Passing", "Long shots", "Ball control"],
    RW: ["Pace", "Dribbling", "Crossing", "Finishing", "Ball control"],
    LW: ["Pace", "Dribbling", "Crossing", "Finishing", "Ball control"],
    CF: ["Positioning", "Vision", "Finishing", "Ball control", "Teamwork"],
    ST: ["Finishing", "Positioning", "Strength", "Aerial ability", "Pace"]
  };

  const I18N = {
    en: {
      continue: "Continue",
      export: "Export",
      import: "Import",
      teamPool: "Team pool",
      selected: "Selected",
      selectedTeams: "{count} teams",
      setup: "Setup",
      setupMeta: "Create or load a save",
      generationMode: "Generation mode",
      knownMode: "Known data + generated missing players",
      freshMode: "Create all players from scratch",
      newTeam: "New team",
      youth: "Youth",
      development: "Development",
      addTeam: "Add team",
      buildSetup: "Build setup",
      quickDemo: "Quick demo",
      searchClubs: "Search clubs",
      clear: "Clear",
      selectLeague: "Select league",
      add: "Add",
      remove: "Remove",
      rosters: "Rosters",
      transfers: "Transfers",
      simulation: "Simulation",
      ageYear: "+ 1 year",
      saved: "Saved locally",
      roster: "Roster",
      autoAdd: "Auto add",
      manualAdd: "Manual add",
      searchPlayers: "Search players",
      allPositions: "All positions",
      youthLevel: "Youth level",
      developmentLevel: "Development level",
      saveLevels: "Save levels",
      edit: "Edit",
      transferPlayer: "Transfer player",
      transferMeta: "Move youth or professional players between selected teams.",
      player: "Player",
      destination: "Destination",
      transfer: "Transfer",
      leagueSimulation: "League simulation",
      simulationMeta: "Run U23 or U19 seasons with player reports.",
      runSimulation: "Run simulation",
      searchReports: "Search reports by player name",
      name: "Name",
      nationality: "Nationality",
      age: "Age",
      positions: "Positions",
      height: "Height",
      foot: "Foot",
      ovr: "OVR",
      potential: "Potential",
      qualities: "Qualities",
      traits: "Development tags",
      savePlayer: "Save player",
      deletePlayer: "Delete",
      promote: "Send professional",
      noTeams: "Choose at least one team.",
      noPlayers: "No players match the current filters.",
      noTransfers: "No transfers yet.",
      professional: "Professional",
      generated: "Generated",
      known: "Known",
      standings: "Standings",
      reports: "Reports",
      search: "Search",
      playerSearchTab: "Player search",
      playerSearchMeta: "Filter every selected roster at once.",
      quality: "Quality",
      allQualities: "All qualities",
      minStars: "Minimum stars",
      minAge: "Min age",
      maxAge: "Max age",
      minOvr: "Min OVR",
      maxOvr: "Max OVR",
      minPotential: "Min potential",
      maxPotential: "Max potential",
      sortBy: "Sort by",
      direction: "Direction",
      highToLow: "High to low",
      lowToHigh: "Low to high",
      sortName: "Name",
      sortAge: "Age",
      sortOvr: "OVR",
      sortPotential: "Potential",
      sortHeight: "Height",
      sortPosition: "Position",
      sortNationality: "Nationality",
      sortFoot: "Foot",
      sortQualityStars: "Best quality",
      sortTeam: "Team",
      sortRoster: "Roster",
      results: "{count} results",
      playerDetail: "Player detail",
      currentTeam: "Current team",
      currentRoster: "Current roster",
      seasonHistory: "Season history",
      noHistory: "No simulated season records yet.",
      recordTeam: "Team",
      recordGA: "GA",
      year: "Year",
      source: "Source",
      emptySelection: "Select teams from the pool or create a new team.",
      imported: "Save imported.",
      transferDone: "Transfer completed.",
      aged: "One year added.",
      league: "League",
      allLeagues: "All leagues",
      clubName: "Club name",
      country: "Country",
      close: "Close"
    },
    pt: {
      continue: "Continuar",
      export: "Exportar",
      import: "Importar",
      teamPool: "Times",
      selected: "Selecionados",
      selectedTeams: "{count} times",
      setup: "Setup",
      setupMeta: "Criar ou carregar save",
      generationMode: "Modo de geracao",
      knownMode: "Dados conhecidos + jogadores gerados",
      freshMode: "Criar todos do zero",
      newTeam: "Novo time",
      youth: "Base",
      development: "Desenvolvimento",
      addTeam: "Adicionar time",
      buildSetup: "Criar setup",
      quickDemo: "Demo rapido",
      searchClubs: "Buscar clubes",
      clear: "Limpar",
      selectLeague: "Selecionar liga",
      add: "Adicionar",
      remove: "Remover",
      rosters: "Elencos",
      transfers: "Transferencias",
      simulation: "Simulacao",
      ageYear: "+ 1 ano",
      saved: "Salvo localmente",
      roster: "Elenco",
      autoAdd: "Gerar jogador",
      manualAdd: "Manual",
      searchPlayers: "Buscar jogadores",
      allPositions: "Todas posicoes",
      youthLevel: "Nivel da base",
      developmentLevel: "Nivel de desenvolvimento",
      saveLevels: "Salvar niveis",
      edit: "Editar",
      transferPlayer: "Transferir jogador",
      transferMeta: "Mover jovens ou profissionais entre times selecionados.",
      player: "Jogador",
      destination: "Destino",
      transfer: "Transferir",
      leagueSimulation: "Simulacao de liga",
      simulationMeta: "Rodar temporadas U23 ou U19 com relatorios.",
      runSimulation: "Simular",
      searchReports: "Buscar relatorios por nome",
      name: "Nome",
      nationality: "Nacionalidade",
      age: "Idade",
      positions: "Posicoes",
      height: "Altura",
      foot: "Pe",
      ovr: "OVR",
      potential: "Potencial",
      qualities: "Qualidades",
      traits: "Tags de desenvolvimento",
      savePlayer: "Salvar jogador",
      deletePlayer: "Excluir",
      promote: "Enviar profissional",
      noTeams: "Escolha pelo menos um time.",
      noPlayers: "Nenhum jogador nos filtros atuais.",
      noTransfers: "Sem transferencias ainda.",
      professional: "Profissional",
      generated: "Gerado",
      known: "Conhecido",
      standings: "Tabela",
      reports: "Relatorios",
      search: "Busca",
      playerSearchTab: "Busca de jogadores",
      playerSearchMeta: "Filtre todos os elencos selecionados de uma vez.",
      quality: "Qualidade",
      allQualities: "Todas qualidades",
      minStars: "Minimo de estrelas",
      minAge: "Idade min.",
      maxAge: "Idade max.",
      minOvr: "OVR min.",
      maxOvr: "OVR max.",
      minPotential: "Potencial min.",
      maxPotential: "Potencial max.",
      sortBy: "Ordenar por",
      direction: "Direcao",
      highToLow: "Maior para menor",
      lowToHigh: "Menor para maior",
      sortName: "Nome",
      sortAge: "Idade",
      sortOvr: "OVR",
      sortPotential: "Potencial",
      sortHeight: "Altura",
      sortPosition: "Posicao",
      sortNationality: "Nacionalidade",
      sortFoot: "Pe",
      sortQualityStars: "Melhor qualidade",
      sortTeam: "Time",
      sortRoster: "Elenco",
      results: "{count} resultados",
      playerDetail: "Detalhes do jogador",
      currentTeam: "Time atual",
      currentRoster: "Elenco atual",
      seasonHistory: "Historico de temporadas",
      noHistory: "Sem registros de temporadas simuladas ainda.",
      recordTeam: "Time",
      recordGA: "GC",
      year: "Ano",
      source: "Origem",
      emptySelection: "Selecione times da lista ou crie um novo.",
      imported: "Save importado.",
      transferDone: "Transferencia concluida.",
      aged: "Um ano adicionado.",
      league: "Liga",
      allLeagues: "Todas ligas",
      clubName: "Nome do clube",
      country: "Pais",
      close: "Fechar"
    }
  };

  const QUALITY_TRANSLATIONS = {
    pt: {
      "Finishing": "Finalizacao",
      "Long shots": "Chutes longos",
      "Positioning": "Posicionamento",
      "Dribbling": "Drible",
      "Tackling": "Desarme",
      "Marking": "Marcacao",
      "Interceptions": "Interceptacoes",
      "Defensive positioning": "Posicionamento defensivo",
      "Aerial ability": "Jogo aereo",
      "Strength": "Forca",
      "Discipline": "Disciplina",
      "Blocking": "Bloqueio",
      "Stamina": "Folego",
      "Leadership": "Lideranca",
      "Teamwork": "Trabalho em equipe",
      "Mental toughness": "Forca mental",
      "Consistency": "Consistencia",
      "Determination": "Determinacao",
      "Pace": "Velocidade",
      "Passing": "Passe",
      "Ball control": "Controle de bola",
      "Vision": "Visao",
      "Crossing": "Cruzamento",
      "Long Reach": "Alcance longo",
      "Quick Reflexes": "Reflexos rapidos",
      "1v1": "1 contra 1"
    }
  };

  const TRAIT_TRANSLATIONS = {
    pt: {
      "Late bloomer": "Desenvolvimento tardio",
      "False positive": "Falso positivo",
      "Goat": "Goat"
    }
  };

  const FOOT_TRANSLATIONS = {
    pt: {
      Right: "Direito",
      Left: "Esquerdo",
      Both: "Ambos"
    }
  };

  const REPORT_TRANSLATIONS = {
    pt: {
      "Top scorer": "Artilheiros",
      "Top assists": "Mais assistencias",
      "Top chances created": "Mais chances criadas",
      "Top pass accuracy": "Maior precisao de passe",
      "Top passes made": "Mais passes feitos",
      "Top tackles made": "Mais desarmes",
      "Top interceptions made": "Mais interceptacoes",
      "Top clean sheets": "Mais jogos sem sofrer gol",
      "Top hard saves": "Mais defesas dificeis",
      "Top goals prevented / goals suffered ratio": "Melhor razao gols evitados / sofridos"
    }
  };

  const state = {
    screen: "setup",
    language: "en",
    currentYear: BASE_YEAR,
    activeView: "rosters",
    selectedTeamId: null,
    activeRoster: "u23",
    rosterSortField: "position",
    rosterSortDir: "asc",
    searchSortField: "ovr",
    searchSortDir: "desc",
    teams: [],
    transfers: [],
    lastSimulation: null
  };

  let setupSelection = [];
  let nameRegistry = new Set();
  let editingContext = null;

  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => Array.from(document.querySelectorAll(selector));

  const els = {};

  document.addEventListener("DOMContentLoaded", init);

  function init() {
    cacheElements();
    bindEvents();
    populateLeagueFilter();
    populateRosterSelect();
    populatePositionFilter();
    populateSortControls();
    populateQualityFilter();
    applyTranslations();
    renderSetup();
    if (localStorage.getItem(STORAGE_KEY)) {
      els.continueBtn.classList.remove("hidden");
    }
  }

  function cacheElements() {
    [
      "continueBtn", "translateBtn", "exportBtn", "importInput", "yearLabel",
      "setupScreen", "mainScreen", "teamPool", "teamPoolMeta", "teamSearch",
      "leagueFilter", "selectLeagueBtn", "selectedTeams", "selectedMeta",
      "clearSelectionBtn", "buildSetupBtn", "demoBtn", "customTeamForm",
      "customName", "customCountry", "customLeague", "customYouth",
      "customDevelopment", "ageYearBtn", "saveStatus", "teamTabs",
      "rostersView", "transfersView", "simulationView", "activeTeamCrest",
      "activeTeamName", "activeTeamLeague", "teamYouthInput", "teamDevInput",
      "saveTeamSettingsBtn", "rosterSelect", "rosterMeta", "autoAddBtn",
      "manualAddBtn", "rosterSortField", "rosterSortDir", "playerSearch", "positionFilter", "playerTable",
      "transferPlayerSelect", "transferTeamSelect", "transferBtn",
      "transferList", "simulationRoster", "runSimulationBtn", "reportSearch",
      "simulationOutput", "searchTitle", "searchMeta", "globalSearchName",
      "globalQualityFilter", "globalQualityStars", "globalAgeMin", "globalAgeMax",
      "globalOvrMin", "globalOvrMax", "globalPotentialMin", "globalPotentialMax",
      "globalSortField", "globalSortDir", "searchResults", "playerDialog",
      "playerForm", "closeDialogBtn", "playerDetailDialog", "closeDetailBtn",
      "playerDetailTitle", "playerDetailContent",
      "playerDialogTitle", "playerId", "playerNameInput",
      "playerNationalityInput", "playerAgeInput", "playerPositionsInput",
      "playerHeightInput", "playerFootInput", "playerOvrInput",
      "playerPotentialInput", "playerQualitiesInput", "playerTraitsInput",
      "deletePlayerBtn", "promotePlayerBtn"
    ].forEach((id) => {
      els[id] = document.getElementById(id);
    });
  }

  function bindEvents() {
    els.translateBtn.addEventListener("click", () => {
      state.language = state.language === "en" ? "pt" : "en";
      applyTranslations();
      renderCurrent();
      persist();
    });

    els.continueBtn.addEventListener("click", () => {
      const loaded = loadSave(localStorage.getItem(STORAGE_KEY));
      if (loaded) renderApp();
    });

    els.importInput.addEventListener("change", handleImport);
    els.exportBtn.addEventListener("click", exportSave);
    els.teamSearch.addEventListener("input", renderSetupPool);
    els.leagueFilter.addEventListener("change", renderSetupPool);
    els.selectLeagueBtn.addEventListener("click", selectVisibleLeague);
    els.clearSelectionBtn.addEventListener("click", () => {
      setupSelection = [];
      renderSetup();
    });

    els.customTeamForm.addEventListener("submit", (event) => {
      event.preventDefault();
      addCustomTeam();
    });

    els.buildSetupBtn.addEventListener("click", buildSetup);
    els.demoBtn.addEventListener("click", buildDemo);
    els.ageYearBtn.addEventListener("click", ageOneYear);
    els.saveTeamSettingsBtn.addEventListener("click", saveTeamSettings);
    els.rosterSelect.addEventListener("change", () => {
      state.activeRoster = els.rosterSelect.value;
      renderRosterView();
      persist();
    });
    els.rosterSortField.addEventListener("change", () => {
      state.rosterSortField = els.rosterSortField.value;
      renderPlayers();
      persist();
    });
    els.rosterSortDir.addEventListener("change", () => {
      state.rosterSortDir = els.rosterSortDir.value;
      renderPlayers();
      persist();
    });
    els.playerSearch.addEventListener("input", renderPlayers);
    els.positionFilter.addEventListener("change", renderPlayers);
    els.autoAddBtn.addEventListener("click", autoAddPlayer);
    els.manualAddBtn.addEventListener("click", openManualPlayerDialog);
    els.transferBtn.addEventListener("click", transferPlayer);
    els.runSimulationBtn.addEventListener("click", runSimulation);
    els.reportSearch.addEventListener("input", renderSimulationOutput);
    els.closeDialogBtn.addEventListener("click", closePlayerDialog);
    els.playerForm.addEventListener("submit", savePlayerFromDialog);
    els.deletePlayerBtn.addEventListener("click", deleteEditingPlayer);
    els.promotePlayerBtn.addEventListener("click", promoteEditingPlayer);
    els.closeDetailBtn.addEventListener("click", closePlayerDetail);
    [
      els.globalSearchName, els.globalQualityFilter, els.globalQualityStars,
      els.globalAgeMin, els.globalAgeMax, els.globalOvrMin, els.globalOvrMax,
      els.globalPotentialMin, els.globalPotentialMax
    ].forEach((control) => control.addEventListener("input", renderSearchView));
    els.globalSortField.addEventListener("change", () => {
      state.searchSortField = els.globalSortField.value;
      renderSearchView();
      persist();
    });
    els.globalSortDir.addEventListener("change", () => {
      state.searchSortDir = els.globalSortDir.value;
      renderSearchView();
      persist();
    });
    document.addEventListener("click", (event) => {
      const trigger = event.target.closest("[data-open-player]");
      if (!trigger) return;
      event.preventDefault();
      openPlayerDetail(trigger.dataset.openPlayer);
    });

    $$(".view-tab").forEach((button) => {
      button.addEventListener("click", () => {
        state.activeView = button.dataset.view;
        renderApp();
        persist();
      });
    });
  }

  function t(key, params = {}) {
    let value = (I18N[state.language] && I18N[state.language][key]) || I18N.en[key] || key;
    Object.entries(params).forEach(([name, replacement]) => {
      value = value.replace(`{${name}}`, replacement);
    });
    return value;
  }

  function applyTranslations() {
    document.documentElement.lang = state.language;
    els.translateBtn.textContent = state.language === "en" ? "PT" : "EN";
    els.continueBtn.textContent = t("continue");
    $("#exportBtn").textContent = t("export");
    $(".file-button span").textContent = t("import");
    $("#teamPoolTitle").textContent = t("teamPool");
    $("#selectedTitle").textContent = t("selected");
    $("#setupOptionsTitle").textContent = t("setup");
    $("#setupOptionsMeta").textContent = t("setupMeta");
    $("#generationLegend").textContent = t("generationMode");
    $("#knownModeLabel").textContent = t("knownMode");
    $("#freshModeLabel").textContent = t("freshMode");
    $("#customTeamTitle").textContent = t("newTeam");
    $("#customYouthLabel").textContent = t("youth");
    $("#customDevLabel").textContent = t("development");
    $("#customTeamForm button[type='submit']").textContent = t("addTeam");
    els.buildSetupBtn.textContent = t("buildSetup");
    els.demoBtn.textContent = t("quickDemo");
    els.teamSearch.placeholder = t("searchClubs");
    els.clearSelectionBtn.textContent = t("clear");
    els.selectLeagueBtn.textContent = t("selectLeague");
    els.ageYearBtn.textContent = t("ageYear");
    $("#teamYouthLabel").textContent = t("youthLevel");
    $("#teamDevLabel").textContent = t("developmentLevel");
    els.saveTeamSettingsBtn.textContent = t("saveLevels");
    $("#rosterTitle").textContent = t("roster");
    els.autoAddBtn.textContent = t("autoAdd");
    els.manualAddBtn.textContent = t("manualAdd");
    els.playerSearch.placeholder = t("searchPlayers");
    $("#transferTitle").textContent = t("transferPlayer");
    $("#transferMeta").textContent = t("transferMeta");
    $("#transferPlayerLabel").textContent = t("player");
    $("#transferTeamLabel").textContent = t("destination");
    els.transferBtn.textContent = t("transfer");
    $("#simulationTitle").textContent = t("leagueSimulation");
    $("#simulationMeta").textContent = t("simulationMeta");
    els.runSimulationBtn.textContent = t("runSimulation");
    els.reportSearch.placeholder = t("searchReports");
    $("#searchTitle").textContent = t("playerSearchTab");
    $("#searchMeta").textContent = t("playerSearchMeta");
    $("#searchNameLabel").textContent = t("name");
    $("#searchQualityLabel").textContent = t("quality");
    $("#searchStarsLabel").textContent = t("minStars");
    $("#searchAgeMinLabel").textContent = t("minAge");
    $("#searchAgeMaxLabel").textContent = t("maxAge");
    $("#searchOvrMinLabel").textContent = t("minOvr");
    $("#searchOvrMaxLabel").textContent = t("maxOvr");
    $("#searchPotentialMinLabel").textContent = t("minPotential");
    $("#searchPotentialMaxLabel").textContent = t("maxPotential");
    $("#searchSortLabel").textContent = t("sortBy");
    $("#searchSortDirLabel").textContent = t("direction");
    els.globalSearchName.placeholder = t("searchPlayers");
    $("#playerNameLabel").textContent = t("name");
    $("#playerNationalityLabel").textContent = t("nationality");
    $("#playerAgeLabel").textContent = t("age");
    $("#playerPositionsLabel").textContent = t("positions");
    $("#playerHeightLabel").textContent = t("height");
    $("#playerFootLabel").textContent = t("foot");
    $("#playerOvrLabel").textContent = t("ovr");
    $("#playerPotentialLabel").textContent = t("potential");
    $("#playerQualitiesLabel").textContent = t("qualities");
    $("#playerTraitsLabel").textContent = t("traits");
    $("#deletePlayerBtn").textContent = t("deletePlayer");
    $("#promotePlayerBtn").textContent = t("promote");
    $("#playerForm button[type='submit']").textContent = t("savePlayer");
    $("#closeDialogBtn").setAttribute("aria-label", t("close"));
    els.customName.placeholder = t("clubName");
    els.customCountry.placeholder = t("country");
    els.customLeague.placeholder = t("league");
    $$(".view-tab").forEach((button) => {
      button.textContent = t(button.dataset.view);
    });
    els.saveStatus.textContent = t("saved");
    populateLeagueFilter();
    populateRosterSelect();
    populatePositionFilter();
    populateSortControls();
    populateQualityFilter();
  }

  function renderCurrent() {
    if (state.screen === "setup") renderSetup();
    else renderApp();
  }

  function populateLeagueFilter() {
    const current = els.leagueFilter.value;
    els.leagueFilter.innerHTML = `<option value="">${escapeHtml(t("allLeagues"))}</option>` +
      DATA.leagues
        .map((league) => `<option value="${escapeHtml(league.id)}">${escapeHtml(league.name)}</option>`)
        .join("");
    els.leagueFilter.value = current;
  }

  function populateRosterSelect() {
    const current = els.rosterSelect.value || state.activeRoster;
    els.rosterSelect.innerHTML = ROSTER_ORDER
      .map((key) => `<option value="${key}">${escapeHtml(rosterLabel(key))}</option>`)
      .join("");
    els.rosterSelect.value = current;
  }

  function populatePositionFilter() {
    const current = els.positionFilter.value;
    els.positionFilter.innerHTML = `<option value="">${escapeHtml(t("allPositions"))}</option>` +
      BASE_POSITIONS.map((position) => `<option value="${position}">${position}</option>`).join("");
    els.positionFilter.value = current;
  }

  function populateSortControls() {
    const sortOptions = [
      ["position", t("sortPosition")],
      ["name", t("sortName")],
      ["age", t("sortAge")],
      ["ovr", t("sortOvr")],
      ["potential", t("sortPotential")],
      ["height", t("sortHeight")],
      ["nationality", t("sortNationality")],
      ["foot", t("sortFoot")],
      ["qualityStars", t("sortQualityStars")]
    ];
    const searchOptions = [
      ["ovr", t("sortOvr")],
      ["potential", t("sortPotential")],
      ["age", t("sortAge")],
      ["height", t("sortHeight")],
      ["qualityStars", t("sortQualityStars")],
      ["name", t("sortName")],
      ["team", t("sortTeam")],
      ["roster", t("sortRoster")]
    ];
    const directionOptions = [
      ["desc", t("highToLow")],
      ["asc", t("lowToHigh")]
    ];
    setSelectOptions(els.rosterSortField, sortOptions, state.rosterSortField);
    setSelectOptions(els.rosterSortDir, directionOptions, state.rosterSortDir);
    setSelectOptions(els.globalSortField, searchOptions, state.searchSortField);
    setSelectOptions(els.globalSortDir, directionOptions, state.searchSortDir);
  }

  function populateQualityFilter() {
    const qualities = unique([...OUTFIELD_QUALITIES, ...KEEPER_QUALITIES]).sort((a, b) =>
      translateQuality(a).localeCompare(translateQuality(b))
    );
    setSelectOptions(
      els.globalQualityFilter,
      [["", t("allQualities")], ...qualities.map((quality) => [quality, translateQuality(quality)])],
      els.globalQualityFilter.value
    );
    setSelectOptions(
      els.globalQualityStars,
      [["", t("minStars")], ["1", "★"], ["2", "★★"], ["3", "★★★"], ["4", "★★★★"], ["5", "★★★★★"], ["6", "★★★★★★"]],
      els.globalQualityStars.value
    );
  }

  function setSelectOptions(select, options, selectedValue) {
    if (!select) return;
    select.innerHTML = options
      .map(([value, label]) => `<option value="${escapeHtml(value)}">${escapeHtml(label)}</option>`)
      .join("");
    if (options.some(([value]) => value === selectedValue)) select.value = selectedValue;
  }

  function renderSetup() {
    state.screen = "setup";
    els.setupScreen.classList.add("active");
    els.mainScreen.classList.remove("active");
    els.exportBtn.classList.add("hidden");
    renderSetupPool();
    renderSelectedTeams();
    updateYearLabel();
  }

  function renderSetupPool() {
    const search = els.teamSearch.value.trim().toLowerCase();
    const leagueId = els.leagueFilter.value;
    const selectedIds = new Set(setupSelection.map((team) => team.id));
    const teams = DATA.teams.filter((team) => {
      const matchesSearch = !search || [team.name, team.league, team.country].some((field) => field.toLowerCase().includes(search));
      const matchesLeague = !leagueId || team.leagueId === leagueId;
      return matchesSearch && matchesLeague;
    });

    els.teamPoolMeta.textContent = `${teams.length} clubs`;
    els.teamPool.innerHTML = teams.map((team) => teamCardHtml(team, selectedIds.has(team.id))).join("");
    els.teamPool.querySelectorAll("[data-team-id]").forEach((button) => {
      button.addEventListener("click", () => toggleSetupTeam(button.dataset.teamId));
    });
  }

  function teamCardHtml(team, selected) {
    return `
      <article class="team-card ${selected ? "selected" : ""}">
        <div class="crest" style="${crestStyle(team)}">${escapeHtml(initials(team.name))}</div>
        <div>
          <h3>${escapeHtml(team.name)}</h3>
          <p>${escapeHtml(team.league)} · ${escapeHtml(team.country)}</p>
          <div class="rating-pills">
            <span class="pill">Y ${team.youthLevel}</span>
            <span class="pill">D ${team.developmentLevel}</span>
          </div>
        </div>
        <button type="button" class="small ${selected ? "danger" : "secondary"}" data-team-id="${escapeHtml(team.id)}">
          ${selected ? escapeHtml(t("remove")) : escapeHtml(t("add"))}
        </button>
      </article>
    `;
  }

  function renderSelectedTeams() {
    els.selectedMeta.textContent = t("selectedTeams", { count: setupSelection.length });
    if (!setupSelection.length) {
      els.selectedTeams.innerHTML = `<div class="empty-state">${escapeHtml(t("emptySelection"))}</div>`;
      return;
    }
    els.selectedTeams.innerHTML = setupSelection.map((team) => `
      <article class="selected-card">
        <div>
          <h3>${escapeHtml(team.name)}</h3>
          <p>${escapeHtml(team.league)} · ${escapeHtml(team.country)}</p>
        </div>
        <button class="small danger" type="button" data-remove-selected="${escapeHtml(team.id)}">${escapeHtml(t("remove"))}</button>
      </article>
    `).join("");
    els.selectedTeams.querySelectorAll("[data-remove-selected]").forEach((button) => {
      button.addEventListener("click", () => {
        setupSelection = setupSelection.filter((team) => team.id !== button.dataset.removeSelected);
        renderSetup();
      });
    });
  }

  function toggleSetupTeam(teamId) {
    if (setupSelection.some((team) => team.id === teamId)) {
      setupSelection = setupSelection.filter((team) => team.id !== teamId);
    } else {
      const seed = DATA.teams.find((team) => team.id === teamId);
      if (seed) setupSelection.push(deepClone(seed));
    }
    renderSetup();
  }

  function selectVisibleLeague() {
    const leagueId = els.leagueFilter.value || DATA.leagues[0].id;
    const existing = new Set(setupSelection.map((team) => team.id));
    DATA.teams
      .filter((team) => team.leagueId === leagueId)
      .forEach((team) => {
        if (!existing.has(team.id)) setupSelection.push(deepClone(team));
      });
    renderSetup();
  }

  function addCustomTeam() {
    const name = els.customName.value.trim();
    const country = els.customCountry.value.trim();
    const league = els.customLeague.value.trim();
    if (!name || !country || !league) return;
    const team = {
      id: `custom-${slugify(name)}-${Date.now().toString(36)}`,
      name,
      country,
      league,
      leagueId: `custom-${slugify(league)}`,
      nationality: DATA.nationalities[country] ? country : "England",
      youthLevel: clamp(toInt(els.customYouth.value, 3), 1, 7),
      developmentLevel: clamp(toInt(els.customDevelopment.value, 3), 1, 7),
      colors: randomPalette(),
      custom: true
    };
    setupSelection.push(team);
    els.customTeamForm.reset();
    els.customYouth.value = 3;
    els.customDevelopment.value = 3;
    renderSetup();
  }

  function buildSetup() {
    if (!setupSelection.length) {
      window.alert(t("noTeams"));
      return;
    }
    const mode = document.querySelector("input[name='generationMode']:checked").value;
    nameRegistry = new Set();
    state.currentYear = BASE_YEAR;
    state.activeView = "rosters";
    state.activeRoster = "u23";
    state.transfers = [];
    state.lastSimulation = null;
    state.teams = setupSelection.map((seed) => instantiateTeam(seed, mode));
    state.selectedTeamId = state.teams[0].id;
    renderApp();
    persist();
  }

  function buildDemo() {
    const demoIds = ["eng-arsenal", "esp-barcelona", "ger-bayern-munich", "ned-ajax"];
    setupSelection = DATA.teams.filter((team) => demoIds.includes(team.id)).map(deepClone);
    if (setupSelection.length < 4) setupSelection = DATA.teams.slice(0, 4).map(deepClone);
    buildSetup();
  }

  function instantiateTeam(seed, mode) {
    const team = {
      id: seed.id,
      name: seed.name,
      country: seed.country,
      league: seed.league,
      leagueId: seed.leagueId,
      nationality: seed.nationality || seed.country,
      youthLevel: clamp(seed.youthLevel, 1, 7),
      developmentLevel: clamp(seed.developmentLevel, 1, 7),
      colors: seed.colors || randomPalette(),
      rosters: {
        u23: [],
        u19: [],
        u15: [],
        u11: [],
        professional: []
      }
    };

    if (mode === "known") {
      const knownPlayers = DATA.knownPlayers[team.id] || [];
      knownPlayers.forEach((player) => {
        const normalized = normalizeKnownPlayer(player, team);
        team.rosters[rosterKeyByAge(normalized.age)].push(normalized);
        nameRegistry.add(normalized.name.toLowerCase());
      });
    }

    GENERATION_ROSTERS.forEach((rosterKey) => {
      fillRoster(team, rosterKey);
    });
    return team;
  }

  function fillRoster(team, rosterKey) {
    const target = 33;
    const roster = team.rosters[rosterKey];
    const neededByPosition = Object.fromEntries(BASE_POSITIONS.map((position) => [position, 3]));
    roster.forEach((player) => {
      const main = player.positions[0];
      if (neededByPosition[main] > 0) neededByPosition[main] -= 1;
    });
    BASE_POSITIONS.forEach((position) => {
      while (neededByPosition[position] > 0) {
        roster.push(generatePlayer(team, rosterKey, position));
        neededByPosition[position] -= 1;
      }
    });
    while (roster.length < target) {
      roster.push(generatePlayer(team, rosterKey, pick(BASE_POSITIONS)));
    }
    roster.sort(sortPlayers);
  }

  function generatePlayer(team, rosterKey, primaryPosition) {
    const range = ROSTERS[rosterKey].range;
    const age = randomInt(range[0], range[1]);
    const nationality = chooseNationality(team);
    const name = createUniqueName(nationality);
    const positions = choosePositions(primaryPosition);
    const traits = [];
    let potential = generatePotential(team);

    if (Math.random() < 0.025) {
      potential = randomInt(65, 75);
      traits.push("False positive");
    }

    let hiddenPotential = null;
    if (potential >= 75 && Math.random() < 0.08) {
      traits.push("Late bloomer");
      hiddenPotential = clamp(potential + randomInt(3, 10), potential, 96);
      potential = clamp(potential - randomInt(2, 7), 65, 90);
    }

    if (potential >= 88 && Math.random() < (potential >= 92 ? 0.24 : 0.12)) {
      traits.push("Goat");
    }

    const height = generateHeight(primaryPosition, age);
    const ovr = generateInitialOvr(age, potential, team, traits);

    return {
      id: makeId("p"),
      name,
      nationality,
      age,
      positions,
      height,
      foot: chooseFoot(primaryPosition),
      ovr,
      potential,
      hiddenPotential,
      qualities: generateQualities(primaryPosition, ovr, potential),
      traits,
      source: "generated",
      history: [],
      notes: []
    };
  }

  function normalizeKnownPlayer(player, team) {
    return {
      id: player.id || makeId("k"),
      name: player.name,
      nationality: player.nationality || team.nationality,
      age: clamp(player.age, 6, 35),
      positions: normalizePositions(player.positions || ["CM"]),
      height: clamp(player.height || 175, 120, 215),
      foot: FEET.includes(player.foot) ? player.foot : "Right",
      ovr: clamp(player.ovr || 45, 0, 99),
      potential: clamp(player.potential || 70, 0, 99),
      hiddenPotential: player.hiddenPotential || null,
      qualities: normalizeQualities(player.qualities || []),
      traits: normalizeTraits(player.traits || []),
      source: "known",
      history: player.history || [],
      notes: player.notes || []
    };
  }

  function renderApp() {
    state.screen = "app";
    if (!state.teams.length) {
      renderSetup();
      return;
    }
    if (!state.selectedTeamId || !getTeam(state.selectedTeamId)) state.selectedTeamId = state.teams[0].id;
    els.setupScreen.classList.remove("active");
    els.mainScreen.classList.add("active");
    els.exportBtn.classList.remove("hidden");
    updateYearLabel();
    renderTeamTabs();
    renderViews();
    persist();
  }

  function renderTeamTabs() {
    els.teamTabs.innerHTML = state.teams.map((team) => `
      <button class="team-tab ${team.id === state.selectedTeamId ? "active" : ""}" type="button" data-tab-team="${escapeHtml(team.id)}">
        <span class="crest" style="${crestStyle(team)}">${escapeHtml(initials(team.name))}</span>
        <span>${escapeHtml(team.name)}</span>
      </button>
    `).join("");
    els.teamTabs.querySelectorAll("[data-tab-team]").forEach((button) => {
      button.addEventListener("click", () => {
        state.selectedTeamId = button.dataset.tabTeam;
        renderApp();
      });
    });
  }

  function renderViews() {
    $$(".view-tab").forEach((button) => {
      button.classList.toggle("active", button.dataset.view === state.activeView);
    });
    ["rosters", "transfers", "simulation", "search"].forEach((view) => {
      $(`#${view}View`).classList.toggle("active", state.activeView === view);
    });
    if (state.activeView === "rosters") renderRosterView();
    if (state.activeView === "transfers") renderTransferView();
    if (state.activeView === "simulation") renderSimulationView();
    if (state.activeView === "search") renderSearchView();
  }

  function renderRosterView() {
    const team = getActiveTeam();
    if (!team) return;
    els.activeTeamCrest.textContent = initials(team.name);
    els.activeTeamCrest.setAttribute("style", crestStyle(team));
    els.activeTeamName.textContent = team.name;
    els.activeTeamLeague.textContent = `${team.league} · ${team.country}`;
    els.teamYouthInput.value = team.youthLevel;
    els.teamDevInput.value = team.developmentLevel;
    els.rosterSelect.value = state.activeRoster;
    els.rosterSortField.value = state.rosterSortField;
    els.rosterSortDir.value = state.rosterSortDir;
    const roster = team.rosters[state.activeRoster] || [];
    const avg = roster.length ? Math.round(roster.reduce((sum, player) => sum + player.ovr, 0) / roster.length) : 0;
    els.rosterMeta.textContent = `${rosterLabel(state.activeRoster)} · ${roster.length} players · AVG ${avg}`;
    renderPlayers();
  }

  function renderPlayers() {
    const team = getActiveTeam();
    if (!team) return;
    const search = els.playerSearch.value.trim().toLowerCase();
    const position = els.positionFilter.value;
    const players = (team.rosters[state.activeRoster] || []).filter((player) => {
      const matchesSearch = !search || [player.name, player.nationality, player.positions.join(" ")].some((field) => field.toLowerCase().includes(search));
      const matchesPosition = !position || player.positions.includes(position);
      return matchesSearch && matchesPosition;
    }).sort((a, b) => comparePlayers(a, b, state.rosterSortField, state.rosterSortDir));

    if (!players.length) {
      els.playerTable.innerHTML = `<div class="empty-state">${escapeHtml(t("noPlayers"))}</div>`;
      return;
    }

    els.playerTable.innerHTML = players.map((player) => playerCardHtml(player, team)).join("");
    els.playerTable.querySelectorAll("[data-edit-player]").forEach((button) => {
      button.addEventListener("click", () => openPlayerDialog(button.dataset.editPlayer, state.activeRoster));
    });
  }

  function playerCardHtml(player, team) {
    const growth = player.traits.length ? player.traits.map((trait) => `<span class="trait">${escapeHtml(translateTrait(trait))}</span>`).join("") : "";
    const qualities = player.qualities.slice(0, 5).map((quality) => `<span class="quality">${escapeHtml(translateQuality(quality.name))} ${stars(quality.level)}</span>`).join("");
    return `
      <article class="player-card">
        <div class="player-main">
          <button type="button" class="link-button player-name" data-open-player="${escapeHtml(player.id)}">${escapeHtml(player.name)}</button>
          <div class="player-sub">${escapeHtml(player.nationality)} · ${player.age} · ${player.height}cm · ${escapeHtml(translateFoot(player.foot))}</div>
          <div class="trait-list">${growth}</div>
        </div>
        <div>
          <strong>${escapeHtml(player.positions.join(" / "))}</strong>
          <div class="player-sub">${escapeHtml(player.source === "known" ? t("known") : t("generated"))}</div>
        </div>
        <div class="ovr-block">
          <div class="rating-box"><strong>${player.ovr}</strong><span>${escapeHtml(t("ovr"))}</span></div>
          <div class="rating-box"><strong>${player.potential}</strong><span>${escapeHtml(t("potential"))}</span></div>
        </div>
        <div class="quality-list">${qualities}</div>
        <div class="player-actions">
          <button type="button" class="secondary small" data-edit-player="${escapeHtml(player.id)}">${escapeHtml(t("edit"))}</button>
        </div>
      </article>
    `;
  }

  function renderTransferView() {
    const options = [];
    state.teams.forEach((team) => {
      ROSTER_ORDER.forEach((rosterKey) => {
        team.rosters[rosterKey].forEach((player) => {
          options.push({ team, rosterKey, player });
        });
      });
    });
    els.transferPlayerSelect.innerHTML = options.map(({ team, rosterKey, player }) => `
      <option value="${escapeHtml(team.id)}|${escapeHtml(rosterKey)}|${escapeHtml(player.id)}">
        ${escapeHtml(player.name)} · ${escapeHtml(team.name)} · ${escapeHtml(rosterLabel(rosterKey))}
      </option>
    `).join("");
    els.transferTeamSelect.innerHTML = state.teams.map((team) => `
      <option value="${escapeHtml(team.id)}">${escapeHtml(team.name)}</option>
    `).join("");
    if (state.selectedTeamId) els.transferTeamSelect.value = state.selectedTeamId;

    if (!state.transfers.length) {
      els.transferList.innerHTML = `<div class="empty-state">${escapeHtml(t("noTransfers"))}</div>`;
      return;
    }
    els.transferList.innerHTML = state.transfers.slice().reverse().map((item) => `
      <div class="transfer-row">
        <div>
          ${item.playerId ? `<button type="button" class="link-button" data-open-player="${escapeHtml(item.playerId)}">${escapeHtml(item.playerName)}</button>` : `<strong>${escapeHtml(item.playerName)}</strong>`}
          <p class="tiny">${escapeHtml(item.from)} -> ${escapeHtml(item.to)} · ${escapeHtml(item.roster)}</p>
        </div>
        <span class="pill">${item.year}</span>
      </div>
    `).join("");
  }

  function renderSimulationView() {
    renderSimulationOutput();
  }

  function renderSimulationOutput() {
    const sim = state.lastSimulation;
    if (!sim) {
      els.simulationOutput.innerHTML = `<div class="empty-state">${escapeHtml(t("runSimulation"))}</div>`;
      return;
    }
    const search = els.reportSearch.value.trim().toLowerCase();
    const standings = sim.standings.map((row, index) => `
      <div class="standing-row">
        <strong>${index + 1}</strong>
        <strong>${escapeHtml(row.teamName)}</strong>
        <span>${row.played}</span><span>${row.won}</span><span>${row.drawn}</span>
        <span>${row.lost}</span><span>${row.gf}</span><span>${row.ga}</span><strong>${row.points}</strong>
      </div>
    `).join("");
    const reports = sim.reports.map((report) => reportHtml(report, search)).join("");
    els.simulationOutput.innerHTML = `
      <section>
        <h2>${escapeHtml(t("standings"))}</h2>
        <div class="standings">
          <div class="standing-row header">
            <span>#</span><span>Team</span><span>P</span><span>W</span><span>D</span><span>L</span><span>GF</span><span>GA</span><span>Pts</span>
          </div>
          ${standings}
        </div>
      </section>
      <section>
        <h2>${escapeHtml(t("reports"))}</h2>
        <div class="reports">${reports}</div>
      </section>
    `;
  }

  function renderSearchView() {
    if (!state.teams.length) return;
    const nameSearch = els.globalSearchName.value.trim().toLowerCase();
    const quality = els.globalQualityFilter.value;
    const minStars = toOptionalInt(els.globalQualityStars.value);
    const minAge = toOptionalInt(els.globalAgeMin.value);
    const maxAge = toOptionalInt(els.globalAgeMax.value);
    const minOvr = toOptionalInt(els.globalOvrMin.value);
    const maxOvr = toOptionalInt(els.globalOvrMax.value);
    const minPotential = toOptionalInt(els.globalPotentialMin.value);
    const maxPotential = toOptionalInt(els.globalPotentialMax.value);

    const results = allPlayers()
      .filter(({ player, team, rosterKey }) => {
        const qualityMatch = !quality || player.qualities.some((item) =>
          item.name === quality && (!minStars || item.level >= minStars)
        );
        const noQualityButStars = !quality && minStars
          ? player.qualities.some((item) => item.level >= minStars)
          : true;
        return (!nameSearch || [player.name, team.name, player.nationality, player.positions.join(" "), rosterLabel(rosterKey)].some((field) => field.toLowerCase().includes(nameSearch))) &&
          qualityMatch &&
          noQualityButStars &&
          rangeMatches(player.age, minAge, maxAge) &&
          rangeMatches(player.ovr, minOvr, maxOvr) &&
          rangeMatches(player.potential, minPotential, maxPotential);
      })
      .sort((a, b) => comparePlayerContexts(a, b, state.searchSortField, state.searchSortDir));

    els.searchMeta.textContent = t("results", { count: results.length });
    if (!results.length) {
      els.searchResults.innerHTML = `<div class="empty-state">${escapeHtml(t("noPlayers"))}</div>`;
      return;
    }
    els.searchResults.innerHTML = results.slice(0, 250).map(searchResultHtml).join("");
  }

  function searchResultHtml({ player, team, rosterKey }) {
    const qualities = player.qualities.slice(0, 4).map((quality) =>
      `<span class="quality">${escapeHtml(translateQuality(quality.name))} ${stars(quality.level)}</span>`
    ).join("");
    const traits = player.traits.map((trait) =>
      `<span class="trait">${escapeHtml(translateTrait(trait))}</span>`
    ).join("");
    return `
      <article class="player-card">
        <div class="player-main">
          <button type="button" class="link-button player-name" data-open-player="${escapeHtml(player.id)}">${escapeHtml(player.name)}</button>
          <div class="player-sub">${escapeHtml(team.name)} · ${escapeHtml(rosterLabel(rosterKey))} · ${escapeHtml(player.nationality)}</div>
          <div class="trait-list">${traits}</div>
        </div>
        <div>
          <strong>${escapeHtml(player.positions.join(" / "))}</strong>
          <div class="player-sub">${player.age} · ${player.height}cm · ${escapeHtml(translateFoot(player.foot))}</div>
        </div>
        <div class="ovr-block">
          <div class="rating-box"><strong>${player.ovr}</strong><span>${escapeHtml(t("ovr"))}</span></div>
          <div class="rating-box"><strong>${player.potential}</strong><span>${escapeHtml(t("potential"))}</span></div>
        </div>
        <div class="quality-list">${qualities}</div>
        <span class="pill">${escapeHtml(team.league)}</span>
      </article>
    `;
  }

  function reportHtml(report, search) {
    const filtered = search
      ? report.rows.filter((row) => row.playerName.toLowerCase().includes(search))
      : report.rows;
    if (!filtered.length) return "";
    return `
      <details class="report-block">
        <summary>${escapeHtml(translateReportTitle(report.title))}</summary>
        ${filtered.slice(0, 12).map((row, index) => `
          <div class="report-row">
            <strong>${index + 1}</strong>
            <div>
              <button type="button" class="link-button" data-open-player="${escapeHtml(row.playerId)}">${escapeHtml(row.playerName)}</button>
              <p class="tiny">${escapeHtml(row.teamName)} · ${escapeHtml(row.positions)}</p>
            </div>
            <span class="pill">${escapeHtml(row.context)}</span>
            <strong>${escapeHtml(row.value)}</strong>
          </div>
        `).join("")}
      </details>
    `;
  }

  function openPlayerDetail(playerId) {
    const context = allPlayers().find(({ player }) => player.id === playerId);
    if (!context) return;
    const { player, team, rosterKey } = context;
    els.playerDetailTitle.textContent = player.name;
    const qualities = player.qualities.length
      ? player.qualities.map((quality) => `<span class="quality">${escapeHtml(translateQuality(quality.name))} ${stars(quality.level)}</span>`).join("")
      : `<span class="tiny">${escapeHtml(t("qualities"))}: -</span>`;
    const traits = player.traits.length
      ? player.traits.map((trait) => `<span class="trait">${escapeHtml(translateTrait(trait))}</span>`).join("")
      : "";
    const history = (player.history || []).slice(0, 12);
    els.playerDetailContent.innerHTML = `
      <div class="detail-grid">
        ${detailStat(t("currentTeam"), team.name)}
        ${detailStat(t("currentRoster"), rosterLabel(rosterKey))}
        ${detailStat(t("age"), player.age)}
        ${detailStat(t("positions"), player.positions.join(" / "))}
        ${detailStat(t("nationality"), player.nationality)}
        ${detailStat(t("height"), `${player.height}cm`)}
        ${detailStat(t("foot"), translateFoot(player.foot))}
        ${detailStat(t("ovr"), player.ovr)}
        ${detailStat(t("potential"), player.potential)}
        ${detailStat(t("source"), player.source)}
      </div>
      <div class="quality-list">${qualities}</div>
      <div class="trait-list">${traits}</div>
      <section>
        <h3>${escapeHtml(t("seasonHistory"))}</h3>
        ${history.length ? historyTable(history) : `<div class="empty-state">${escapeHtml(t("noHistory"))}</div>`}
      </section>
    `;
    if (typeof els.playerDetailDialog.showModal === "function") els.playerDetailDialog.showModal();
    else els.playerDetailDialog.setAttribute("open", "open");
  }

  function closePlayerDetail() {
    if (typeof els.playerDetailDialog.close === "function") els.playerDetailDialog.close();
    else els.playerDetailDialog.removeAttribute("open");
  }

  function detailStat(label, value) {
    return `<div class="detail-stat"><span>${escapeHtml(label)}</span><strong>${escapeHtml(value)}</strong></div>`;
  }

  function historyTable(history) {
    return `
      <div class="history-table">
        <div class="history-row header">
          <span>${escapeHtml(t("year"))}</span><span>${escapeHtml(t("recordTeam"))}</span><span>G</span><span>A</span><span>Ch</span><span>Pass%</span><span>Tkl</span><span>Int</span><span>CS</span><span>HS</span>
        </div>
        ${history.map((record) => `
          <div class="history-row">
            <strong>${record.year}</strong>
            <span>${escapeHtml(record.teamName)} · ${escapeHtml(rosterLabel(record.rosterKey))}</span>
            <span>${record.goals}</span>
            <span>${record.assists}</span>
            <span>${record.chances}</span>
            <span>${record.passAccuracy}%</span>
            <span>${record.tackles}</span>
            <span>${record.interceptions}</span>
            <span>${record.cleanSheets}</span>
            <span>${record.hardSaves}</span>
          </div>
        `).join("")}
      </div>
    `;
  }

  function saveTeamSettings() {
    const team = getActiveTeam();
    if (!team) return;
    team.youthLevel = clamp(toInt(els.teamYouthInput.value, team.youthLevel), 1, 7);
    team.developmentLevel = clamp(toInt(els.teamDevInput.value, team.developmentLevel), 1, 7);
    renderApp();
    persist();
  }

  function autoAddPlayer() {
    const team = getActiveTeam();
    if (!team) return;
    const rosterKey = state.activeRoster === "professional" ? "u23" : state.activeRoster;
    const counts = Object.fromEntries(BASE_POSITIONS.map((position) => [position, 0]));
    team.rosters[rosterKey].forEach((player) => {
      if (counts[player.positions[0]] !== undefined) counts[player.positions[0]] += 1;
    });
    const position = BASE_POSITIONS.slice().sort((a, b) => counts[a] - counts[b])[0];
    team.rosters[rosterKey].push(generatePlayer(team, rosterKey, position));
    team.rosters[rosterKey].sort(sortPlayers);
    state.activeRoster = rosterKey;
    renderRosterView();
    persist();
  }

  function openManualPlayerDialog() {
    const rosterKey = state.activeRoster === "professional" ? "u23" : state.activeRoster;
    const [minAge, maxAge] = ROSTERS[rosterKey].range;
    editingContext = { mode: "create", teamId: state.selectedTeamId, rosterKey, playerId: null };
    els.playerDialogTitle.textContent = t("manualAdd");
    els.playerId.value = "";
    els.playerNameInput.value = "";
    els.playerNationalityInput.value = getActiveTeam().nationality || getActiveTeam().country;
    els.playerAgeInput.value = randomInt(minAge, maxAge);
    els.playerPositionsInput.value = "CM";
    els.playerHeightInput.value = 175;
    els.playerFootInput.value = "Right";
    els.playerOvrInput.value = 40;
    els.playerPotentialInput.value = 70;
    els.playerQualitiesInput.value = "Passing:2, Teamwork:2";
    els.playerTraitsInput.value = "";
    els.deletePlayerBtn.classList.add("hidden");
    els.promotePlayerBtn.classList.add("hidden");
    showDialog();
  }

  function openPlayerDialog(playerId, rosterKey) {
    const team = getActiveTeam();
    const player = team.rosters[rosterKey].find((item) => item.id === playerId);
    if (!player) return;
    editingContext = { mode: "edit", teamId: team.id, rosterKey, playerId };
    els.playerDialogTitle.textContent = player.name;
    els.playerId.value = player.id;
    els.playerNameInput.value = player.name;
    els.playerNationalityInput.value = player.nationality;
    els.playerAgeInput.value = player.age;
    els.playerPositionsInput.value = player.positions.join(", ");
    els.playerHeightInput.value = player.height;
    els.playerFootInput.value = player.foot;
    els.playerOvrInput.value = player.ovr;
    els.playerPotentialInput.value = player.potential;
    els.playerQualitiesInput.value = player.qualities.map((quality) => `${quality.name}:${quality.level}`).join(", ");
    els.playerTraitsInput.value = player.traits.join(", ");
    els.deletePlayerBtn.classList.remove("hidden");
    els.promotePlayerBtn.classList.toggle("hidden", rosterKey === "professional");
    showDialog();
  }

  function showDialog() {
    if (typeof els.playerDialog.showModal === "function") els.playerDialog.showModal();
    else els.playerDialog.setAttribute("open", "open");
  }

  function closePlayerDialog() {
    if (typeof els.playerDialog.close === "function") els.playerDialog.close();
    else els.playerDialog.removeAttribute("open");
  }

  function savePlayerFromDialog(event) {
    event.preventDefault();
    if (!editingContext) return;
    const team = getTeam(editingContext.teamId);
    const targetRoster = editingContext.rosterKey;
    const nextName = els.playerNameInput.value.trim();
    if (!nextName) return;
    const duplicate = allPlayers()
      .some(({ player }) => player.name.toLowerCase() === nextName.toLowerCase() && player.id !== editingContext.playerId);
    if (duplicate) {
      window.alert("Player names must be unique.");
      return;
    }
    const nextPlayer = {
      id: editingContext.playerId || makeId("m"),
      name: nextName,
      nationality: els.playerNationalityInput.value.trim() || team.nationality,
      age: clamp(toInt(els.playerAgeInput.value, 16), 6, 35),
      positions: normalizePositions(els.playerPositionsInput.value),
      height: clamp(toInt(els.playerHeightInput.value, 175), 120, 215),
      foot: FEET.includes(els.playerFootInput.value) ? els.playerFootInput.value : "Right",
      ovr: clamp(toInt(els.playerOvrInput.value, 40), 0, 99),
      potential: clamp(toInt(els.playerPotentialInput.value, 70), 0, 99),
      hiddenPotential: null,
      qualities: parseQualities(els.playerQualitiesInput.value),
      traits: normalizeTraits(els.playerTraitsInput.value),
      source: editingContext.mode === "create" ? "manual" : getExistingSource(team, targetRoster, editingContext.playerId),
      history: getExistingHistory(team, targetRoster, editingContext.playerId),
      notes: []
    };

    if (editingContext.mode === "create") {
      team.rosters[targetRoster].push(nextPlayer);
    } else {
      const roster = team.rosters[targetRoster];
      const index = roster.findIndex((player) => player.id === editingContext.playerId);
      if (index >= 0) roster[index] = nextPlayer;
    }
    team.rosters[targetRoster].sort(sortPlayers);
    rebuildNameRegistry();
    closePlayerDialog();
    renderRosterView();
    persist();
  }

  function getExistingSource(team, rosterKey, playerId) {
    const player = team.rosters[rosterKey].find((item) => item.id === playerId);
    return player ? player.source : "manual";
  }

  function getExistingHistory(team, rosterKey, playerId) {
    const player = playerId ? team.rosters[rosterKey].find((item) => item.id === playerId) : null;
    return player && Array.isArray(player.history) ? player.history : [];
  }

  function deleteEditingPlayer() {
    if (!editingContext || editingContext.mode !== "edit") return;
    const team = getTeam(editingContext.teamId);
    team.rosters[editingContext.rosterKey] = team.rosters[editingContext.rosterKey]
      .filter((player) => player.id !== editingContext.playerId);
    closePlayerDialog();
    renderRosterView();
    persist();
  }

  function promoteEditingPlayer() {
    if (!editingContext || editingContext.mode !== "edit") return;
    const team = getTeam(editingContext.teamId);
    const roster = team.rosters[editingContext.rosterKey];
    const index = roster.findIndex((player) => player.id === editingContext.playerId);
    if (index < 0) return;
    const [player] = roster.splice(index, 1);
    player.promotedYear = state.currentYear;
    team.rosters.professional.push(player);
    team.rosters.professional.sort(sortPlayers);
    closePlayerDialog();
    renderRosterView();
    persist();
  }

  function transferPlayer() {
    const value = els.transferPlayerSelect.value;
    const destinationId = els.transferTeamSelect.value;
    if (!value || !destinationId) return;
    const [fromTeamId, rosterKey, playerId] = value.split("|");
    if (fromTeamId === destinationId) return;
    const fromTeam = getTeam(fromTeamId);
    const toTeam = getTeam(destinationId);
    const fromRoster = fromTeam.rosters[rosterKey];
    const index = fromRoster.findIndex((player) => player.id === playerId);
    if (index < 0) return;
    const [player] = fromRoster.splice(index, 1);
    const targetRoster = rosterKey === "professional" ? "professional" : rosterKeyByAge(player.age);
    toTeam.rosters[targetRoster].push(player);
    toTeam.rosters[targetRoster].sort(sortPlayers);
    state.transfers.push({
      year: state.currentYear,
      playerId: player.id,
      playerName: player.name,
      from: fromTeam.name,
      to: toTeam.name,
      roster: rosterLabel(targetRoster)
    });
    state.selectedTeamId = destinationId;
    renderApp();
    persist(t("transferDone"));
  }

  function ageOneYear() {
    state.currentYear += 1;
    state.teams.forEach((team) => {
      const nextRosters = { u23: [], u19: [], u15: [], u11: [], professional: [] };
      ROSTER_ORDER.forEach((rosterKey) => {
        team.rosters[rosterKey].forEach((player) => {
          player.age += 1;
          if (rosterKey === "professional") {
            nextRosters.professional.push(player);
            return;
          }
          applyPotentialDrift(player, team);
          applyGrowth(player, team);
          player.height = growHeight(player);
          nextRosters[rosterKeyByAge(player.age)].push(player);
        });
      });
      team.rosters = nextRosters;
      ROSTER_ORDER.forEach((key) => team.rosters[key].sort(sortPlayers));
    });
    updateYearLabel();
    renderApp();
    persist(t("aged"));
  }

  function applyPotentialDrift(player, team) {
    if (player.age > 15) {
      if (player.traits.includes("Late bloomer") && player.hiddenPotential && player.age >= randomInt(22, 30) && Math.random() < 0.2) {
        player.potential = Math.max(player.potential, player.hiddenPotential);
        player.hiddenPotential = null;
      }
      return;
    }
    const positiveChance = (team.youthLevel * 0.012) + (team.developmentLevel * 0.006);
    const negativeChance = Math.max(0, (4 - team.developmentLevel) * 0.012);
    if (Math.random() < positiveChance) player.potential = clamp(player.potential + randomInt(1, 2), 0, 99);
    if (Math.random() < negativeChance) player.potential = clamp(player.potential - 1, 0, 99);
  }

  function applyGrowth(player, team) {
    const target = projectedOvr(player.age, player.potential, team, player.traits);
    const gap = target - player.ovr;
    const devFactor = 0.6 + team.developmentLevel * 0.11;
    let growth = Math.max(0, gap) * (0.16 + devFactor * 0.045) + Math.random() * 1.35;
    if (player.traits.includes("Goat") && player.age <= 18) growth *= 1.7;
    if (player.traits.includes("False positive") && player.age <= 19) growth *= 1.6;
    if (player.traits.includes("Late bloomer") && player.age < 20) growth *= 0.45;
    if (player.traits.includes("Late bloomer") && player.age >= 21) growth *= 1.45;
    if (team.developmentLevel <= 2 && player.potential >= 80) growth *= 0.65;
    const floor = maturityFloor(player.age, player.potential, player.traits);
    player.ovr = clamp(Math.max(floor, Math.round(player.ovr + growth)), 0, Math.min(99, player.potential + 2));
  }

  function growHeight(player) {
    if (player.age > 22) return player.height;
    const growth = player.age < 16 ? randomInt(1, 4) : player.age < 19 ? randomInt(0, 3) : randomInt(0, 1);
    return clamp(player.height + growth, 120, 215);
  }

  function runSimulation() {
    const rosterKey = els.simulationRoster.value;
    state.lastSimulation = simulateLeague(rosterKey);
    renderSimulationOutput();
    persist();
  }

  function simulateLeague(rosterKey) {
    const table = new Map();
    const teamMetrics = new Map();
    state.teams.forEach((team) => {
      table.set(team.id, { teamId: team.id, teamName: team.name, played: 0, won: 0, drawn: 0, lost: 0, gf: 0, ga: 0, points: 0 });
      teamMetrics.set(team.id, teamMetric(team, rosterKey));
    });

    for (let i = 0; i < state.teams.length; i += 1) {
      for (let j = i + 1; j < state.teams.length; j += 1) {
        playFixture(state.teams[i], state.teams[j], table, teamMetrics);
        playFixture(state.teams[j], state.teams[i], table, teamMetrics);
      }
    }

    const standings = Array.from(table.values()).sort((a, b) =>
      b.points - a.points ||
      (b.gf - b.ga) - (a.gf - a.ga) ||
      b.gf - a.gf ||
      a.teamName.localeCompare(b.teamName)
    );
    const runId = makeId("season");

    return {
      year: state.currentYear,
      rosterKey,
      standings,
      reports: generateReports(rosterKey, standings, teamMetrics, runId)
    };
  }

  function playFixture(home, away, table, metrics) {
    const homeMetric = metrics.get(home.id);
    const awayMetric = metrics.get(away.id);
    const homeGoals = poisson(clamp(1.25 + (homeMetric.attack - awayMetric.defense) / 17 + Math.random() * 0.45, 0.1, 4.8));
    const awayGoals = poisson(clamp(0.95 + (awayMetric.attack - homeMetric.defense) / 18 + Math.random() * 0.38, 0.1, 4.3));
    updateStanding(table.get(home.id), homeGoals, awayGoals);
    updateStanding(table.get(away.id), awayGoals, homeGoals);
  }

  function updateStanding(row, gf, ga) {
    row.played += 1;
    row.gf += gf;
    row.ga += ga;
    if (gf > ga) {
      row.won += 1;
      row.points += 3;
    } else if (gf === ga) {
      row.drawn += 1;
      row.points += 1;
    } else {
      row.lost += 1;
    }
  }

  function generateReports(rosterKey, standings, teamMetrics, runId) {
    const rows = [];
    const matches = Math.max(10, (state.teams.length - 1) * 2);
    const avgOvr = average(state.teams.flatMap((team) => team.rosters[rosterKey]).map((player) => player.ovr)) || 50;
    state.teams.forEach((team) => {
      const standing = standings.find((row) => row.teamId === team.id);
      const metric = teamMetrics.get(team.id);
      team.rosters[rosterKey].forEach((player) => {
        rows.push(playerSeasonStats(player, team, rosterKey, standing, metric, matches, avgOvr, runId));
      });
    });
    recordSeasonHistory(rosterKey, rows, runId);

    const reportDefs = [
      ["Top scorer", "goals", (value) => value.toString()],
      ["Top assists", "assists", (value) => value.toString()],
      ["Top chances created", "chances", (value) => value.toString()],
      ["Top pass accuracy", "passAccuracy", (value) => `${value}%`],
      ["Top passes made", "passes", (value) => value.toString()],
      ["Top tackles made", "tackles", (value) => value.toString()],
      ["Top interceptions made", "interceptions", (value) => value.toString()],
      ["Top clean sheets", "cleanSheets", (value) => value.toString(), true],
      ["Top hard saves", "hardSaves", (value) => value.toString(), true],
      ["Top goals prevented / goals suffered ratio", "preventedRatio", (value) => value.toFixed(2), true]
    ];

    return reportDefs.map(([title, key, format, keeperOnly]) => ({
      title,
      rows: rows
        .filter((row) => !keeperOnly || row.positions.split(" / ")[0] === "GK")
        .sort((a, b) => b[key] - a[key])
        .slice(0, 20)
        .map((row) => ({
          playerId: row.playerId,
          playerName: row.playerName,
          teamName: row.teamName,
          positions: row.positions,
          context: row.context,
          value: format(row[key])
        }))
    }));
  }

  function recordSeasonHistory(rosterKey, rows, runId) {
    rows.forEach((row) => {
      const context = allPlayers().find(({ player }) => player.id === row.playerId);
      if (!context) return;
      context.player.history = Array.isArray(context.player.history) ? context.player.history : [];
      context.player.history.unshift({
        runId,
        year: state.currentYear,
        rosterKey,
        teamName: row.teamName,
        ovr: row.ovr,
        potential: row.potential,
        goals: row.goals,
        assists: row.assists,
        chances: row.chances,
        passAccuracy: row.passAccuracy,
        passes: row.passes,
        tackles: row.tackles,
        interceptions: row.interceptions,
        cleanSheets: row.cleanSheets,
        hardSaves: row.hardSaves,
        preventedRatio: row.preventedRatio
      });
      context.player.history = context.player.history.slice(0, 24);
    });
  }

  function playerSeasonStats(player, team, rosterKey, standing, metric, matches, avgOvr, runId) {
    const main = player.positions[0];
    const ovrBoost = clamp((player.ovr - avgOvr) / 20, -0.5, 1.4);
    const traitBoost = (player.traits.includes("Goat") ? 0.22 : 0) + (player.traits.includes("False positive") ? 0.14 : 0);
    const attacking = ["ST", "CF", "LW", "RW", "AM"].includes(main) ? 1 : ["CM", "DM"].includes(main) ? 0.45 : 0.12;
    const defending = ["GK", "CB", "RB", "LB", "DM"].includes(main) ? 1 : ["CM"].includes(main) ? 0.45 : 0.1;
    const creative = ["AM", "CM", "RW", "LW", "CF"].includes(main) ? 1 : ["DM", "RB", "LB"].includes(main) ? 0.45 : 0.15;
    const teamAttack = clamp(metric.attack / 70, 0.55, 1.6);
    const teamDefense = clamp(metric.defense / 70, 0.55, 1.6);
    const base = 1 + ovrBoost + traitBoost;

    const goals = main === "GK" ? 0 : Math.max(0, Math.round(attacking * teamAttack * base * randomBetween(2, 9)));
    const assists = main === "GK" ? 0 : Math.max(0, Math.round(creative * teamAttack * base * randomBetween(2, 8)));
    const chances = main === "GK" ? 0 : Math.max(0, Math.round(creative * base * randomBetween(12, 45)));
    const passAccuracyBase = ["CB", "DM", "CM"].includes(main) ? 82 : ["ST", "CF", "LW", "RW"].includes(main) ? 76 : 80;
    const passAccuracy = clamp(Math.round(passAccuracyBase + player.ovr / 7 + randomBetween(-4, 5)), 62, player.ovr > 75 ? 98 : 94);
    const passes = Math.round((["CM", "DM", "CB"].includes(main) ? 36 : 22) * matches * clamp(base, 0.55, 1.7));
    const tackles = Math.round(defending * base * randomBetween(24, 82));
    const interceptions = Math.round(defending * base * randomBetween(18, 72));
    const cleanSheets = main === "GK" ? Math.max(0, Math.round((standing.played - standing.ga) * 0.18 + teamDefense * randomBetween(1, 6))) : 0;
    const hardSaves = main === "GK" ? Math.round(clamp((100 - metric.defense) / 14 + randomBetween(12, 48) + player.ovr / 3, 6, matches * 6)) : 0;
    const preventedRatio = main === "GK" ? clamp((hardSaves / Math.max(1, standing.ga)) * randomBetween(0.38, 0.72), 0.1, 4.5) : 0;

    return {
      runId,
      playerId: player.id,
      playerName: player.name,
      teamName: team.name,
      rosterKey,
      ovr: player.ovr,
      potential: player.potential,
      positions: player.positions.join(" / "),
      context: `${player.age} - ${player.ovr} OVR`,
      goals,
      assists,
      chances,
      passAccuracy,
      passes,
      tackles,
      interceptions,
      cleanSheets,
      hardSaves,
      preventedRatio
    };
  }

  function teamMetric(team, rosterKey) {
    const players = team.rosters[rosterKey] || [];
    const byRole = (roles) => average(players.filter((player) => roles.includes(player.positions[0])).map((player) => player.ovr));
    const overall = average(players.map((player) => player.ovr)) || 40;
    return {
      overall,
      attack: byRole(["ST", "CF", "LW", "RW", "AM"]) || overall,
      defense: byRole(["GK", "CB", "RB", "LB", "DM"]) || overall
    };
  }

  function handleImport(event) {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const loaded = loadSave(reader.result);
      if (loaded) {
        renderApp();
        persist(t("imported"));
      }
    };
    reader.readAsText(file);
    event.target.value = "";
  }

  function exportSave() {
    const payload = JSON.stringify(savePayload(), null, 2);
    const blob = new Blob([payload], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `youth-roster-lab-${state.currentYear}.json`;
    anchor.click();
    URL.revokeObjectURL(url);
  }

  function persist(message) {
    if (state.teams.length) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savePayload()));
      els.continueBtn.classList.remove("hidden");
    }
    if (message) {
      els.saveStatus.textContent = message;
      window.setTimeout(() => {
        els.saveStatus.textContent = t("saved");
      }, 1600);
    }
  }

  function savePayload() {
    return {
      app: "Youth Roster Lab",
      version: 1,
      savedAt: new Date().toISOString(),
      state
    };
  }

  function loadSave(raw) {
    try {
      const payload = JSON.parse(raw);
      const nextState = payload.state || payload;
      if (!Array.isArray(nextState.teams)) throw new Error("Invalid teams");
      Object.assign(state, {
        screen: "app",
        language: nextState.language || state.language,
        currentYear: nextState.currentYear || BASE_YEAR,
        activeView: nextState.activeView || "rosters",
        selectedTeamId: nextState.selectedTeamId || (nextState.teams[0] && nextState.teams[0].id),
        activeRoster: nextState.activeRoster || "u23",
        rosterSortField: nextState.rosterSortField || "position",
        rosterSortDir: nextState.rosterSortDir || "asc",
        searchSortField: nextState.searchSortField || "ovr",
        searchSortDir: nextState.searchSortDir || "desc",
        teams: nextState.teams,
        transfers: nextState.transfers || [],
        lastSimulation: nextState.lastSimulation || null
      });
      normalizeLoadedState();
      rebuildNameRegistry();
      applyTranslations();
      return true;
    } catch (error) {
      window.alert(`Import failed: ${error.message}`);
      return false;
    }
  }

  function rebuildNameRegistry() {
    nameRegistry = new Set(allPlayers().map(({ player }) => player.name.toLowerCase()));
  }

  function normalizeLoadedState() {
    state.teams.forEach((team) => {
      team.rosters = team.rosters || {};
      ROSTER_ORDER.forEach((rosterKey) => {
        team.rosters[rosterKey] = team.rosters[rosterKey] || [];
        team.rosters[rosterKey].forEach((player) => {
          player.history = Array.isArray(player.history) ? player.history : [];
          player.qualities = normalizeQualities(player.qualities || []);
          player.traits = normalizeTraits(player.traits || []);
          player.positions = normalizePositions(player.positions || ["CM"]);
          player.source = player.source || "imported";
        });
      });
    });
  }

  function allPlayers() {
    return state.teams.flatMap((team) =>
      ROSTER_ORDER.flatMap((rosterKey) =>
        (team.rosters[rosterKey] || []).map((player) => ({ team, rosterKey, player }))
      )
    );
  }

  function chooseNationality(team) {
    const all = Object.keys(DATA.nationalities);
    const home = DATA.nationalities[team.nationality] ? team.nationality : "England";
    const foreignRate = clamp(0.12 + team.youthLevel * 0.045, 0.14, 0.48);
    if (Math.random() > foreignRate) return home;
    const pools = [
      "Brazil", "Argentina", "Uruguay", "Colombia", "Nigeria", "Ghana", "Senegal",
      "Ivory Coast", "Morocco", "Algeria", "Japan", "South Korea", "Turkey",
      "Serbia", "Croatia", "USA", "Canada"
    ];
    return pick(Math.random() < 0.76 ? pools : all);
  }

  function createUniqueName(nationality) {
    const all = Object.keys(DATA.nationalities);
    for (let attempt = 0; attempt < 80; attempt += 1) {
      const firstNation = Math.random() < 0.04 ? pick(all) : nationality;
      const surnameNation = Math.random() < 0.06 ? pick(all) : firstNation;
      const first = pick(DATA.nationalities[firstNation].firstNames);
      const surname = pick(DATA.nationalities[surnameNation].surnames);
      const name = `${first} ${surname}`;
      if (!nameRegistry.has(name.toLowerCase())) {
        nameRegistry.add(name.toLowerCase());
        return name;
      }
    }
    const fallbackNation = DATA.nationalities[nationality] ? nationality : "England";
    const name = `${pick(DATA.nationalities[fallbackNation].firstNames)} ${randomLetter()}. ${pick(DATA.nationalities[fallbackNation].surnames)}`;
    nameRegistry.add(name.toLowerCase());
    return name;
  }

  function choosePositions(primary) {
    const positions = [primary];
    const adjacent = {
      GK: [],
      RB: ["LB", "CB", "RM"],
      LB: ["RB", "CB", "LM"],
      CB: ["DM", "RB", "LB"],
      DM: ["CM", "CB"],
      CM: ["DM", "AM"],
      AM: ["CM", "CF", "RW", "LW"],
      RW: ["LW", "AM", "CF"],
      LW: ["RW", "AM", "CF"],
      CF: ["ST", "AM", "RW", "LW"],
      ST: ["CF", "LW", "RW"]
    };
    if (adjacent[primary] && adjacent[primary].length && Math.random() < 0.38) positions.push(pick(adjacent[primary]));
    return positions;
  }

  function normalizePositions(value) {
    const raw = Array.isArray(value) ? value : value.split(",");
    const positions = raw
      .map((item) => item.trim().toUpperCase())
      .filter(Boolean)
      .map((item) => item === "CDM" ? "DM" : item === "CAM" ? "AM" : item);
    return positions.length ? Array.from(new Set(positions)).slice(0, 3) : ["CM"];
  }

  function chooseFoot(primary) {
    if (Math.random() < 0.035) return "Both";
    if (["LB", "LW"].includes(primary)) return Math.random() < 0.62 ? "Left" : "Right";
    if (["RW", "RB"].includes(primary)) return Math.random() < 0.24 ? "Left" : "Right";
    return Math.random() < 0.24 ? "Left" : "Right";
  }

  function generatePotential(team) {
    const mean = 39 + team.youthLevel * 4.3;
    let potential = Math.round(randomNormal(mean, 8.5));
    if (team.youthLevel >= 5 && Math.random() < team.youthLevel * 0.018) potential = randomInt(76, 88);
    if (Math.random() < team.youthLevel * 0.0009) potential = randomInt(90, team.youthLevel >= 7 ? 96 : 92);
    if (team.youthLevel <= 2 && Math.random() < 0.18) potential = randomInt(28, 45);
    if (potential > 88 && Math.random() > 0.18) potential = randomInt(80, 88);
    return clamp(potential, 25, 96);
  }

  function generateInitialOvr(age, potential, team, traits) {
    const projected = projectedOvr(age, potential, team, traits);
    let ovr = Math.round(projected + randomNormal(0, 2.2));
    if (age < 16) ovr -= randomInt(1, 3);
    ovr = Math.max(ovr, maturityFloor(age, potential, traits));
    if (age >= 21 && potential >= 83 && !traits.includes("Late bloomer") && ovr < 77) {
      ovr = randomInt(77, Math.min(84, potential));
    }
    return clamp(ovr, 0, Math.min(99, potential + 1));
  }

  function projectedOvr(age, potential, team, traits) {
    const factor = ageCurve(age, traits);
    const devDrag = traits.includes("Late bloomer") ? 0 : Math.max(0, 4 - team.developmentLevel) * 0.9;
    const value = (potential * factor) - devDrag;
    return clamp(Math.round(value), 12, 98);
  }

  function ageCurve(age, traits) {
    if (traits.includes("Late bloomer")) {
      return interpolateAgeShare(age, [
        [6, 0.27], [11, 0.38], [15, 0.50], [18, 0.62],
        [21, 0.71], [23, 0.79], [25, 0.9], [30, 1.0]
      ]);
    }
    let curve = [
      [6, 0.31], [11, 0.45], [15, 0.65], [16, 0.72],
      [17, 0.78], [18, 0.83], [19, 0.88], [20, 0.92],
      [21, 0.95], [22, 0.97], [23, 0.99], [25, 1.0]
    ];
    if (traits.includes("Goat")) {
      curve = [
        [6, 0.36], [11, 0.55], [15, 0.8], [16, 0.88],
        [17, 0.93], [18, 0.96], [20, 1.0]
      ];
    }
    if (traits.includes("False positive")) {
      curve = [
        [6, 0.35], [11, 0.52], [15, 0.72], [16, 0.8],
        [17, 0.86], [18, 0.9], [20, 0.97], [22, 1.0]
      ];
    }
    return interpolateAgeShare(age, curve);
  }

  function interpolateAgeShare(age, points) {
    if (age <= points[0][0]) return points[0][1];
    for (let index = 1; index < points.length; index += 1) {
      const [ageAt, share] = points[index];
      const [previousAge, previousShare] = points[index - 1];
      if (age <= ageAt) {
        const progress = (age - previousAge) / (ageAt - previousAge);
        return previousShare + (share - previousShare) * progress;
      }
    }
    return points[points.length - 1][1];
  }

  function maturityFloor(age, potential, traits) {
    if (traits.includes("Late bloomer")) return 0;
    if (age >= 21) {
      if (potential >= 90) return 84;
      if (potential >= 86) return 82;
      if (potential >= 83) return 79;
      if (potential >= 80) return 76;
      if (potential >= 77) return 73;
      if (potential >= 73) return 69;
      if (potential >= 68) return 64;
      return 0;
    }
    if (age >= 20) {
      if (potential >= 86) return 77;
      if (potential >= 83) return 74;
      if (potential >= 80) return 71;
      if (potential >= 77) return 68;
      if (potential >= 73) return 64;
      return 0;
    }
    if (age >= 18) {
      if (potential >= 90) return 72;
      if (potential >= 85) return 69;
      if (potential >= 80) return 65;
      if (potential >= 75) return 61;
      if (potential >= 70) return 57;
    }
    return 0;
  }

  function generateHeight(position, age) {
    const adult = {
      GK: [185, 202], CB: [182, 198], ST: [176, 194], CF: [174, 190],
      DM: [176, 190], CM: [170, 186], AM: [168, 184], RB: [168, 184],
      LB: [168, 184], RW: [166, 183], LW: [166, 183]
    }[position] || [168, 188];
    const adultHeight = randomInt(adult[0], adult[1]);
    const missing = age < 12 ? randomInt(28, 45) : age < 16 ? randomInt(12, 29) : age < 19 ? randomInt(3, 13) : randomInt(0, 4);
    return clamp(adultHeight - missing, 120, 215);
  }

  function generateQualities(position, ovr, potential) {
    const pool = position === "GK" ? POSITION_QUALITIES.GK : unique([...(POSITION_QUALITIES[position] || []), ...pickMany(OUTFIELD_QUALITIES, 4)]);
    const count = position === "GK" ? randomInt(2, 4) : randomInt(2, 5);
    return pickMany(pool, count).map((name) => {
      let level = 1;
      if (ovr >= 55 || potential >= 72) level += Math.random() < 0.45 ? 1 : 0;
      if (ovr >= 65 || potential >= 80) level += Math.random() < 0.34 ? 1 : 0;
      if (ovr >= 76 || potential >= 88) level += Math.random() < 0.22 ? 1 : 0;
      if (potential >= 90 && Math.random() < 0.04) level = 6;
      return { name, level: clamp(level, 1, 6) };
    });
  }

  function normalizeQualities(qualities) {
    if (Array.isArray(qualities)) {
      return qualities.map((quality) => ({
        name: quality.name || String(quality),
        level: clamp(quality.level || 1, 1, 6)
      }));
    }
    return parseQualities(qualities);
  }

  function parseQualities(value) {
    if (!value.trim()) return [];
    return value.split(",").map((entry) => {
      const [name, level] = entry.split(":").map((item) => item.trim());
      return { name, level: clamp(toInt(level, 1), 1, 6) };
    }).filter((quality) => quality.name);
  }

  function normalizeTraits(value) {
    const raw = Array.isArray(value) ? value : value.split(",");
    return raw
      .map((item) => item.trim())
      .filter(Boolean)
      .map((item) => DEVELOPMENT_TAGS.find((tag) => tag.toLowerCase() === item.toLowerCase()) || item)
      .filter((item, index, list) => list.indexOf(item) === index);
  }

  function comparePlayers(a, b, field, direction) {
    const aValue = playerSortValue(a, field);
    const bValue = playerSortValue(b, field);
    const result = compareValues(aValue, bValue) || a.name.localeCompare(b.name);
    return direction === "desc" ? -result : result;
  }

  function comparePlayerContexts(a, b, field, direction) {
    const aValue = contextSortValue(a, field);
    const bValue = contextSortValue(b, field);
    const result = compareValues(aValue, bValue) || a.player.name.localeCompare(b.player.name);
    return direction === "desc" ? -result : result;
  }

  function playerSortValue(player, field) {
    if (field === "name") return player.name;
    if (field === "age") return player.age;
    if (field === "ovr") return player.ovr;
    if (field === "potential") return player.potential;
    if (field === "height") return player.height;
    if (field === "nationality") return player.nationality;
    if (field === "foot") return player.foot;
    if (field === "qualityStars") return bestQualityLevel(player);
    return BASE_POSITIONS.indexOf(player.positions[0]);
  }

  function contextSortValue(context, field) {
    if (field === "team") return context.team.name;
    if (field === "roster") return rosterLabel(context.rosterKey);
    return playerSortValue(context.player, field);
  }

  function compareValues(a, b) {
    if (typeof a === "number" && typeof b === "number") return a - b;
    return String(a).localeCompare(String(b));
  }

  function bestQualityLevel(player) {
    return player.qualities.reduce((best, quality) => Math.max(best, quality.level), 0);
  }

  function rangeMatches(value, min, max) {
    return (min === null || value >= min) && (max === null || value <= max);
  }

  function translateQuality(name) {
    return (QUALITY_TRANSLATIONS[state.language] && QUALITY_TRANSLATIONS[state.language][name]) || name;
  }

  function translateTrait(name) {
    return (TRAIT_TRANSLATIONS[state.language] && TRAIT_TRANSLATIONS[state.language][name]) || name;
  }

  function translateFoot(name) {
    return (FOOT_TRANSLATIONS[state.language] && FOOT_TRANSLATIONS[state.language][name]) || name;
  }

  function translateReportTitle(name) {
    return (REPORT_TRANSLATIONS[state.language] && REPORT_TRANSLATIONS[state.language][name]) || name;
  }

  function sortPlayers(a, b) {
    return BASE_POSITIONS.indexOf(a.positions[0]) - BASE_POSITIONS.indexOf(b.positions[0]) ||
      b.potential - a.potential ||
      b.ovr - a.ovr ||
      a.name.localeCompare(b.name);
  }

  function rosterKeyByAge(age) {
    if (age <= 11) return "u11";
    if (age <= 15) return "u15";
    if (age <= 19) return "u19";
    return "u23";
  }

  function rosterLabel(key) {
    return key === "professional" ? t("professional") : ROSTERS[key].label;
  }

  function getActiveTeam() {
    return getTeam(state.selectedTeamId);
  }

  function getTeam(teamId) {
    return state.teams.find((team) => team.id === teamId);
  }

  function updateYearLabel() {
    els.yearLabel.textContent = state.currentYear;
  }

  function initials(name) {
    return name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 3)
      .map((part) => part[0])
      .join("")
      .toUpperCase();
  }

  function crestStyle(team) {
    const colors = team.colors || randomPalette();
    return `background: linear-gradient(135deg, ${colors[0]}, ${colors[1]});`;
  }

  function stars(level) {
    return "★".repeat(clamp(level, 1, 6));
  }

  function randomPalette() {
    const palettes = [
      ["#2d7656", "#365d8c"], ["#7a2832", "#e2c14c"], ["#174a7c", "#f2f0e6"],
      ["#0e4f3a", "#d94e35"], ["#492d7c", "#efb64d"], ["#2f2f2f", "#d7d2c2"]
    ];
    return pick(palettes);
  }

  function makeId(prefix) {
    if (window.crypto && typeof window.crypto.randomUUID === "function") return `${prefix}-${window.crypto.randomUUID()}`;
    return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
  }

  function slugify(value) {
    return value.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  }

  function deepClone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function pick(list) {
    return list[Math.floor(Math.random() * list.length)];
  }

  function pickMany(list, count) {
    const copy = unique(list).slice();
    const picked = [];
    while (copy.length && picked.length < count) {
      const index = Math.floor(Math.random() * copy.length);
      picked.push(copy.splice(index, 1)[0]);
    }
    return picked;
  }

  function unique(list) {
    return Array.from(new Set(list));
  }

  function randomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function randomBetween(min, max) {
    return Math.random() * (max - min) + min;
  }

  function randomNormal(mean, sd) {
    const u = 1 - Math.random();
    const v = Math.random();
    const z = Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
    return mean + z * sd;
  }

  function randomLetter() {
    return String.fromCharCode(65 + randomInt(0, 25));
  }

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, Number(value)));
  }

  function toInt(value, fallback) {
    const parsed = Number.parseInt(value, 10);
    return Number.isFinite(parsed) ? parsed : fallback;
  }

  function toOptionalInt(value) {
    if (value === "" || value === null || value === undefined) return null;
    const parsed = Number.parseInt(value, 10);
    return Number.isFinite(parsed) ? parsed : null;
  }

  function average(values) {
    const usable = values.filter((value) => Number.isFinite(value));
    if (!usable.length) return 0;
    return usable.reduce((sum, value) => sum + value, 0) / usable.length;
  }

  function poisson(lambda) {
    const limit = Math.exp(-lambda);
    let k = 0;
    let p = 1;
    do {
      k += 1;
      p *= Math.random();
    } while (p > limit);
    return Math.max(0, k - 1);
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }
})();
