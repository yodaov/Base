(function () {
  const leagues = [
    { id: "eng-premier-league", country: "England", name: "Premier League", rank: 1 },
    { id: "ita-serie-a", country: "Italy", name: "Serie A", rank: 2 },
    { id: "esp-la-liga", country: "Spain", name: "La Liga", rank: 3 },
    { id: "ger-bundesliga", country: "Germany", name: "Bundesliga", rank: 4 },
    { id: "fra-ligue-1", country: "France", name: "Ligue 1", rank: 5 },
    { id: "por-primeira-liga", country: "Portugal", name: "Primeira Liga", rank: 6 },
    { id: "bel-pro-league", country: "Belgium", name: "Belgian Pro League", rank: 7 },
    { id: "ned-eredivisie", country: "Netherlands", name: "Eredivisie", rank: 8 }
  ];

  const leagueTeams = {
    "eng-premier-league": [
      ["Arsenal", 6, 6], ["Aston Villa", 4, 5], ["Bournemouth", 3, 4],
      ["Brentford", 4, 4], ["Brighton & Hove Albion", 5, 6], ["Chelsea", 6, 6],
      ["Coventry City", 3, 3], ["Crystal Palace", 5, 4], ["Everton", 4, 4],
      ["Fulham", 4, 4], ["Hull City", 3, 3], ["Ipswich Town", 3, 4],
      ["Leeds United", 5, 5], ["Liverpool", 6, 6], ["Manchester City", 6, 7],
      ["Manchester United", 6, 5], ["Newcastle United", 5, 5],
      ["Nottingham Forest", 4, 4], ["Sunderland", 5, 4], ["Tottenham Hotspur", 6, 5]
    ],
    "ita-serie-a": [
      ["AC Milan", 6, 6], ["Atalanta", 5, 6], ["Bologna", 4, 5],
      ["Cagliari", 3, 3], ["Como", 4, 5], ["Cremonese", 3, 3],
      ["Fiorentina", 5, 5], ["Frosinone", 3, 3], ["Genoa", 4, 4],
      ["Inter Milan", 6, 6], ["Juventus", 6, 6], ["Lazio", 5, 5],
      ["Lecce", 4, 3], ["Napoli", 5, 6], ["Parma", 5, 4], ["Roma", 6, 5],
      ["Sassuolo", 4, 4], ["Torino", 4, 4], ["Udinese", 5, 5], ["Venezia", 3, 3]
    ],
    "esp-la-liga": [
      ["Athletic Club", 7, 6], ["Atletico Madrid", 6, 6], ["Barcelona", 7, 7],
      ["Celta Vigo", 5, 4], ["Deportivo Alaves", 4, 3], ["Elche", 3, 3],
      ["Espanyol", 5, 4], ["Getafe", 3, 3], ["Girona", 5, 5],
      ["Levante", 4, 3], ["Mallorca", 4, 4], ["Osasuna", 5, 4],
      ["Rayo Vallecano", 4, 4], ["Real Betis", 5, 5], ["Real Madrid", 7, 7],
      ["Real Oviedo", 3, 3], ["Real Sociedad", 7, 6], ["Sevilla", 6, 5],
      ["Valencia", 6, 4], ["Villarreal", 6, 5]
    ],
    "ger-bundesliga": [
      ["Bayer Leverkusen", 6, 7], ["Bayern Munich", 7, 7], ["Borussia Dortmund", 7, 6],
      ["Borussia Monchengladbach", 5, 5], ["Eintracht Frankfurt", 6, 6],
      ["FC Augsburg", 4, 4], ["FC Cologne", 5, 4], ["FC Schalke 04", 6, 4],
      ["FC St. Pauli", 4, 4], ["Hamburger SV", 5, 4], ["Mainz 05", 5, 5],
      ["RB Leipzig", 6, 7], ["SC Freiburg", 6, 6], ["TSG Hoffenheim", 5, 5],
      ["Union Berlin", 4, 5], ["VfB Stuttgart", 6, 6], ["VfL Wolfsburg", 5, 5],
      ["Werder Bremen", 5, 4]
    ],
    "fra-ligue-1": [
      ["AJ Auxerre", 4, 3], ["Angers", 3, 3], ["Brest", 4, 4], ["Le Havre", 4, 3],
      ["Le Mans", 3, 3], ["Lens", 5, 5], ["Lille", 6, 6], ["Lorient", 5, 4],
      ["Lyon", 7, 5], ["Marseille", 6, 6], ["Monaco", 7, 6], ["Montpellier", 5, 4],
      ["Nice", 6, 5], ["Paris FC", 4, 5], ["Paris Saint-Germain", 7, 7],
      ["Rennes", 7, 6], ["Strasbourg", 6, 5], ["Toulouse", 5, 4], ["Troyes", 4, 3]
    ],
    "por-primeira-liga": [
      ["Alverca", 3, 3], ["Arouca", 3, 4], ["Benfica", 7, 6], ["Braga", 6, 6],
      ["Casa Pia", 3, 4], ["Estoril Praia", 4, 4], ["Famalicao", 5, 5],
      ["Gil Vicente", 4, 4], ["Maritimo", 5, 4], ["Moreirense", 4, 4],
      ["Nacional", 3, 3], ["Porto", 7, 6], ["Rio Ave", 4, 4], ["Santa Clara", 4, 4],
      ["Sporting CP", 7, 7], ["Tondela", 3, 3], ["Vitoria Guimaraes", 6, 5],
      ["Vizela", 4, 3]
    ],
    "bel-pro-league": [
      ["Anderlecht", 7, 5], ["Antwerp", 5, 5], ["Beveren", 4, 3],
      ["Cercle Brugge", 4, 4], ["Charleroi", 4, 4], ["Club Brugge", 6, 6],
      ["Genk", 7, 6], ["Gent", 6, 5], ["Kortrijk", 4, 3], ["La Louviere", 3, 3],
      ["Mechelen", 5, 4], ["OH Leuven", 5, 5], ["RWDM", 4, 3],
      ["Sint-Truiden", 5, 4], ["Standard Liege", 6, 4], ["Union SG", 5, 6],
      ["Westerlo", 4, 4], ["Zulte Waregem", 5, 4]
    ],
    "ned-eredivisie": [
      ["ADO Den Haag", 4, 4], ["Ajax", 7, 6], ["AZ", 7, 6], ["Excelsior", 4, 3],
      ["FC Groningen", 5, 4], ["FC Twente", 6, 5], ["FC Utrecht", 5, 5],
      ["Feyenoord", 7, 6], ["Fortuna Sittard", 4, 4], ["Go Ahead Eagles", 5, 5],
      ["NAC Breda", 4, 3], ["NEC", 5, 4], ["PEC Zwolle", 5, 4],
      ["PSV", 7, 7], ["SC Cambuur", 4, 4], ["SC Heerenveen", 6, 4],
      ["Sparta Rotterdam", 5, 4], ["Volendam", 4, 3]
    ]
  };

  const nationalities = {
    England: {
      firstNames: ["Oliver", "Harry", "Noah", "Jack", "Leo", "Mason", "Jude", "Alfie", "Archie", "Theo"],
      surnames: ["Smith", "Johnson", "Williams", "Brown", "Taylor", "Wilson", "Davies", "Walker", "Robinson", "Clarke"]
    },
    Spain: {
      firstNames: ["Pablo", "Hugo", "Mateo", "Iker", "Alejandro", "Diego", "Nico", "Marc", "Sergio", "Javier"],
      surnames: ["Garcia", "Rodriguez", "Gonzalez", "Fernandez", "Lopez", "Martinez", "Sanchez", "Perez", "Romero", "Torres"]
    },
    Italy: {
      firstNames: ["Lorenzo", "Matteo", "Leonardo", "Alessandro", "Tommaso", "Gabriele", "Riccardo", "Davide", "Nicolo", "Samuele"],
      surnames: ["Rossi", "Russo", "Ferrari", "Esposito", "Bianchi", "Romano", "Colombo", "Ricci", "Marino", "Greco"]
    },
    Germany: {
      firstNames: ["Lukas", "Finn", "Noah", "Leon", "Paul", "Elias", "Jonas", "Felix", "Emil", "Max"],
      surnames: ["Muller", "Schmidt", "Schneider", "Fischer", "Weber", "Meyer", "Wagner", "Becker", "Hoffmann", "Schulz"]
    },
    France: {
      firstNames: ["Lucas", "Hugo", "Jules", "Theo", "Enzo", "Nolan", "Raphael", "Mathis", "Ethan", "Kylian"],
      surnames: ["Martin", "Bernard", "Dubois", "Thomas", "Robert", "Richard", "Petit", "Durand", "Leroy", "Moreau"]
    },
    Portugal: {
      firstNames: ["Joao", "Diogo", "Tiago", "Tomas", "Miguel", "Goncalo", "Afonso", "Rafael", "Dinis", "Martim"],
      surnames: ["Silva", "Santos", "Ferreira", "Pereira", "Costa", "Oliveira", "Rodrigues", "Martins", "Sousa", "Fernandes"]
    },
    Netherlands: {
      firstNames: ["Daan", "Sem", "Luca", "Milan", "Noah", "Levi", "Jesse", "Finn", "Mees", "Stijn"],
      surnames: ["De Jong", "Jansen", "De Vries", "Van Dijk", "Bakker", "Visser", "Smit", "Meijer", "Bos", "Mulder"]
    },
    Belgium: {
      firstNames: ["Arthur", "Louis", "Liam", "Noah", "Lucas", "Milan", "Victor", "Adam", "Nolan", "Mathis"],
      surnames: ["Peeters", "Janssens", "Maes", "Jacobs", "Mertens", "Willems", "Claes", "Goossens", "Wouters", "Vermeulen"]
    },
    Brazil: {
      firstNames: ["Gabriel", "Lucas", "Matheus", "Pedro", "Joao", "Rafael", "Vitor", "Caio", "Bruno", "Thiago"],
      surnames: ["Silva", "Santos", "Oliveira", "Souza", "Rodrigues", "Ferreira", "Alves", "Pereira", "Lima", "Gomes"]
    },
    Argentina: {
      firstNames: ["Mateo", "Santiago", "Benjamin", "Thiago", "Lautaro", "Tomas", "Valentin", "Franco", "Nicolas", "Facundo"],
      surnames: ["Gonzalez", "Rodriguez", "Fernandez", "Lopez", "Martinez", "Perez", "Sanchez", "Romero", "Diaz", "Alvarez"]
    },
    Uruguay: {
      firstNames: ["Agustin", "Santiago", "Mateo", "Facundo", "Joaquin", "Bruno", "Matias", "Ignacio", "Emiliano", "Lucas"],
      surnames: ["Rodriguez", "Gonzalez", "Martinez", "Silva", "Perez", "Garcia", "Fernandez", "Lopez", "Pereira", "Sosa"]
    },
    Colombia: {
      firstNames: ["Santiago", "Samuel", "Juan", "Mateo", "Nicolas", "Sebastian", "Tomas", "Emiliano", "Daniel", "David"],
      surnames: ["Rodriguez", "Martinez", "Garcia", "Lopez", "Gonzalez", "Hernandez", "Sanchez", "Ramirez", "Torres", "Diaz"]
    },
    Mexico: {
      firstNames: ["Santiago", "Mateo", "Sebastian", "Leonardo", "Emiliano", "Diego", "Miguel", "Angel", "Gael", "Iker"],
      surnames: ["Hernandez", "Garcia", "Martinez", "Lopez", "Gonzalez", "Perez", "Rodriguez", "Sanchez", "Ramirez", "Cruz"]
    },
    USA: {
      firstNames: ["Ethan", "Mason", "Logan", "Aiden", "Caleb", "Carter", "Jayden", "Luke", "Wyatt", "Owen"],
      surnames: ["Johnson", "Smith", "Miller", "Davis", "Wilson", "Anderson", "Moore", "Jackson", "Martin", "Thompson"]
    },
    Canada: {
      firstNames: ["Liam", "Noah", "Ethan", "Lucas", "Leo", "William", "Benjamin", "Owen", "Theo", "Nathan"],
      surnames: ["Smith", "Brown", "Tremblay", "Martin", "Roy", "Wilson", "MacDonald", "Taylor", "Campbell", "Anderson"]
    },
    Nigeria: {
      firstNames: ["Chinedu", "Ifeanyi", "Emeka", "Tobi", "Victor", "Samuel", "Kelechi", "Musa", "Daniel", "Femi"],
      surnames: ["Okafor", "Adebayo", "Eze", "Balogun", "Okonkwo", "Nwankwo", "Adeyemi", "Ibrahim", "Ojo", "Uche"]
    },
    Ghana: {
      firstNames: ["Kwame", "Kofi", "Yaw", "Kojo", "Emmanuel", "Daniel", "Isaac", "Joseph", "Abdul", "Prince"],
      surnames: ["Mensah", "Owusu", "Boateng", "Asante", "Osei", "Addo", "Agyeman", "Appiah", "Acheampong", "Darko"]
    },
    Senegal: {
      firstNames: ["Moussa", "Ibrahima", "Cheikh", "Pape", "Mamadou", "Abdoulaye", "Lamine", "Amadou", "Saliou", "Ousmane"],
      surnames: ["Diop", "Ndiaye", "Fall", "Gueye", "Sarr", "Ba", "Diallo", "Faye", "Cisse", "Sow"]
    },
    "Ivory Coast": {
      firstNames: ["Yao", "Kouadio", "Ibrahim", "Jean", "Koffi", "Serge", "Wilfried", "Adama", "Mamadou", "Armand"],
      surnames: ["Kone", "Traore", "Coulibaly", "Kouassi", "Yao", "Diallo", "Bamba", "Toure", "Fofana", "Zaha"]
    },
    Morocco: {
      firstNames: ["Youssef", "Amine", "Anas", "Mehdi", "Ilyas", "Omar", "Adam", "Rayan", "Bilal", "Nassim"],
      surnames: ["El Idrissi", "Benali", "Haddad", "Ait Taleb", "Bennani", "Fassi", "Ziani", "Amrani", "Bouzid", "Rahimi"]
    },
    Algeria: {
      firstNames: ["Mohamed", "Yacine", "Rayan", "Islam", "Anis", "Sofiane", "Karim", "Nadir", "Ilyes", "Bilal"],
      surnames: ["Boudiaf", "Mansouri", "Benzema", "Haddad", "Saidi", "Belkacem", "Meziane", "Ait Ahmed", "Brahimi", "Mahrez"]
    },
    Japan: {
      firstNames: ["Haruto", "Yuto", "Sota", "Ren", "Daiki", "Kaito", "Riku", "Takumi", "Hiroto", "Minato"],
      surnames: ["Sato", "Suzuki", "Takahashi", "Tanaka", "Watanabe", "Ito", "Yamamoto", "Nakamura", "Kobayashi", "Kato"]
    },
    "South Korea": {
      firstNames: ["Min-jun", "Seo-jun", "Ji-ho", "Do-yun", "Ha-jun", "Ju-won", "Si-woo", "Ye-jun", "Jun-seo", "Hyun-woo"],
      surnames: ["Kim", "Lee", "Park", "Choi", "Jung", "Kang", "Cho", "Yoon", "Jang", "Lim"]
    },
    Turkey: {
      firstNames: ["Emir", "Yusuf", "Eren", "Arda", "Kerem", "Mert", "Burak", "Can", "Kaan", "Umut"],
      surnames: ["Yilmaz", "Kaya", "Demir", "Celik", "Sahin", "Yildiz", "Aydin", "Ozturk", "Arslan", "Koc"]
    },
    Serbia: {
      firstNames: ["Luka", "Stefan", "Nikola", "Marko", "Aleksa", "Milan", "Dusan", "Vuk", "Filip", "Uros"],
      surnames: ["Jovanovic", "Petrovic", "Nikolic", "Markovic", "Djordjevic", "Stojanovic", "Ilic", "Pavlovic", "Savic", "Popovic"]
    },
    Croatia: {
      firstNames: ["Luka", "Ivan", "Marko", "Mateo", "Josip", "Ante", "Karlo", "Leon", "Niko", "Roko"],
      surnames: ["Horvat", "Kovac", "Babic", "Maric", "Novak", "Jurisic", "Vidovic", "Tomic", "Knezevic", "Petrovic"]
    }
  };

  const countryNationality = {
    England: "England",
    Spain: "Spain",
    Italy: "Italy",
    Germany: "Germany",
    France: "France",
    Portugal: "Portugal",
    Belgium: "Belgium",
    Netherlands: "Netherlands"
  };

  function slugify(value) {
    return value
      .toLowerCase()
      .replace(/&/g, "and")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
  }

  const leagueById = Object.fromEntries(leagues.map((league) => [league.id, league]));
  const teams = Object.entries(leagueTeams).flatMap(([leagueId, rows]) => {
    const league = leagueById[leagueId];
    return rows.map(([name, youthLevel, developmentLevel]) => ({
      id: `${league.country.slice(0, 3).toLowerCase()}-${slugify(name)}`,
      name,
      leagueId,
      league: league.name,
      country: league.country,
      nationality: countryNationality[league.country] || league.country,
      youthLevel,
      developmentLevel,
      colors: teamColors(name)
    }));
  });

  function teamColors(name) {
    const palettes = [
      ["#2d7656", "#365d8c"], ["#7a2832", "#e2c14c"], ["#174a7c", "#f2f0e6"],
      ["#0e4f3a", "#d94e35"], ["#492d7c", "#efb64d"], ["#2f2f2f", "#d7d2c2"],
      ["#b62f2f", "#f5f5f5"], ["#1d5f8f", "#2d7656"]
    ];
    let total = 0;
    for (let index = 0; index < name.length; index += 1) total += name.charCodeAt(index);
    return palettes[total % palettes.length];
  }

  window.YRP_DATA = {
    generatedAt: "2026-06-12",
    sources: [
      "https://en.wikipedia.org/wiki/UEFA_coefficient",
      "https://en.wikipedia.org/wiki/2026%E2%80%9327_Premier_League",
      "https://en.wikipedia.org/wiki/2026%E2%80%9327_Serie_A",
      "https://en.wikipedia.org/wiki/2026%E2%80%9327_Bundesliga",
      "https://en.wikipedia.org/wiki/2026%E2%80%9327_Ligue_1",
      "https://en.wikipedia.org/wiki/2026%E2%80%9327_Primeira_Liga",
      "https://en.wikipedia.org/wiki/2026%E2%80%9327_Eredivisie",
      "https://en.wikipedia.org/wiki/2026%E2%80%9327_Belgian_Pro_League",
      "https://www.transfermarkt.com/"
    ],
    leagues,
    teams,
    nationalities,
    knownPlayers: {}
  };
})();
