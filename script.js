// =========================================================================
// --- BASE DE DONNÉES ASTRONOMIQUE (140 Mots du Cosmos sur 7 Niveaux) ---
// =========================================================================
const astronomyData = [
    // NIVEAU 1 : Le Système Solaire & Planètes de Proximité (20 mots)
    { en: "Sun", fr: "Soleil", emoji: "☀️", level: 1 },
    { en: "Moon", fr: "Lune", emoji: "🌙", level: 1 },
    { en: "Earth", fr: "Terre", emoji: "🌍", level: 1 },
    { en: "Planet", fr: "Planète", emoji: "🪐", level: 1 },
    { en: "Star", fr: "Étoile", emoji: "⭐", level: 1 },
    { en: "Mars", fr: "Mars", emoji: "🔴", level: 1 },
    { en: "Jupiter", fr: "Jupiter", emoji: "🟫", level: 1 },
    { en: "Saturn", fr: "Saturne", emoji: "🪐", level: 1 },
    { en: "Mercury", fr: "Mercure", emoji: "🟤", level: 1 },
    { en: "Venus", fr: "Vénus", emoji: "🟠", level: 1 },
    { en: "Neptune", fr: "Neptune", emoji: "🔵", level: 1 },
    { en: "Uranus", fr: "Uranus", emoji: "💎", level: 1 },
    { en: "Pluto", fr: "Pluton", emoji: "🌑", level: 1 },
    { en: "Sky", fr: "Ciel", emoji: "🌌", level: 1 },
    { en: "Solar system", fr: "Système solaire", emoji: "🌞", level: 1 },
    { en: "Ring", fr: "Anneau planétaire", emoji: "🪐", level: 1 },
    { en: "Atmosphere", fr: "Atmosphère", emoji: "🌍", level: 1 },
    { en: "Space", fr: "Espace", emoji: "🚀", level: 1 },
    { en: "Day", fr: "Jour", emoji: "☀️", level: 1 },
    { en: "Night", fr: "Nuit", emoji: "🌃", level: 1 },

    // NIVEAU 2 : Mécanique Orbitale & Phénomènes Célestes (20 mots)
    { en: "Orbit", fr: "Orbite", emoji: "🔄", level: 2 },
    { en: "Gravity", fr: "Gravité / Gravitation", emoji: "🍏", level: 2 },
    { en: "Axis", fr: "Axe de rotation", emoji: "📍", level: 2 },
    { en: "Rotation", fr: "Rotation", emoji: "🔄", level: 2 },
    { en: "Revolution", fr: "Révolution / Révolution orbitale", emoji: "🔄", level: 2 },
    { en: "Eclipse", fr: "Éclipse", emoji: "🌑", level: 2 },
    { en: "Solar eclipse", fr: "Éclipse solaire", emoji: "🌞", level: 2 },
    { en: "Lunar eclipse", fr: "Éclipse lunaire", emoji: "🌙", level: 2 },
    { en: "Tide", fr: "Marée (Influence lunaire)", emoji: "🌊", level: 2 },
    { en: "Solstice", fr: "Solstice", emoji: "📅", level: 2 },
    { en: "Equinox", fr: "Équinoxe", emoji: "📅", level: 2 },
    { en: "Comet", fr: "Comète", emoji: "☄️", level: 2 },
    { en: "Asteroid", fr: "Astéroïde", emoji: "🪨", level: 2 },
    { en: "Meteor", fr: "Météore / Étoile filante", emoji: "✨", level: 2 },
    { en: "Meteorite", fr: "Météorite", emoji: "🪨", level: 2 },
    { en: "Meteor shower", fr: "Pluie de météores", emoji: "🌌", level: 2 },
    { en: "Crater", fr: "Cratère d'impact", emoji: "🕳️", level: 2 },
    { en: "Phase", fr: "Phase lunaire", emoji: "🌙", level: 2 },
    { en: "Full moon", fr: "Pleine lune", emoji: "🌕", level: 2 },
    { en: "New moon", fr: "Nouvelle lune", emoji: "🌑", level: 2 },

    // NIVEAU 3 : Structures Stellaires, Étoiles & Constellations (20 mots)
    { en: "Sunspot", fr: "Tache solaire", emoji: "⚫", level: 3 },
    { en: "Solar flare", fr: "Éruption solaire", emoji: "🔥", level: 3 },
    { en: "Constellation", fr: "Constellation", emoji: "✨", level: 3 },
    { en: "Orion", fr: "Orion", emoji: "🏹", level: 3 },
    { en: "Ursa Major", fr: "Grande Ourse", emoji: "🐻", level: 3 },
    { en: "Polaris", fr: "Étoile polaire / Polaris", emoji: "⭐", level: 3 },
    { en: "Supernova", fr: "Supernova", emoji: "💥", level: 3 },
    { en: "Nebula", fr: "Nébuleuse", emoji: "☁️", level: 3 },
    { en: "White dwarf", fr: "Naine blanche", emoji: "⚪", level: 3 },
    { en: "Red giant", fr: "Géante rouge", emoji: "🔴", level: 3 },
    { en: "Neutron star", fr: "Étoile à neutrons", emoji: "⚡", level: 3 },
    { en: "Pulsar", fr: "Pulsar", emoji: "⏱️", level: 3 },
    { en: "Binary star", fr: "Étoile binaire", emoji: "👥", level: 3 },
    { en: "Core", fr: "Cœur / Noyau (D'une étoile)", emoji: "🔥", level: 3 },
    { en: "Fusion", fr: "Fusion nucléaire", emoji: "⚛️", level: 3 },
    { en: "Luminosity", fr: "Luminosité stellaire", emoji: "✨", level: 3 },
    { en: "Magnitude", fr: "Magnitude (Éclat)", emoji: "📊", level: 3 },
    { en: "Cluster", fr: "Amas stellaire", emoji: "🥞", level: 3 },
    { en: "Radiation", fr: "Rayonnement stellaire", emoji: "☢️", level: 3 },
    { en: "Stellar wind", fr: "Vent stellaire", emoji: "💨", level: 3 },

    // NIVEAU 4 : Ingénierie Spatiale, Fusées & Satellites (20 mots)
    { en: "Rocket", fr: "Fusée", emoji: "🚀", level: 4 },
    { en: "Spaceship", fr: "Vaisseau spatial", emoji: "🛸", level: 4 },
    { en: "Satellite", fr: "Satellite artificiel", emoji: "🛰️", level: 4 },
    { en: "Space shuttle", fr: "Navette spatiale", emoji: "✈️", level: 4 },
    { en: "Space station", fr: "Station spatiale", emoji: "🛰️", level: 4 },
    { en: "Rover", fr: "Astro-mobile / Rover", emoji: "🚜", level: 4 },
    { en: "Probe", fr: "Sonde spatiale", emoji: "🚀", level: 4 },
    { en: "Launchpad", fr: "Pas de tir / Aire de lancement", emoji: "🏗️", level: 4 },
    { en: "Booster", fr: "Propulseur / Booster", emoji: "💥", level: 4 },
    { en: "Capsule", fr: "Capsule spatiale", emoji: "📦", level: 4 },
    { en: "Module", fr: "Module de vol", emoji: "🧱", level: 4 },
    { en: "Antenna", fr: "Antenne parabolique", emoji: "📡", level: 4 },
    { en: "Solar panel", fr: "Panneau solaire", emoji: "🔲", level: 4 },
    { en: "Thruster", fr: "Tuyère / Propulseur vernier", emoji: "🌀", level: 4 },
    { en: "Fuel tank", fr: "Réservoir de carburant", emoji: "🛢️", level: 4 },
    { en: "Telemetry", fr: "Télémétrie", emoji: "🖥️", level: 4 },
    { en: "Heat shield", fr: "Bouclier thermique", emoji: "🛡️", level: 4 },
    { en: "Airlock", fr: "Sas de décompression", emoji: "🚪", level: 4 },
    { en: "Docking", fr: "Amarrage / Accostage", emoji: "🔗", level: 4 },
    { en: "Trajectory", fr: "Trajectoire spatiale", emoji: "🛣️", level: 4 },

    // NIVEAU 5 : Exploration Spatiale & Outils de Mesure (20 mots)
    { en: "Astronaut", fr: "Astronaute", emoji: "👩‍🚀", level: 5 },
    { en: "Cosmonaut", fr: "Cosmonaute", emoji: "👨‍🚀", level: 5 },
    { en: "Spacesuit", fr: "Scaphandre / Combinaison", emoji: "🧑‍🚀", level: 5 },
    { en: "Telescope", fr: "Télescope", emoji: "🔭", level: 5 },
    { en: "Observatory", fr: "Observatoire", emoji: "🏛️", level: 5 },
    { en: "Lens", fr: "Lentille / Objectif", emoji: "🔍", level: 5 },
    { en: "Mirror", fr: "Miroir réflecteur", emoji: "🪞", level: 5 },
    { en: "Spectrograph", fr: "Spectrographe", emoji: "🌈", level: 5 },
    { en: "Radar scan", fr: "Sondage radar", emoji: "📡", level: 5 },
    { en: "Sample", fr: "Échantillon de roche / Carotte", emoji: "🧪", level: 5 },
    { en: "Launch", fr: "Lancement / Mise à feu", emoji: "🎚️", level: 5 },
    { en: "Landing", fr: "Atterrissage / Alunissage", emoji: "🛬", level: 5 },
    { en: "Splashdown", fr: "Amerrissage", emoji: "🌊", level: 5 },
    { en: "Spacewalk", fr: "Sortie extra-véhiculaire", emoji: "🧑‍🚀", level: 5 },
    { en: "Mission control", fr: "Centre de contrôle", emoji: "🏢", level: 5 },
    { en: "Light-year", fr: "Année-lumière", emoji: "⏱️", level: 5 },
    { en: "Astronomical unit", fr: "Unité astronomique (UA)", emoji: "📏", level: 5 },
    { en: "Parsec", fr: "Parsec", emoji: "📏", level: 5 },
    { en: "Space agency", fr: "Agence spatiale", emoji: "💼", level: 5 },
    { en: "Discovery", fr: "Découverte", emoji: "✨", level: 5 },

    // NIVEAU 6 : Éléments Galactiques & Espace Profond (20 mots)
    { en: "Galaxy", fr: "Galaxie", emoji: "🌌", level: 6 },
    { en: "Milky Way", fr: "Voie Lactée", emoji: "🌌", level: 6 },
    { en: "Andromeda", fr: "Andromède", emoji: "🌌", level: 6 },
    { en: "Black hole", fr: "Trou noir", emoji: "🕳️", level: 6 },
    { en: "Event horizon", fr: "Horizon des événements", emoji: "🌅", level: 6 },
    { en: "Singularity", fr: "Singularité", emoji: "🕳️", level: 6 },
    { en: "Quasar", fr: "Quasar", emoji: "✨", level: 6 },
    { en: "Deep space", fr: "Espace profond", emoji: "🌌", level: 6 },
    { en: "Interstellar", fr: "Interstellaire", emoji: "🚀", level: 6 },
    { en: "Cosmic dust", fr: "Poussière cosmique", emoji: "🌫️", level: 6 },
    { en: "Dark matter", fr: "Matière noire", emoji: "🌑", level: 6 },
    { en: "Dark energy", fr: "Énergie sombre", emoji: "⚡", level: 6 },
    { en: "Universe", fr: "Univers", emoji: "🌍", level: 6 },
    { en: "Cosmos", fr: "Cosmos", emoji: "🌍", level: 6 },
    { en: "Wormhole", fr: "Trou de ver", emoji: "🔗", level: 6 },
    { en: "Exoplanet", fr: "Exoplanète", emoji: "🪐", level: 6 },
    { en: "Light speed", fr: "Vitesse de la lumière", emoji: "⚡", level: 6 },
    { en: "Vacuum", fr: "Vide spatial", emoji: "🕳️", level: 6 },
    { en: "Redshift", fr: "Décalage vers le rouge / Redshift", emoji: "🔴", level: 6 },
    { en: "Cosmic rays", fr: "Rayons cosmiques", emoji: "➖", level: 6 },

    // NIVEAU 7 : Astrophysique Théorique & Phénomènes Quantiques (20 mots)
    { en: "Astrophysics", fr: "Astrophysique", emoji: "🔬", level: 7 },
    { en: "Cosmology", fr: "Cosmologie", emoji: "🌍", level: 7 },
    { en: "Big Bang", fr: "Big Bang", emoji: "💥", level: 7 },
    { en: "Relativity", fr: "Relativité générale/restreinte", emoji: "📐", level: 7 },
    { en: "Space-time", fr: "Espace-temps", emoji: "🌀", level: 7 },
    { en: "Gravitational wave", fr: "Onde gravitationnelle", emoji: "〰️", level: 7 },
    { en: "Hawking radiation", fr: "Rayonnement de Hawking", emoji: "✨", level: 7 },
    { en: "Dark flow", fr: "Flux sombre", emoji: "🌊", level: 7 },
    { en: "Exobiology", fr: "Exobiologie", emoji: "🔬", level: 7 },
    { en: "Terraforming", fr: "Terraformation", emoji: "🌱", level: 7 },
    { en: "Space tourism", fr: "Tourisme spatial", emoji: "🎟️", level: 7 },
    { en: "Multiverse", fr: "Multivers", emoji: "🌐", level: 7 },
    { en: "String theory", fr: "Théorie des cordes", emoji: "🧵", level: 7 },
    { en: "Quantum mechanics", fr: "Mécanique quantique", emoji: "⚙️", level: 7 },
    { en: "Dyson sphere", fr: "Sphère de Dyson", emoji: "🪐", level: 7 },
    { en: "Interstellar medium", fr: "Milieu interstellaire", emoji: "🌫️", level: 7 },
    { en: "Time dilation", fr: "Dilatation du temps", emoji: "⏳", level: 7 },
    { en: "Orbital mechanics", fr: "Mécanique orbitale", emoji: "⚙️", level: 7 },
    { en: "Spectremetry", fr: "Spectrométrie d'émission", emoji: "🌈", level: 7 },
    { en: "Parallax", fr: "Parallaxe", emoji: "📐", level: 7 }
];

// --- ÉTATS GÉNÉRAUX & STATISTIQUES ---
let currentStreak = 0, maxStreak = 0, totalPoints = 0;
let highScores = { quiz: 0, speak: 0, timeattack: 0 };
let favoriteComponents = [];
let errorHistory = []; 
let unlockedBadges = []; 
let audioSpeed = 1.0;
let filterOnlyFavs = false;
let searchDirection = 'EN_FR';
let globalAudioCtx = null; 
let selectedVocabularyLevel = 1; 

// --- CONFIGURATION DES BADGES ULTRA-GAMING ---
const badgesDatabase = [
    { id: "first_perfect", title: "Plan de Vol Pur ! 🎯", desc: "Un perfect de 10/10 en Audit d'Étalonnage. Zéro dérive.", icon: "🛰️", color: "bg-amber-500 shadow-[0_4px_10px_rgba(245,158,11,0.4)]" },
    { id: "streak_15", title: "Maître de l'Hyperespace ! 🔥", desc: "Série légendaire de 15 sauts quantiques validés d'affilée sans collision.", icon: "🔥", color: "bg-red-500 shadow-[0_4px_10px_rgba(239,68,68,0.4)]" },
    { id: "time_20", title: "Vitesse Éclair 🕒", desc: "20 balises sécurisées au radar en mode Tempête Solaire !", icon: "🚀", color: "bg-cyan-500 shadow-[0_4px_10px_rgba(0,240,255,0.4)]" },
    { id: "polyglotte", title: "Grand Maître du Cosmos 🦾", desc: "Tu as ouvert l'accès complet aux quadrants d'astrophysique du niveau 7.", icon: "🔑", color: "bg-purple-500 shadow-[0_4px_10px_rgba(168,85,247,0.4)]" }
];

function getNextExerciseWord() {
    const currentLevelWords = astronomyData.filter(f => f.level === parseInt(selectedVocabularyLevel));
    const currentLevelErrors = errorHistory.filter(err => err.level === parseInt(selectedVocabularyLevel));
    if (currentLevelErrors.length > 0 && Math.random() < 0.35) {
        return currentLevelErrors[Math.floor(Math.random() * currentLevelErrors.length)];
    }
    return currentLevelWords[Math.floor(Math.random() * currentLevelWords.length)];
}

function checkAndUnlockBadge(badgeId) {
    if (!unlockedBadges.includes(badgeId)) {
        unlockedBadges.push(badgeId);
        localStorage.setItem('oe_unlocked_badges_astro', JSON.stringify(unlockedBadges));
        triggerConfetti();
        if(typeof renderBadgesUI === 'function') renderBadgesUI();
    }
}

// --- GESTION INTERACTIVE DU DARK MODE ---
function toggleDarkMode() {
    const html = document.documentElement;
    const icon = document.getElementById('theme-icon');
    if (html.classList.contains('dark')) {
        html.classList.remove('dark');
        if (icon) icon.className = "fa-solid fa-shuttle-space text-brandOrange";
    } else {
        html.classList.add('dark');
        if (icon) icon.className = "fa-solid fa-shuttle-space text-brandGreen";
    }
}

// --- MODULE AUDIO SYNC ---
let preferredVoice = null;
function initVoices() {
    if (!('speechSynthesis' in window)) return;
    const voices = window.speechSynthesis.getVoices();
    if (voices.length === 0) return;
    let bestVoice = voices.find(voice => voice.lang.toLowerCase().startsWith('en') && (voice.name.includes('Google') || voice.name.includes('Natural') || voice.name.includes('Neural') || voice.name.includes('Premium')));
    if (!bestVoice) bestVoice = voices.find(voice => voice.lang.toLowerCase().startsWith('en') && !voice.name.includes('Desktop'));
    if (!bestVoice) bestVoice = voices.find(voice => voice.lang.toLowerCase().startsWith('en'));
    if (bestVoice) preferredVoice = bestVoice;
}
if ('speechSynthesis' in window) {
    if (window.speechSynthesis.onvoiceschanged !== undefined) window.speechSynthesis.onvoiceschanged = initVoices;
    initVoices();
}

function setAudioSpeed(speed) {
    audioSpeed = speed;
    const btnNormal = document.getElementById('speed-normal');
    const btnSlow = document.getElementById('speed-slow');
    if (btnNormal && btnSlow) {
        if (speed === 1.0) {
            btnNormal.className = "px-3 py-1.5 bg-brandBlue text-white rounded-lg font-black shadow-sm border border-brandGreen";
            btnSlow.className = "px-3 py-1.5 bg-gray-900 text-gray-300 rounded-lg flex items-center gap-1 hover:bg-gray-800 font-bold border border-white/10";
        } else {
            btnNormal.className = "px-3 py-1.5 bg-gray-900 text-gray-300 rounded-lg font-bold hover:bg-gray-800 border border-white/10";
            btnSlow.className = "px-3 py-1.5 bg-brandBlue text-white rounded-lg flex items-center gap-1 font-black shadow-sm border border-brandGreen";
        }
    }
}

function playAudio(text) {
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'en-US';
        utterance.rate = audioSpeed;
        if (!preferredVoice) initVoices();
        if (preferredVoice) utterance.voice = preferredVoice;
        window.speechSynthesis.speak(utterance);
    } else {
        const encodedText = encodeURIComponent(text.toLowerCase());
        const audioUrl = `https://translate.google.com/translate_tts?ie=UTF-8&tl=en&client=tw-ob&q=${encodedText}`;
        const audio = new Audio(audioUrl);
        audio.playbackRate = audioSpeed;
        audio.play().catch(e => console.log("Audio failure:", e));
    }
}

function playSoundEffect(type) {
    if (!window.AudioContext && !window.webkitAudioContext) return;
    if (!globalAudioCtx) globalAudioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (globalAudioCtx.state === 'suspended') globalAudioCtx.resume();
    const osc = globalAudioCtx.createOscillator();
    const gain = globalAudioCtx.createGain();
    osc.connect(gain); gain.connect(globalAudioCtx.destination);
    if (type === 'success') {
        osc.frequency.setValueAtTime(587.33, globalAudioCtx.currentTime); 
        osc.frequency.setValueAtTime(880.00, globalAudioCtx.currentTime + 0.08);
        gain.gain.setValueAtTime(0.08, globalAudioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, globalAudioCtx.currentTime + 0.3);
        osc.start(); osc.stop(globalAudioCtx.currentTime + 0.3);
    } else if (type === 'fail') {
        osc.frequency.setValueAtTime(220.00, globalAudioCtx.currentTime);
        osc.frequency.setValueAtTime(130.81, globalAudioCtx.currentTime + 0.12);
        gain.gain.setValueAtTime(0.12, globalAudioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, globalAudioCtx.currentTime + 0.4);
        osc.start(); osc.stop(globalAudioCtx.currentTime + 0.4);
    }
}

function triggerConfetti() {
    for (let i = 0; i < 40; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.backgroundColor = ['#FF007F', '#00F0FF', '#6C5CE7', '#FFD166'][Math.floor(Math.random() * 4)];
        confetti.style.transform = `scale(${Math.random() * 0.8 + 0.5})`;
        confetti.style.animationDelay = Math.random() * 1.2 + 's';
        document.body.appendChild(confetti);
        setTimeout(() => confetti.remove(), 4000);
    }
}

// --- HISTORIQUE DES ANOMALIES ---
function registerError(compObj) {
    if (!errorHistory.some(f => f.en === compObj.en)) {
        errorHistory.push(compObj);
        localStorage.setItem('oe_error_history_astro', JSON.stringify(errorHistory));
    }
}
function removeError(englishName) {
    errorHistory = errorHistory.filter(f => f.en !== englishName);
    localStorage.setItem('oe_error_history_astro', JSON.stringify(errorHistory));
}

function getUserPlayerLevel() {
    return Math.floor(totalPoints / 150) + 1;
}

// --- SYSTÈME DE TITRES ET GRADES SPATIAUX ---
function updateLevelAndTitle() {
    const pLevel = getUserPlayerLevel();
    const levelEl = document.getElementById('user-level');
    const titleEl = document.getElementById('user-title');
    if (levelEl) levelEl.innerText = pLevel;

    let title = "Cadet de l'Espace 👩‍🚀";
    if (pLevel >= 3) title = "Pilote de Navette Orbitale 🚀";
    if (pLevel >= 6) title = "Navigateur de la Flotte Stellaires 🛰️";
    if (pLevel >= 5) checkAndUnlockBadge("polyglotte"); 
    if (pLevel >= 9) title = "Commandant de Base Lunaire 🪐";
    if (pLevel >= 12) title = "Directeur de Mission de l'Espace Profond 🏢";
    if (pLevel >= 15) title = "Grand Maître de l'Univers G.O.A.T 🌍";

    if (titleEl) titleEl.innerText = title;
    if (typeof updateLevelLockUI === 'function') updateLevelLockUI();
}

function resetStats() {
    if (confirm("Confirmer la purge complète de la console de bord et l'annulation de tes segments d'apprentissage Cosmique ?")) {
        const keysToRemove = ['oe_total_points_astro', 'oe_high_quiz_astro', 'oe_high_speak_astro', 'oe_high_timeattack_astro', 'oe_max_streak_astro', 'oe_fav_astro', 'oe_error_history_astro', 'oe_unlocked_badges_astro'];
        keysToRemove.forEach(key => localStorage.removeItem(key));
        totalPoints = 0; highScores = { quiz: 0, speak: 0, timeattack: 0 }; maxStreak = 0; currentStreak = 0; errorHistory = []; unlockedBadges = []; favoriteComponents = [];
        document.getElementById('total-points').innerText = totalPoints;
        document.getElementById('streak-count').innerText = currentStreak;
        document.getElementById('stat-high-quiz').innerText = 0;
        document.getElementById('stat-high-speak').innerText = 0;
        document.getElementById('stat-high-timeattack').innerText = 0;
        document.getElementById('stat-max-streak').innerText = 0;
        updateLevelAndTitle();
        if (typeof renderDict === 'function') renderDict();
        if (typeof updateFlashcard === 'function') updateFlashcard();
        if (typeof renderBadgesUI === 'function') renderBadgesUI();
        if (typeof renderErrorHistory === 'function') renderErrorHistory();
        alert("Radar réinitialisé ! Paré pour un nouveau cycle de boot.");
    }
}

function saveStats() {
    localStorage.setItem('oe_total_points_astro', totalPoints);
    localStorage.setItem('oe_high_quiz_astro', highScores.quiz);
    localStorage.setItem('oe_high_speak_astro', highScores.speak); 
    localStorage.setItem('oe_high_timeattack_astro', highScores.timeattack);
    localStorage.setItem('oe_max_streak_astro', maxStreak);
}

function loadStats() {
    totalPoints = parseInt(localStorage.getItem('oe_total_points_astro')) || 0;
    highScores.quiz = parseInt(localStorage.getItem('oe_high_quiz_astro')) || 0;
    highScores.speak = parseInt(localStorage.getItem('oe_high_speak_astro')) || 0; 
    highScores.timeattack = parseInt(localStorage.getItem('oe_high_timeattack_astro')) || 0;
    maxStreak = parseInt(localStorage.getItem('oe_max_streak_astro')) || 0;
    favoriteComponents = JSON.parse(localStorage.getItem('oe_fav_astro')) || [];
    errorHistory = JSON.parse(localStorage.getItem('oe_error_history_astro')) || [];
    unlockedBadges = JSON.parse(localStorage.getItem('oe_unlocked_badges_astro')) || [];
    
    document.documentElement.classList.add('dark');
    
    const totalPointsEl = document.getElementById('total-points');
    if (totalPointsEl) totalPointsEl.innerText = totalPoints;
    updateLevelAndTitle();
}