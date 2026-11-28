(() => {
  // Fusionne les données générées depuis Wikipedia / Wikidata et les données éditoriales, qui priment.
  const buildDB = (list, wiki) => list.map(p => ({ ...(wiki[p.name] || {}), ...p, clubs: p.clubs || wiki[p.name]?.clubs || [] }));


  // Icônes au trait (24×24), dessinées en currentColor.
  const ICON_PATHS = {
    foot: '<circle cx="12" cy="12" r="9"/><path d="M12 7.5l4.3 3.1-1.6 5H9.3l-1.6-5zM12 3v4.5M16.3 10.6l4.3-1.4M14.7 15.6l2.6 3.7M9.3 15.6l-2.6 3.7M7.7 10.6L3.4 9.2"/>',
    nba: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3v18M5.6 5.6c3.5 3.5 3.5 9.3 0 12.8M18.4 5.6c-3.5 3.5-3.5 9.3 0 12.8"/>',
    rugby: '<ellipse cx="12" cy="12" rx="9.5" ry="5.5" transform="rotate(-45 12 12)"/><path d="M9 15l6-6M10.3 12.3l1.4 1.4M11.3 11.3l1.4 1.4M12.3 10.3l1.4 1.4"/>',
    music: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7"/>',
    cinema: '<rect x="3" y="9" width="18" height="11" rx="2"/><path d="M3.3 9L4.5 4.6 20.2 3l.6 4.4zM8.4 4.2L10 8.6M13.6 3.7l1.6 4.4"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
    ruler: '<rect x="3" y="8" width="18" height="8" rx="1.5"/><path d="M7 8v3M10.5 8v4M14 8v3M17.5 8v4"/>',
    cake: '<path d="M4 20h16v-7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2zM4 15.5c1.3 1 2.7 1 4 0s2.7-1 4 0 2.7 1 4 0 2.7-1 4 0M12 11V8M12 5v.5"/>',
    medal: '<circle cx="12" cy="15" r="5"/><path d="M8.5 11.4L6 3h4l2 5 2-5h4l-2.5 8.4"/>',
    trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8.5 20.5h7M10 17h4v3.5h-4z"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z"/>',
    shield: '<path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z"/>',
    shirt: '<path d="M9 3L4 6l2 4 2-1v12h8V9l2 1 2-4-5-3c-.5 1.5-1.6 2.3-3 2.3S9.5 4.5 9 3z"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    cap: '<path d="M2 9l10-5 10 5-10 5zM6 11v5c3 2.5 9 2.5 12 0v-5M22 9v5"/>',
    weight: '<path d="M6.5 8h11L20 20H4z"/><circle cx="12" cy="5.5" r="2.5"/>',
    calendar: '<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
    note: '<circle cx="7" cy="17" r="3"/><circle cx="17" cy="15" r="3"/><path d="M10 17V5l10-2v12"/>',
    disc: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.5"/><path d="M12 6a6 6 0 0 0-6 6"/>',
    film: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 3v18M16 3v18M4 8h4M4 12h4M4 16h4M16 8h4M16 12h4M16 16h4"/>',
    book: '<path d="M5 4.5A1.5 1.5 0 0 1 6.5 3H19v15H6.5A1.5 1.5 0 0 0 5 19.5zM5 19.5A1.5 1.5 0 0 0 6.5 21H19v-3M9 7h6"/>',
    glasses: '<circle cx="6.5" cy="14" r="3.5"/><circle cx="17.5" cy="14" r="3.5"/><path d="M10 14c1.3-1 2.7-1 4 0M3 14l1.5-7M21 14l-1.5-7"/>',
    mask: '<path d="M4 4h16v7a8 8 0 0 1-16 0zM8.5 9.5h1M14.5 9.5h1M9 14c1.8 1.4 4.2 1.4 6 0"/>',
    hammer: '<path d="M14.5 3.5l6 6-3 3-6-6zM13 8l-9 9a1.4 1.4 0 0 0 2 2l9-9"/>',
    box: '<path d="M3 7.5L12 3l9 4.5v9L12 21l-9-4.5zM3 7.5l9 4.5 9-4.5M12 12v9"/>',
    gift: '<rect x="3.5" y="8" width="17" height="4" rx="1"/><path d="M5 12v8h14v-8M12 8v12M12 8C10.5 4 6 4 7 7c.5 1 3 1 5 1zm0 0c1.5-4 6-4 5-1-.5 1-3 1-5 1z"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    alert: '<path d="M12 3.5l9 16.5H3zM12 10v4M12 17v.3"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    equal: '<path d="M5 9h14M5 15h14"/>',
    gamepad: '<path d="M6.5 8h11a4 4 0 0 1 3.9 4.8l-.9 4.4a2.3 2.3 0 0 1-4.1.9L14.5 16h-5l-1.9 2.1a2.3 2.3 0 0 1-4.1-.9l-.9-4.4A4 4 0 0 1 6.5 8zM8 10.5v3M6.5 12h3M15.5 11.5h.01M17.5 13h.01"/>',
    cassette: '<rect x="2.5" y="5" width="19" height="14" rx="2"/><circle cx="8.5" cy="11" r="2"/><circle cx="15.5" cy="11" r="2"/><path d="M10.5 11h3M6 19l1.5-3.5h9L18 19"/>',
    vhs: '<rect x="2.5" y="6" width="19" height="12" rx="1.5"/><rect x="6" y="9" width="12" height="4.5" rx="1"/><path d="M9 11.25h.01M15 11.25h.01M5 18v-2M19 18v-2"/>',
    building: '<path d="M4 21V5l8-2v18M12 8l8 2v11M3 21h18M7.5 8v.01M7.5 12v.01M7.5 16v.01M16 13v.01M16 17v.01"/>',
    tag: '<path d="M3 12V4h8l9 9-8 8z"/><circle cx="7.5" cy="8.5" r="1.2"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
  };
  const ic = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${ICON_PATHS[n]}</svg>`;
  const I = Object.fromEntries(Object.keys(ICON_PATHS).map(k => [k, ic(k)]));

  // Thèmes « top 3 » : pas de note ni de poste, chacun compose son top 3 ; le genre sert de filtre au Pokédex.
  function top3(cfg) {
    const genres = [...new Set(cfg.db.map(p => p.pos))].sort((a, b) => a.localeCompare(b, "fr"));
    return {
      unrated: true,
      cover: true,
      ...cfg,
      slot: { A: { label: "Top 3", short: "★", fits: genres } },
      formations: { top3: { label: "Top 3", slots: ["A", "A", "A"] } },
      positions: genres.map(g => [g, g]),
    };
  }

  // Malus de note pour un joueur placé hors de son poste.
  const HORS_POSTE = 10;

  // Indices communs aux deux sports.
  const CLUE = {
    poste: { id: "poste", label: "Poste", icon: I.compass, values: p => [p.pos] },
    taille: { id: "taille", label: "Taille", icon: I.ruler, values: p => (p.h ? [`${p.h} cm`] : []) },
    naissance: { id: "naissance", label: "Année de naissance", short: "Né en", icon: I.cake, values: p => (p.y ? [String(p.y)] : []) },
    recompense: { id: "recompense", label: "Récompense", icon: I.medal, values: p => p.awards || [] },
    trophee: { id: "trophee", label: "Trophée gagné", short: "Trophée", icon: I.trophy, values: p => p.trophies || [] },
    pays: { id: "pays", label: "Sélection nationale", short: "Pays", icon: I.globe, values: p => [p.nat] },
  };

  const MUSIC_GENRES = ["Rock", "Rap US", "Rap FR", "Techno", "Électro", "Pop", "Soul & Funk", "Reggae", "Chanson", "Monde"];

  // Rugby : pas de poste, le Pokédex filtre par pays (les sélections les plus représentées).
  const RUGBY_DB = buildDB(RUGBY_PLAYERS, WIKI_RUGBY).map(p => ({ ...p, pos: p.nat }));
  const RUGBY_FILTERS = ["France", "Nouvelle-Zélande", "Afrique du Sud", "Angleterre", "Irlande", "Pays de Galles", "Écosse", "Australie", "Argentine", "Italie"];

  // ---------- Thèmes : base de joueurs, postes, formations et indices ----------
  const SPORTS = {
    foot: {
      label: "Football", icon: I.foot,
      db: buildDB(PLAYERS, WIKI),
      slot: {
        G: { label: "Gardien", short: "G", fits: ["Gardien"] },
        D: { label: "Défenseur", short: "D", fits: ["Défenseur"] },
        MA: { label: "Milieu / Attaquant", short: "M/A", fits: ["Milieu", "Attaquant"] },
      },
      formations: {
        "2-2": { label: "1 gardien · 2 défenseurs · 2 milieux/attaquants", slots: ["G", "D", "D", "MA", "MA"] },
        "1-3": { label: "1 gardien · 1 défenseur · 3 milieux/attaquants", slots: ["G", "D", "MA", "MA", "MA"] },
      },
      positions: [["Gardien", "Gardiens"], ["Défenseur", "Défenseurs"], ["Milieu", "Milieux"], ["Attaquant", "Attaquants"]],
      cats: [
        CLUE.poste, CLUE.taille, CLUE.naissance, CLUE.recompense, CLUE.trophee,
        { id: "club", label: "Club fréquenté", short: "Club", icon: I.shield, values: p => p.clubs || [] },
        CLUE.pays,
        { id: "selections", label: "Nombre de sélections", short: "Sélections", icon: I.shirt, values: p => (p.caps ? [`${p.caps} sélections`] : []) },
      ],
    },
    nba: {
      label: "NBA", icon: I.nba,
      db: buildDB(NBA_PLAYERS, WIKI_NBA),
      slot: {
        G: { label: "Meneur / Arrière", short: "G", fits: ["Meneur", "Arrière"] },
        F: { label: "Ailier", short: "F", fits: ["Ailier", "Ailier fort"] },
        C: { label: "Pivot", short: "C", fits: ["Pivot"] },
        FC: { label: "Ailier / Pivot", short: "F/C", fits: ["Ailier", "Ailier fort", "Pivot"] },
      },
      formations: {
        classique: { label: "Classique : 2 meneurs/arrières · 2 ailiers · 1 pivot", slots: ["G", "G", "F", "F", "C"] },
        street: { label: "Street Ball : 2 meneurs/arrières · 3 ailiers/pivots", slots: ["G", "G", "FC", "FC", "FC"] },
      },
      positions: [["Meneur", "Meneurs"], ["Arrière", "Arrières"], ["Ailier", "Ailiers"], ["Ailier fort", "Ailiers forts"], ["Pivot", "Pivots"]],
      cats: [
        CLUE.poste, CLUE.taille, CLUE.naissance, CLUE.recompense, CLUE.trophee,
        { id: "franchise", label: "Équipe", icon: I.nba, values: p => p.clubs || [] },
        CLUE.pays,
        { id: "draft", label: "Draft", icon: I.target, values: p => (p.draft ? [p.draft] : []) },
        { id: "universite", label: "Université", icon: I.cap, values: p => (p.college ? [p.college] : []) },
      ],
    },
    rugby: {
      label: "Rugby", icon: I.rugby,
      db: RUGBY_DB,
      slot: { A: { label: "Équipe", short: "★", fits: [...new Set(RUGBY_DB.map(p => p.pos))] } },
      formations: { libre: { label: "5 joueurs", slots: ["A", "A", "A", "A", "A"] } },
      positions: RUGBY_FILTERS.map(n => [n, n]),
      cats: [
        CLUE.taille,
        { id: "poids", label: "Poids", icon: I.weight, values: p => (p.w ? [`${p.w} kg`] : []) },
        { id: "club", label: "Club fréquenté", short: "Club", icon: I.shield, values: p => p.clubs || [] },
        CLUE.pays,
        { id: "selections", label: "Nombre de sélections", short: "Sélections", icon: I.shirt, values: p => (p.caps ? [`${p.caps} sélections`] : []) },
        { id: "titre", label: "Titre", icon: I.trophy, values: p => p.trophies || [] },
      ],
    },
    music: {
      label: "DOUREUHHH", icon: I.music,
      unrated: true,    // pas de note ni de vainqueur : la line-up est une affaire de goût
      unit: "artiste", thisUnit: "cet artiste",
      endTitle: `${I.music} Les line-ups sont prêtes !`,
      desc: {
        mystery: "Enchéris sur des artistes dont tu ne connais que quelques indices. Compose ta line-up de festival.",
        special: "Les artistes sont connus d'avance : à toi de les arracher à l'enchère pour composer ta line-up.",
      },
      db: buildDB(ARTISTS, WIKI_MUSIC).map(a => ({ ...a, pos: a.genre })),
      slot: { A: { label: "Line-up", short: "★", fits: MUSIC_GENRES } },
      formations: { lineup: { label: "5 artistes", slots: ["A", "A", "A", "A", "A"] } },
      positions: MUSIC_GENRES.map(g => [g, g]),
      cats: [
        { id: "date", label: "Naissance / formation", short: "Date", icon: I.calendar, values: p => (p.date ? [p.date] : []) },
        { id: "titre", label: "Titre", icon: I.note, values: p => p.songs || [] },
        { id: "album", label: "Album", icon: I.disc, values: p => p.albums || [] },
        { id: "nationalite", label: "Nationalité", short: "Pays", icon: I.globe, values: p => [p.nat] },
      ],
    },
    cinema: {
      label: "Coupez!", icon: I.cinema,
      unrated: true,
      strict: true,     // chacun doit remplir chaque rôle : pas de placement hors poste
      unit: "talent", thisUnit: "ce talent",
      endTitle: `${I.cinema} Les castings sont prêts !`,
      // Genre du film, tiré au sort à chaque partie et imposé aux deux joueurs.
      briefLabel: "Genre imposé",
      briefs: ["Comédie romantique", "Comédie", "Action", "Film d'auteur", "Horreur", "Aventure", "Science-fiction", "Thriller", "Drame", "Western", "Fantastique", "Policier", "Comédie musicale", "Film de guerre"],
      desc: {
        mystery: "Enchéris sur des talents dont tu ne connais que quelques indices. Monte ton casting : 4 acteurs, un réal, un compositeur.",
        special: "Les talents sont connus d'avance : à toi de les arracher à l'enchère pour monter ton film.",
      },
      db: buildDB(PEOPLE, WIKI_CINEMA),
      slot: {
        L: { label: "Premier rôle", short: "1er", fits: ["Acteur", "Actrice"] },
        S: { label: "Second rôle", short: "2nd", fits: ["Acteur", "Actrice"] },
        R: { label: "Réalisation", short: "Réal", fits: ["Réalisateur", "Réalisatrice"] },
        C: { label: "Musique", short: "Mus", fits: ["Compositeur", "Compositrice"] },
      },
      formations: { casting: { label: "2 premiers rôles · 2 seconds rôles · réalisation · musique", slots: ["L", "L", "S", "S", "R", "C"] } },
      positions: [["Acteur", "Acteurs"], ["Actrice", "Actrices"], ["Réalisateur", "Réalisateurs"], ["Réalisatrice", "Réalisatrices"], ["Compositeur", "Compositeurs"], ["Compositrice", "Compositrices"]],
      // Le métier reste visible sur la carte mystère : sans lui, impossible de savoir pour quel rôle on enchérit.
      job: p => (/^(Acteur|Actrice)$/.test(p.pos) ? `${I.mask} Acteur ou actrice` : /^R/.test(p.pos) ? `${I.cinema} Réalisation` : `${I.note} Musique`),
      cats: [
        { id: "date", label: "Date de naissance", short: "Naissance", icon: I.calendar, values: p => (p.date ? [p.date.replace("Naissance : ", "")] : []) },
        { id: "nationalite", label: "Pays", icon: I.globe, values: p => [p.nat] },
        { id: "film", label: "Film", icon: I.film, values: p => p.films || [] },
      ],
    },
    games: top3({
      label: "Micromania", icon: I.gamepad,
      unit: "jeu", units: "jeux", thisUnit: "ce jeu",
      endTitle: `${I.gamepad} Les tops 3 sont prêts !`,
      desc: {
        mystery: "Enchéris sur des jeux vidéo dont tu ne connais que quelques indices. Compose ton top 3.",
        special: "Les jeux sont connus d'avance : à toi de les arracher à l'enchère pour composer ton top 3.",
      },
      db: buildDB(GAMES, WIKI_GAMES),
      who: p => `${p.studio} · ${p.year}`,
      cats: [
        { id: "annee", label: "Année de sortie", short: "Sortie", icon: I.calendar, values: p => [String(p.year)] },
        { id: "studio", label: "Studio", icon: I.building, values: p => [p.studio] },
        { id: "plateforme", label: "Plateforme", icon: I.gamepad, values: p => p.platforms || [] },
        { id: "genre", label: "Genre", icon: I.tag, values: p => [p.pos] },
        { id: "pays", label: "Pays du studio", short: "Pays", icon: I.globe, values: p => [p.nat] },
        { id: "createur", label: "Créateur", icon: I.user, values: p => (p.creator ? [p.creator] : []) },
      ],
    }),
    songs: top3({
      label: "Mixtape Mp3", icon: I.cassette,
      unit: "titre", thisUnit: "ce titre",
      endTitle: `${I.cassette} Les mixtapes sont prêtes !`,
      desc: {
        mystery: "Enchéris sur des chansons dont tu ne connais que quelques indices. Compose ton top 3.",
        special: "Les chansons sont connues d'avance : à toi de les arracher à l'enchère pour composer ton top 3.",
      },
      db: buildDB(SONGS, WIKI_SONGS),
      who: p => `${p.artist} · ${p.year}`,
      cats: [
        { id: "annee", label: "Année de sortie", short: "Sortie", icon: I.calendar, values: p => [String(p.year)] },
        { id: "interprete", label: "Interprète", icon: I.music, values: p => [p.artist] },
        { id: "album", label: "Album", icon: I.disc, values: p => (p.album ? [p.album] : []) },
        { id: "genre", label: "Genre", icon: I.tag, values: p => [p.pos] },
        { id: "pays", label: "Pays de l'interprète", short: "Pays", icon: I.globe, values: p => [p.nat] },
      ],
    }),
    films: top3({
      label: "Video Futur", icon: I.vhs,
      unit: "film", thisUnit: "ce film",
      endTitle: `${I.vhs} Les vidéothèques sont prêtes !`,
      desc: {
        mystery: "Enchéris sur des films dont tu ne connais que quelques indices. Compose ton top 3.",
        special: "Les films sont connus d'avance : à toi de les arracher à l'enchère pour composer ton top 3.",
      },
      db: buildDB(FILMS, WIKI_FILMS),
      who: p => `${p.director} · ${p.year}`,
      cats: [
        { id: "annee", label: "Année de sortie", short: "Sortie", icon: I.calendar, values: p => [String(p.year)] },
        { id: "realisation", label: "Réalisation", icon: I.cinema, values: p => [p.director] },
        { id: "casting", label: "Acteur ou actrice", short: "Casting", icon: I.mask, values: p => p.cast || [] },
        { id: "genre", label: "Genre", icon: I.tag, values: p => [p.pos] },
        { id: "pays", label: "Pays", icon: I.globe, values: p => [p.nat] },
        { id: "musique", label: "Musique", icon: I.note, values: p => (p.composer ? [p.composer] : []) },
        { id: "recompense", label: "Récompense", icon: I.trophy, values: p => p.awards || [] },
      ],
    }),
  };
  const allOn = sp => Object.fromEntries(SPORTS[sp].cats.map(c => [c.id, true]));

  const DEFAULT_CFG = {
    names: ["Joueur 1", "Joueur 2"],
    cats: Object.fromEntries(Object.keys(SPORTS).map(sp => [sp, allOn(sp)])),
    nClues: 3,
    budget: 20,
    formation: { foot: "2-2", nba: "classique", rugby: "libre", music: "lineup", cinema: "casting", games: "top3", songs: "top3", films: "top3" },
  };

  // ---------- Utilitaires ----------
  const $app = document.getElementById("app");
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const pts = n => `${n} pt${n > 1 ? "s" : ""}`;
  const shuffle = arr => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };

  function loadCfg() {
    try {
      const saved = JSON.parse(localStorage.getItem("draftpunk.cfg"));
      if (saved) {
        // Anciennes sauvegardes : indices et formation du football à plat.
        const cats = saved.cats && "poste" in saved.cats ? { foot: saved.cats } : saved.cats || {};
        const formation = typeof saved.formation === "string" ? { foot: saved.formation } : saved.formation || {};
        if (formation.nba === "small") formation.nba = "street";  // ancien nom de Street Ball
        return {
          ...DEFAULT_CFG, ...saved,
          cats: Object.fromEntries(Object.keys(SPORTS).map(sp => [sp, { ...DEFAULT_CFG.cats[sp], ...cats[sp] }])),
          formation: { ...DEFAULT_CFG.formation, ...formation },
        };
      }
    } catch (e) {}
    return structuredClone(DEFAULT_CFG);
  }
  function saveCfg() {
    try { localStorage.setItem("draftpunk.cfg", JSON.stringify(S.cfg)); } catch (e) {}
  }

  // ---------- État ----------
  // Modes de jeu : Mystery Machine (joueurs cachés derrière des indices) ou
  // Special One (joueurs connus, seule la note est cachée jusqu'à la fin de l'enchère).
  const MODES = {
    mystery: { title: "Mystery Machine" },
    special: { title: "Special One" },
  };

  const S = {
    screen: "home",
    mode: "mystery",
    sport: "foot",  // clé de SPORTS, choisie sur l'accueil
    cfg: loadCfg(),
    pokePos: "",    // filtre de poste du Pokédex
    pokeQ: "",      // recherche du Pokédex
    pool: [],       // [{ p, clues, owner, price, slot, how }] dans l'ordre de passage
    budget: [0, 0],
    nominator: 0,   // joueur qui ouvre la prochaine enchère
    auction: null,  // { bid, leader, turn }
    reveal: null,   // index du joueur qui vient d'être attribué : révélé, puis placé à un poste
    brief: null,    // contrainte tirée au sort pour la partie (genre du film)
    bid: 1,         // valeur du sélecteur de mise
  };

  if (SPORTS[S.cfg.sport]) S.sport = S.cfg.sport;

  const NAME_MAX = 12;
  const name = i => esc((S.cfg.names[i] || "").trim().slice(0, NAME_MAX) || `Joueur ${i + 1}`);
  const teamOf = i => S.pool.filter(c => c.owner === i);
  const sport = () => SPORTS[S.sport];
  const unit = () => sport().unit || "joueur";
  const units = () => sport().units || `${unit()}s`;
  const thisUnit = () => sport().thisUnit || "ce joueur";
  const rated = () => !sport().unrated;
  const hasRoles = () => Object.keys(sport().slot).length > 1;
  // Sous-titre d'un joueur : sans poste (rugby), le pays suffit.
  const who = p => (sport().who ? esc(sport().who(p)) : p.pos === p.nat ? esc(p.nat) : `${esc(p.pos)} · ${esc(p.nat)}`);
  const cats = () => S.cfg.cats[S.sport];
  const catOf = id => sport().cats.find(c => c.id === id);
  const enabledCats = () => sport().cats.filter(c => cats()[c.id]);
  const current = () => S.pool.findIndex(c => c.owner === null);
  const formations = () => sport().formations;
  const slots = () => (formations()[S.cfg.formation[S.sport]] || Object.values(formations())[0]).slots;
  const teamSize = () => slots().length;
  const freeSlots = i => slots().map((t, k) => k).filter(k => !teamOf(i).some(c => c.slot === k));
  const fitsSlot = (t, p) => sport().slot[t].fits.includes(p.pos);
  // Places qu'un joueur peut donner à cette carte : toutes, ou seulement celles du métier en mode strict.
  const placeable = (i, c) => freeSlots(i).filter(k => !sport().strict || fitsSlot(slots()[k], c.p));
  const fits = c => fitsSlot(slots()[c.slot], c.p);
  const eff = c => c.p.r - (fits(c) ? 0 : HORS_POSTE);

  // Tire n indices en variant au maximum les catégories.
  function genClues(p, n) {
    const buckets = shuffle(enabledCats())
      .map(c => ({ cat: c.id, vals: shuffle(c.values(p)) }))
      .filter(b => b.vals.length);
    const clues = [];
    while (clues.length < n && buckets.some(b => b.vals.length)) {
      for (const b of buckets) {
        if (clues.length >= n) break;
        if (b.vals.length) clues.push({ cat: b.cat, val: b.vals.pop() });
      }
    }
    const order = id => sport().cats.findIndex(c => c.id === id);
    return clues.sort((a, b) => order(a.cat) - order(b.cat));
  }

  // Précharge la photo du joueur à l'écran pour une révélation instantanée.
  function preload(c) {
    if (c && c.p.photo) new Image().src = c.p.photo;
  }

  function newGame() {
    // Le tirage respecte la formation : 2 gardiens, 2× les défenseurs, 2× les milieux/attaquants.
    const mystery = S.mode === "mystery";
    const ok = mystery ? sport().db.filter(p => enabledCats().some(c => c.values(p).length)) : sport().db;
    const need = {};
    slots().forEach(t => (need[t] = (need[t] || 0) + 2));
    const picks = [];
    Object.entries(need).forEach(([t, n]) => picks.push(...shuffle(ok.filter(p => fitsSlot(t, p) && !picks.includes(p))).slice(0, n)));
    S.pool = shuffle(picks).map(p => ({ p, clues: mystery ? genClues(p, S.cfg.nClues) : [], owner: null, price: 0, slot: null, how: null }));
    const briefs = sport().briefs;
    S.brief = briefs ? briefs[Math.floor(Math.random() * briefs.length)] : null;
    S.budget = [S.cfg.budget, S.cfg.budget];
    S.nominator = Math.random() < 0.5 ? 0 : 1;
    S.auction = null;
    S.reveal = null;
    S.screen = "draft";
    advance();
  }

  // Détermine la situation courante du draft.
  function phase() {
    if (current() < 0) return { type: "end" };
    const need = [0, 1].map(i => teamSize() - teamOf(i).length);
    if (need[0] <= 0) return { type: "auto", to: 1 };
    if (need[1] <= 0) return { type: "auto", to: 0 };
    // Rôle déjà pourvu chez l'un : la carte revient d'office à l'autre, sans enchère.
    const open = [0, 1].map(i => placeable(i, S.pool[current()]).length > 0);
    if (!open[0]) return { type: "auto", to: 1 };
    if (!open[1]) return { type: "auto", to: 0 };
    const can = [0, 1].map(i => S.budget[i] > 0);
    if (can[0] && can[1]) return { type: "auction" };
    if (can[0] !== can[1]) return { type: "free", picker: can[0] ? 0 : 1, other: can[0] ? 1 : 0 };
    return { type: "free", picker: S.nominator, other: 1 - S.nominator, both: true };
  }

  // Attribue un joueur et le révèle ; son nouveau propriétaire le place ensuite à un poste.
  // S'il ne reste qu'un type de poste libre, le placement est automatique.
  function assign(idx, owner, price, how) {
    const c = S.pool[idx];
    c.owner = owner;
    c.price = price;
    c.how = how;
    S.budget[owner] -= price;
    const free = placeable(owner, c);
    if (new Set(free.map(k => slots()[k])).size === 1) c.slot = free[0];
    S.reveal = idx;
    render();
  }

  function advance() {
    const ph = phase();
    // Une équipe est complète : l'autre récupère les joueurs restants, un par un.
    if (ph.type === "auto") return assign(current(), ph.to, 0, "auto");
    if (ph.type === "end") S.screen = "end";
    else {
      S.bid = 1;
      preload(S.pool[current()]);
    }
    render();
  }

  // ---------- Actions ----------
  const actions = {
    home() { S.screen = "home"; render(); },
    setup(el) {
      if (el && el.dataset.mode) S.mode = el.dataset.mode;
      S.screen = "setup";
      render();
    },
    pokedex() { S.screen = "pokedex"; render(); },
    pokePos(el) { S.pokePos = el.dataset.pos; render(); },
    start() {
      if (S.mode === "mystery" && !enabledCats().length) return;
      saveCfg();
      newGame();
    },
    replay() { newGame(); },
    quit() {
      S.auction = null;
      S.reveal = null;
      actions.home();
    },
    toggleCat(el) {
      cats()[el.dataset.cat] = !cats()[el.dataset.cat];
      render();
    },
    nClues(el) { S.cfg.nClues = Math.max(1, Math.min(6, S.cfg.nClues + Number(el.dataset.d))); render(); },
    formation(el) { S.cfg.formation[S.sport] = el.dataset.f; render(); },
    sport(el) {
      S.sport = S.cfg.sport = el.dataset.sport;
      S.pokePos = "";
      saveCfg();
      render();
    },
    budgetCfg(el) { S.cfg.budget = Math.max(5, Math.min(50, S.cfg.budget + Number(el.dataset.d))); render(); },

    step(el) {
      const [min, max] = bidRange();
      S.bid = Math.max(min, Math.min(max, S.bid + Number(el.dataset.d)));
      render();
    },
    open() {
      const n = S.nominator;
      S.auction = { bid: S.bid, leader: n, turn: 1 - n };
      S.bid = S.auction.bid + 1;
      // L'adversaire ne peut pas suivre : adjugé directement.
      if (S.budget[S.auction.turn] <= S.auction.bid) return actions.pass();
      render();
    },
    raise() {
      const a = S.auction;
      a.bid = S.bid;
      a.leader = a.turn;
      a.turn = 1 - a.turn;
      S.bid = a.bid + 1;
      if (S.budget[a.turn] <= a.bid) return actions.pass();
      render();
    },
    pass() {
      const a = S.auction;
      S.auction = null;
      S.nominator = 1 - S.nominator;
      assign(current(), a.leader, a.bid, "auction");
    },
    take(el) {
      const ph = phase();
      if (ph.both) S.nominator = 1 - S.nominator;
      assign(current(), el.dataset.to === "other" ? ph.other : ph.picker, 0, "free");
    },
    place(el) {
      const c = S.pool[S.reveal];
      c.slot = placeable(c.owner, c).find(k => slots()[k] === el.dataset.type);
      render();
    },
    next() {
      S.reveal = null;
      advance();
    },
  };

  function bidRange() {
    if (S.auction) return [S.auction.bid + 1, S.budget[S.auction.turn]];
    return [1, S.budget[S.nominator]];
  }

  document.addEventListener("click", e => {
    const el = e.target.closest("[data-action]");
    if (!el || el.disabled) return;
    const fn = actions[el.dataset.action];
    if (fn) fn(el);
  });
  document.addEventListener("input", e => {
    const i = e.target.dataset.name;
    if (i !== undefined) S.cfg.names[Number(i)] = e.target.value.slice(0, NAME_MAX);
    if (e.target.dataset.search !== undefined) {
      S.pokeQ = e.target.value;
      filterPokedex();
    }
  });
  // Photo introuvable : on garde la silhouette.
  document.addEventListener("error", e => {
    if (e.target.tagName === "IMG" && e.target.dataset.photo !== undefined) e.target.replaceWith(silhouette());
  }, true);

  // Photo chargée : on retire le reflet de chargement et on l'affiche en fondu.
  document.addEventListener("load", e => {
    if (e.target.tagName === "IMG" && e.target.dataset.photo !== undefined) e.target.classList.add("ok");
  }, true);

  const calm = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  // Le navigateur refuse de vibrer tant que l'utilisateur n'a pas touché la page.
  const buzz = pattern => { try { if (navigator.userActivation?.hasBeenActive !== false) navigator.vibrate?.(pattern); } catch {} };

  // La note révélée monte de 0 jusqu'à sa valeur.
  function countUp(el) {
    const to = Number(el.textContent);
    if (!Number.isFinite(to) || calm()) return;
    const t0 = performance.now() + 220, dur = 750;
    el.textContent = "0";
    const tick = now => {
      const k = Math.min(1, Math.max(0, (now - t0) / dur));
      el.textContent = String(Math.round(to * (1 - Math.pow(1 - k, 3))));
      if (k < 1 && el.isConnected) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  // Index de la carte dont la révélation a déjà été jouée (animation, compteur, vibration).
  let shownReveal = null;

  // ---------- Rendu ----------
  function render() {
    $app.className = `screen-${S.screen}`;
    document.documentElement.dataset.theme = S.sport;
    $app.innerHTML = { home: viewHome, setup: viewSetup, draft: viewDraft, end: viewEnd, pokedex: viewPokedex }[S.screen]();
    if (S.screen === "pokedex") filterPokedex();
    $app.querySelectorAll("img[data-photo]").forEach(img => { if (img.complete && img.naturalWidth) img.classList.add("ok"); });
    if (S.screen !== "draft" || S.reveal === null) { shownReveal = null; return; }
    if (S.reveal === shownReveal) return;
    shownReveal = S.reveal;
    const rating = $app.querySelector(".mystery.revealed .m-rating");
    if (rating) countUp(rating);
    const c = S.pool[S.reveal];
    buzz(c.price ? [35, 60, 25] : 25);
  }

  // ---------- Pokédex ----------
  const fold = s => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

  function viewPokedex() {
    const list = sport().db.slice().sort((a, b) => (rated() ? b.r - a.r : 0) || a.name.localeCompare(b.name, "fr"));
    const filters = [["", "Tous"], ...sport().positions];
    return `
      <header class="topbar">
        <button class="ghost" data-action="home">← Accueil</button>
        ${logo(false)}
        <span class="topbar-spacer"></span>
      </header>
      <section class="pokedex">
        <h2>${I.book} Pokédex <small><span id="pk-count">${list.length}</span> ${units()}</small></h2>
        ${sportSwitch()}
        <div class="pk-tools">
          <input type="search" data-search placeholder="Rechercher un ${unit()}…" value="${esc(S.pokeQ)}" autocomplete="off" aria-label="Rechercher un ${unit()}">
          <div class="cats">
            ${filters.map(([v, l]) => `<button class="cat ${S.pokePos === v ? "on" : ""}" data-action="pokePos" data-pos="${v}" aria-pressed="${S.pokePos === v}">${l}</button>`).join("")}
          </div>
        </div>
        <ol class="pk-list">
          ${list.map(p => `
            <li class="pk-row" data-q="${esc(fold([p.name, p.artist, p.director, p.studio].filter(Boolean).join(" ")))}" data-pos="${esc(p.pos)}">
              <span class="pk-photo">${photo(p)}</span>
              <span class="pk-id"><b>${esc(p.name)}</b><span class="hint">${who(p)}</span></span>
              ${rated() ? `<span class="rating">${p.r}</span>` : ""}
            </li>`).join("")}
        </ol>
        <p class="credit">Photos : Wikipedia / Wikimedia Commons</p>
      </section>`;
  }

  // Filtre sur place, sans re-rendu, pour garder le focus dans le champ de recherche.
  function filterPokedex() {
    const q = fold(S.pokeQ.trim());
    let n = 0;
    document.querySelectorAll(".pk-row").forEach(row => {
      const show = (!q || row.dataset.q.includes(q)) && (!S.pokePos || row.dataset.pos === S.pokePos);
      row.hidden = !show;
      n += show;
    });
    const count = document.getElementById("pk-count");
    if (count) count.textContent = n;
  }

  // Choix du sport (accueil et Pokédex).
  const sportSwitch = () => `
    <div class="sport-switch">
      ${Object.entries(SPORTS).map(([id, sp]) => `<button class="${S.sport === id ? "on" : ""}" data-action="sport" data-sport="${id}" aria-pressed="${S.sport === id}">${sp.icon} ${sp.label}</button>`).join("")}
    </div>`;

  const logo = big => `<h1 class="logo ${big ? "big" : ""}"><span>DRAFT</span><span class="punk">PUNK</span></h1>`;

  function silhouette() {
    const t = document.createElement("template");
    t.innerHTML = silhouetteSVG();
    return t.content.firstElementChild;
  }
  function silhouetteSVG() {
    // Œuvres (jeux, chansons, films) : l'icône du thème remplace la silhouette humaine.
    if (sport().cover) return `<span class="silhouette cover-ph" aria-hidden="true">${sport().icon}<b>?</b></span>`;
    return `
      <svg class="silhouette" viewBox="0 0 160 180" aria-hidden="true">
        <defs><linearGradient id="sil" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5b3f99"/><stop offset="1" stop-color="#2a1a4f"/></linearGradient></defs>
        <circle cx="80" cy="50" r="28" fill="url(#sil)"/>
        <path d="M80 86c-24 0-38 8-48 18l-14 52c-1 5 2 10 7 11l10 2 8-30 4 41h66l4-41 8 30 10-2c5-1 8-6 7-11l-14-52c-10-10-24-18-48-18z" fill="url(#sil)"/>
        <text x="80" y="140" text-anchor="middle" class="sil-q">?</text>
      </svg>`;
  }
  const photo = (p, cls = "") => p.photo
    ? `<img class="photo ${cls}" data-photo src="${esc(p.photo)}" alt="${esc(p.name)}" loading="lazy" referrerpolicy="no-referrer">`
    : silhouetteSVG();

  function viewHome() {
    return `
      <section class="home">
        <div class="helmets" aria-hidden="true"><i class="h1"></i><i class="h2"></i></div>
        ${logo(true)}
        <p class="tagline">Tronçonneurs Production</p>
        ${sportSwitch()}
        <div class="modes">
          <button class="mode" data-action="setup" data-mode="mystery">
            <span class="mode-tag">${sport().icon} ${sport().label}</span>
            <span class="mode-icon">${silhouetteSVG()}</span>
            <span class="mode-title">Mystery Machine</span>
            <span class="mode-desc">${sport().desc?.mystery || "Enchéris sur des joueurs dont tu ne connais que quelques indices. Forme le meilleur 5."}</span>
            <span class="mode-cta">Jouer →</span>
          </button>
          <button class="mode" data-action="setup" data-mode="special">
            <span class="mode-tag">${sport().icon} ${sport().label}</span>
            <span class="mode-icon lock">${I.glasses}</span>
            <span class="mode-title">Special One</span>
            <span class="mode-desc">${sport().desc?.special || "Les joueurs sont connus, mais pas leur note : elle n'est révélée qu'une fois l'enchère close."}</span>
            <span class="mode-cta">Jouer →</span>
          </button>
        </div>
        <button class="pokedex-link" data-action="pokedex">${I.book} Pokédex ${sport().label} <small>${sport().db.length} ${units()}${rated() ? " et leurs notes" : ""}</small></button>
      </section>`;
  }

  function viewSetup() {
    const c = S.cfg;
    const mystery = S.mode === "mystery";
    const none = mystery && !enabledCats().length;
    return `
      <header class="topbar">
        <button class="ghost" data-action="home">← Accueil</button>
        ${logo(false)}
        <span class="topbar-spacer"></span>
      </header>
      <section class="setup">
        <h2>${MODES[S.mode].title} <small>${sport().icon} ${sport().label} · configuration</small></h2>

        <div class="panel">
          <h3>Joueurs</h3>
          <div class="names">
            ${[0, 1].map(i => `
              <label class="name p${i}"><span>Joueur ${i + 1}</span>
                <input data-name="${i}" value="${esc(c.names[i].slice(0, NAME_MAX))}" maxlength="${NAME_MAX}" autocomplete="off">
              </label>`).join("")}
          </div>
        </div>

        ${Object.keys(formations()).length > 1 ? `<div class="panel">
          <h3>Composition</h3>
          <p class="hint">Chaque joueur gagné doit être placé à un poste. Hors de son vrai poste, il perd ${HORS_POSTE} points de note.</p>
          <div class="formations">
            ${Object.entries(formations()).map(([id, f]) => `
              <button class="formation ${c.formation[S.sport] === id ? "on" : ""}" data-action="formation" data-f="${id}" aria-pressed="${c.formation[S.sport] === id}">
                <span class="f-slots">${f.slots.map(t => `<i class="chip">${sport().slot[t].short}</i>`).join("")}</span>
                <span>${f.label}</span>
              </button>`).join("")}
          </div>
        </div>` : ""}

        ${mystery ? `<div class="panel">
          <h3>Indices divulgués</h3>
          <p class="hint">Choisis les types d'indices qui peuvent apparaître sur les cartes mystères.</p>
          <div class="cats">
            ${sport().cats.map(k => `
              <button class="cat ${cats()[k.id] ? "on" : ""}" data-action="toggleCat" data-cat="${k.id}" aria-pressed="${!!cats()[k.id]}">
                <span>${k.icon}</span>${k.label}
              </button>`).join("")}
          </div>
          ${none ? `<p class="warn">Active au moins un type d'indice.</p>` : ""}
          <div class="row">
            <div>
              <h4>Nombre d'indices par ${unit()}</h4>
              <p class="hint">Un même type d'indice peut sortir plusieurs fois s'il a plusieurs valeurs.</p>
            </div>
            <div class="stepper">
              <button data-action="nClues" data-d="-1" ${c.nClues <= 1 ? "disabled" : ""} aria-label="Moins">−</button>
              <output>${c.nClues}</output>
              <button data-action="nClues" data-d="1" ${c.nClues >= 6 ? "disabled" : ""} aria-label="Plus">+</button>
            </div>
          </div>
        </div>` : ""}

        <div class="panel">
          <div class="row first">
            <div>
              <h4>Budget par joueur</h4>
              <p class="hint">Points à investir dans les enchères.</p>
            </div>
            <div class="stepper">
              <button data-action="budgetCfg" data-d="-1" ${c.budget <= 5 ? "disabled" : ""} aria-label="Moins">−</button>
              <output>${c.budget}</output>
              <button data-action="budgetCfg" data-d="1" ${c.budget >= 50 ? "disabled" : ""} aria-label="Plus">+</button>
            </div>
          </div>
        </div>

        <button class="primary big" data-action="start" ${none ? "disabled" : ""}>Lancer la partie</button>
      </section>`;
  }

  function clueList(clues) {
    return `<ul class="clues">${clues.map(k => `
      <li><span class="ic" aria-hidden="true">${catOf(k.cat).icon}</span><span class="lbl">${catOf(k.cat).short || catOf(k.cat).label}</span><b>${esc(k.val)}</b></li>`).join("")}
    </ul>`;
  }

  function teamPanel(i, ph) {
    const team = teamOf(i);
    const active = S.reveal !== null ? S.pool[S.reveal].slot === null && S.pool[S.reveal].owner === i : (
      (ph.type === "auction" && (S.auction ? S.auction.turn === i : S.nominator === i)) ||
      (ph.type === "free" && ph.picker === i));
    const cells = slots().map((t, k) => {
      const c = team.find(x => x.slot === k);
      return c
        ? `<span class="slot filled ${fits(c) ? "" : "off"}" title="${esc(c.p.name)} · ${sport().slot[t].label} · ${pts(c.price)}">${photo(c.p)}<em>${c.price}</em></span>`
        : `<span class="slot"><small>${sport().slot[t].short}</small></span>`;
    }).join("");
    return `
      <div class="team-bar p${i} ${active ? "active" : ""}">
        <div class="tb-head">
          <span class="pname">${name(i)}</span>
          <span class="coins"><b>${S.budget[i]}</b> pts</span>
        </div>
        <div class="slots">${cells}</div>
      </div>`;
  }

  const briefBanner = () => (S.brief ? `<p class="brief">${sport().briefLabel} : <b>${esc(S.brief)}</b></p>` : "");

  function stepper(min, max) {
    return `
      <div class="stepper bid">
        <button data-action="step" data-d="-1" ${S.bid <= min ? "disabled" : ""} aria-label="Moins">−</button>
        <output>${S.bid}</output>
        <button data-action="step" data-d="1" ${S.bid >= max ? "disabled" : ""} aria-label="Plus">+</button>
      </div>`;
  }

  function actionPanel(ph) {
    if (ph.type === "free") {
      const msg = ph.both
        ? `Plus personne n'a de points : on se répartit les derniers ${units()} gratuitement.`
        : `${name(ph.other)} n'a plus de points et récupèrera les ${units()} que tu laisses.`;
      return `
        <p class="act-msg"><b class="p${ph.picker}c">${name(ph.picker)}</b>, tu prends ${thisUnit()} ?</p>
        <p class="hint">${msg}</p>
        <div class="act-row">
          <button class="primary p${ph.picker}bg" data-action="take">Prendre gratuitement</button>
          <button class="ghost" data-action="take" data-to="other">Laisser à ${name(ph.other)}</button>
        </div>`;
    }
    if (S.auction) {
      const a = S.auction;
      const [min, max] = bidRange();
      return `
        <p class="act-msg"><b class="p${a.leader}c">${name(a.leader)}</b> mène à <b>${pts(a.bid)}</b>. <b class="p${a.turn}c">${name(a.turn)}</b>, tu relances ou tu passes ?</p>
        <div class="act-row">
          ${stepper(min, max)}
          <button class="primary p${a.turn}bg" data-action="raise">Relancer à ${S.bid}</button>
          <button class="ghost" data-action="pass">Passer</button>
        </div>`;
    }
    const [min, max] = bidRange();
    return `
      <p class="act-msg"><b class="p${S.nominator}c">${name(S.nominator)}</b>, à toi d'ouvrir l'enchère.</p>
      <div class="act-row">
        ${stepper(min, max)}
        <button class="primary p${S.nominator}bg" data-action="open">Ouvrir à ${S.bid}</button>
      </div>`;
  }

  function viewDraft() {
    const ph = phase();
    const revealing = S.reveal !== null;
    const c = S.pool[revealing ? S.reveal : current()];
    const placing = revealing && c.slot === null;
    const done = S.pool.filter(x => x.owner !== null).length;
    const lead = S.auction ? `lead-p${S.auction.leader}` : "";

    const face = revealing
      ? `<div class="mystery revealed p${c.owner} ${S.reveal !== shownReveal ? "flip" : ""}">
          <div class="m-photo">${photo(c.p)}${rated() ? `<span class="m-rating">${placing ? c.p.r : eff(c)}</span>` : ""}</div>
          <div class="m-name">${esc(c.p.name)}</div>
          <div class="hint">${who(c.p)}</div>
          ${!rated() && !placing && hasRoles() ? `<p class="placed ok">${I.check} ${sport().slot[slots()[c.slot]].label}</p>` : ""}
          ${placing || !rated() || !hasRoles() ? "" : `<p class="placed ${fits(c) ? "ok" : "off"}">${fits(c)
            ? `${I.check} Placé en ${sport().slot[slots()[c.slot]].label} : bon poste`
            : `${I.alert} Placé en ${sport().slot[slots()[c.slot]].label} : hors poste, −${HORS_POSTE} (note ${c.p.r} → ${eff(c)})`}</p>`}
          ${clueList(c.clues)}
        </div>`
      : `<div class="mystery ${lead}">
          ${S.auction ? `<span class="m-bid">${pts(S.auction.bid)}</span>` : ""}
          ${S.mode === "special"
            ? `<div class="m-photo">${photo(c.p)}${rated() ? `<span class="m-rating hidden">?</span>` : ""}</div>
               <div class="m-name">${esc(c.p.name)}</div>
               <div class="hint">${who(c.p)}${rated() ? (c.p.y ? ` · né en ${c.p.y}` : "") : c.p.date ? ` · ${esc(c.p.date)}` : ""}</div>`
            : `<div class="m-photo">${silhouetteSVG()}</div>
               ${sport().job ? `<p class="placed">${sport().job(c.p)}</p>` : ""}
               ${clueList(c.clues)}`}
        </div>`;

    const won = c.owner === null ? "" : c.how === "auto"
      ? `${I.box} ${sport().strict ? "Ce rôle est déjà pourvu chez l'adversaire" : "L'équipe adverse est complète"} : <b class="p${c.owner}c">${name(c.owner)}</b> récupère ${thisUnit()}.`
      : c.price
        ? `${I.hammer} Adjugé à <b class="p${c.owner}c">${name(c.owner)}</b> pour <b>${pts(c.price)}</b>.`
        : `${I.gift} <b class="p${c.owner}c">${name(c.owner)}</b> récupère ${thisUnit()} gratuitement.`;
    const types = placing ? [...new Set(placeable(c.owner, c).map(k => slots()[k]))] : [];
    const last = !S.pool.some(x => x.owner === null);

    const action = placing
      ? `<p class="act-msg">${won}</p>
         <p class="act-msg"><b class="p${c.owner}c">${name(c.owner)}</b>, à quel ${rated() ? "poste" : "rôle"} le places-tu ?</p>
         ${rated() ? `<p class="hint">Hors de son vrai poste, il perd ${HORS_POSTE} points de note.</p>` : ""}
         <div class="act-row">${types.sort((a, b) => fitsSlot(b, c.p) - fitsSlot(a, c.p)).map(t => !rated() || fitsSlot(t, c.p)
           ? `<button class="primary p${c.owner}bg" data-action="place" data-type="${t}">${sport().slot[t].label}${rated() ? " ✓" : ""}</button>`
           : `<button class="ghost off-place" data-action="place" data-type="${t}">${sport().slot[t].label} <span class="off-txt">−${HORS_POSTE}</span></button>`).join("")}</div>`
      : revealing
        ? `<p class="act-msg">${won}</p>
           <div class="act-row"><button class="primary" data-action="next" autofocus>${last ? "Voir le résultat →" : `${unit()[0].toUpperCase()}${unit().slice(1)} suivant →`}</button></div>`
        : actionPanel(ph);

    return `
      <header class="topbar">
        <button class="ghost" data-action="quit">${I.close} Quitter</button>
        ${logo(false)}
        <span class="counter">${Math.min(done + (revealing ? 0 : 1), S.pool.length)} / ${S.pool.length}</span>
      </header>
      ${briefBanner()}
      <section class="teams-bar">${teamPanel(0, ph)}${teamPanel(1, ph)}</section>
      <section class="stage">
        ${face}
        <div class="action">${action}</div>
      </section>`;
  }

  function viewEnd() {
    if (!rated()) return viewLineups();
    const score = i => teamOf(i).reduce((s, c) => s + eff(c), 0);
    const sc = [score(0), score(1)];
    const winner = sc[0] === sc[1] ? (S.budget[0] === S.budget[1] ? -1 : S.budget[0] > S.budget[1] ? 0 : 1) : sc[0] > sc[1] ? 0 : 1;
    const avg = i => (sc[i] / (teamOf(i).length || 1)).toLocaleString("fr-FR", { maximumFractionDigits: 1 });
    const gap = Math.abs(sc[0] - sc[1]);
    const tieNote = sc[0] === sc[1] && winner >= 0 ? `<p class="hint center">Égalité au score, départagé par les points restants.</p>` : "";
    const team = i => teamOf(i).sort((a, b) => a.slot - b.slot).map((c, k) => `
      <div class="reveal" style="animation-delay:${k * 120 + i * 60}ms">
        <div class="rv-top">
          ${hasRoles() ? `<i class="chip ${fits(c) ? "" : "off"}" title="${sport().slot[slots()[c.slot]].label}">${sport().slot[slots()[c.slot]].short}</i>` : ""}
          <span class="rv-photo">${photo(c.p)}</span>
          <div><div class="rv-name">${c.p.url ? `<a href="${esc(c.p.url)}" target="_blank" rel="noopener">${esc(c.p.name)}</a>` : esc(c.p.name)}</div><div class="hint">${who(c.p)}${fits(c) ? "" : ` · <span class="off-txt">hors poste −${HORS_POSTE}</span>`}</div></div>
          <span class="rating">${fits(c) ? "" : `<s>${c.p.r}</s> `}${eff(c)}</span>
        </div>
        <div class="price">${pts(c.price)}</div>
      </div>`).join("");
    return `
      <header class="topbar">
        <button class="ghost" data-action="home">← Accueil</button>
        ${logo(false)}
        <button class="ghost" data-action="setup">Réglages</button>
      </header>
      <section class="end">
        <h2 class="winner">${winner < 0 ? `${I.equal} Égalité parfaite !` : `${I.trophy} <span class="p${winner}c">${name(winner)}</span> remporte le draft !`}</h2>
        ${winner >= 0 && gap ? `<p class="gap">+${gap} pts de note d'avance</p>` : ""}
        ${tieNote}
        <div class="teams">
          ${[0, 1].map(i => `
            <div class="team p${i} ${winner === i ? "win" : ""}">
              <div class="team-head">
                <span class="pname">${name(i)}</span>
                <span class="total">${avg(i)}<small> de moyenne</small></span>
              </div>
              <p class="hint">${sc[i]} pts de note au total · ${S.cfg.budget - S.budget[i]} pts dépensés · ${S.budget[i]} restants</p>
              ${team(i)}
            </div>`).join("")}
        </div>
        <div class="end-actions">
          <button class="primary big" data-action="replay">Rejouer</button>
          <button class="ghost" data-action="setup">Changer les réglages</button>
        </div>
      </section>`;
  }

  // Fin de partie sans note : pas de vainqueur, chacun repart avec sa line-up, de la tête
  // d'affiche (l'enchère la plus chère) au reste de l'affiche, ou avec son casting, rôle par rôle.
  function viewLineups() {
    const roles = hasRoles();
    const lineup = i => teamOf(i).sort((a, b) => (roles ? a.slot - b.slot : b.price - a.price)).map((c, k) => `
      <div class="reveal" style="animation-delay:${k * 120 + i * 60}ms">
        <div class="rv-top">
          ${roles ? `<i class="chip" title="${sport().slot[slots()[c.slot]].label}">${sport().slot[slots()[c.slot]].short}</i>` : ""}
          <span class="rv-photo">${photo(c.p)}</span>
          <div><div class="rv-name">${c.p.url ? `<a href="${esc(c.p.url)}" target="_blank" rel="noopener">${esc(c.p.name)}</a>` : esc(c.p.name)}</div><div class="hint">${who(c.p)}</div></div>
        </div>
        <div class="price">${pts(c.price)}</div>
      </div>`).join("");
    return `
      <header class="topbar">
        <button class="ghost" data-action="home">← Accueil</button>
        ${logo(false)}
        <button class="ghost" data-action="setup">Réglages</button>
      </header>
      <section class="end">
        <h2 class="winner">${sport().endTitle}</h2>
        ${briefBanner()}
        <div class="teams">
          ${[0, 1].map(i => `
            <div class="team p${i}">
              <div class="team-head"><span class="pname">${name(i)}</span></div>
              <p class="hint">${S.cfg.budget - S.budget[i]} pts dépensés · ${S.budget[i]} restants</p>
              ${lineup(i)}
            </div>`).join("")}
        </div>
        <div class="end-actions">
          <button class="primary big" data-action="replay">Rejouer</button>
          <button class="ghost" data-action="setup">Changer les réglages</button>
        </div>
        <p class="credit">Photos et dates : Wikipedia / Wikidata</p>
      </section>`;
  }

  render();
})();
