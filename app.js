// Game State
const equipmentData = window.equipmentData;

// Country Name Normalization Mapping
const COUNTRY_ALIASES = {
    "United States": ["United States of America", "USA", "United States", "US"],
    "United Kingdom": ["United Kingdom", "Great Britain", "UK", "Britain"],
    "Russia": ["Russian Federation", "Russia"],
    "Turkey": ["Turkey", "Türkiye", "Republic of Turkey"],
    "Israel": ["Israel", "State of Israel"],
    "France": ["France", "French Republic"],
    "Germany": ["Germany", "Federal Republic of Germany"],
    "Sweden": ["Sweden", "Kingdom of Sweden"],
    "China": ["China", "People's Republic of China"],
    "India": ["India", "Republic of India"],
    "Italy": ["Italy", "Italian Republic"],
    "Spain": ["Spain", "Kingdom of Spain"],
    "Pakistan": ["Pakistan", "Islamic Republic of Pakistan"],
    "Serbia": ["Serbia", "Republic of Serbia"],
    // Historical origins: Soviet-era designs accept (and highlight) every one of the
    // 15 successor states, since the design bureaux and factories were spread across them.
    "Soviet Union": ["Russia", "Russian Federation", "Ukraine", "Belarus", "Moldova", "Estonia",
        "Latvia", "Lithuania", "Georgia", "Armenia", "Azerbaijan", "Kazakhstan",
        "Uzbekistan", "Turkmenistan", "Kyrgyzstan", "Tajikistan"],
    "West Germany": ["Germany", "Federal Republic of Germany"]
};

// Historical origins that count as part of a modern country in the origin filters
// (e.g. choosing Russia also shows Soviet-era designs).
const HISTORICAL_ORIGINS = {
    "Russia": ["Soviet Union"],
    "Germany": ["West Germany"]
};

// Years each historical state existed, shown after its name on the round result
// (USSR: founded 30 Dec 1922, dissolved 26 Dec 1991; West Germany: 23 May 1949 to
// reunification on 3 Oct 1990).
const HISTORICAL_ORIGIN_YEARS = {
    "Soviet Union": "1922–1991",
    "West Germany": "1949–1990"
};

// Origin text for display, e.g. "Soviet Union (1922–1991)". Handles "A / B" origins.
function originWithYears(origin) {
    return String(origin || "").split(/\s*\/\s*/)
        .map(c => HISTORICAL_ORIGIN_YEARS[c] ? `${c} (${HISTORICAL_ORIGIN_YEARS[c]})` : c)
        .join(" / ");
}

// Micro-states that have no clickable polygon in the map GeoJSON. For these, a
// click within `radiusKm` of the country's location is treated as a correct
// country selection (since the player can't click a polygon that doesn't exist).
const POINT_COUNTRIES = {
    "Singapore": { lat: 1.3521, lng: 103.8198, radiusKm: 150 }
};

// ── Operator bonus ──────────────────────────────────────────────────────────
// Picking a country that operates the equipment (but didn't build it) earns a
// share of the points still missing after proximity scoring:
//     bonus = OPERATOR_BONUS_SHARE × (5000 − proximity points)
// Proximity is always under 5000 for a wrong country, so an operator guess can
// never equal or beat the correct origin, even right next door. It is still a
// miss everywhere else (streaks, daily combo and penalty, mistakes list).
const OPERATOR_BONUS_SHARE = 0.25;

// Users-list spellings that the map's GeoJSON spells differently
const MAP_NAME_ALIASES = {
    "North Macedonia": ["Macedonia"],
    "Côte d'Ivoire": ["Ivory Coast"],
    "Guinea-Bissau": ["Guinea Bissau"],
    "Tanzania": ["United Republic of Tanzania"],
    "Eswatini": ["Swaziland"],
    "Timor-Leste": ["East Timor"]
};

// Map polygon names (lower case) for one country name. Historical states are
// left alone here: they only ever appear as origins, never as operators.
function mapNamesFor(country) {
    const names = HISTORICAL_ORIGIN_YEARS[country] ? [] : (COUNTRY_ALIASES[country] || []);
    return [country, ...names, ...(MAP_NAME_ALIASES[country] || [])].map(n => n.toLowerCase());
}

function originMapNames(equipment) {
    return new Set(String(equipment.origin || '').split(/\s*\/\s*/)
        .flatMap(c => (COUNTRY_ALIASES[c] || [c]).concat(MAP_NAME_ALIASES[c] || []))
        .map(n => n.toLowerCase()));
}

// Named operators that are not also the origin. Vague entries such as
// "90+ countries" are ignored: only countries the list actually names count.
function operatorCountries(equipment) {
    const origin = originMapNames(equipment);
    return (equipment.users || []).filter(u =>
        !/\d|\+|countries|nations|worldwide|allies|former\b/i.test(u) &&
        !mapNamesFor(u).some(n => origin.has(n)));
}

// The operator the player picked, or null
function findOperatorHit(equipment, selectedCountry, guess) {
    const picked = (selectedCountry || '').toLowerCase();
    for (const u of operatorCountries(equipment)) {
        if (picked && mapNamesFor(u).includes(picked)) return u;
        const pt = POINT_COUNTRIES[u];
        if (pt && guess && calculateDistance(guess.lat, guess.lng, pt.lat, pt.lng) <= pt.radiusKm) return u;
    }
    return null;
}

// ── Country flag emoji helper ────────────────────────────────────────────────
// Maps every equipment origin name to its ISO 3166-1 alpha-2 code.
const COUNTRY_TO_ISO = {
    'Argentina':              'AR',
    'Australia':              'AU',
    'Austria':                'AT',
    'Azerbaijan':             'AZ',
    'Belgium':                'BE',
    'Brazil':                 'BR',
    'Canada':                 'CA',
    'China':                  'CN',
    'Croatia':                'HR',
    'Czech Republic':         'CZ',
    'Denmark':                'DK',
    'Egypt':                  'EG',
    'Finland':                'FI',
    'France':                 'FR',
    'Germany':                'DE',
    'Hungary':                'HU',
    'India':                  'IN',
    'Indonesia':              'ID',
    'Iran':                   'IR',
    'Israel':                 'IL',
    'Italy':                  'IT',
    'Japan':                  'JP',
    'Lithuania':              'LT',
    'Mexico':                 'MX',
    'Netherlands':            'NL',
    'North Korea':            'KP',
    'Norway':                 'NO',
    'Pakistan':               'PK',
    'Poland':                 'PL',
    'Romania':                'RO',
    'Russia':                 'RU',
    'Serbia':                 'RS',
    'Singapore':              'SG',
    'Slovakia':               'SK',
    'South Africa':           'ZA',
    'South Korea':            'KR',
    'Spain':                  'ES',
    'Sweden':                 'SE',
    'Switzerland':            'CH',
    'Taiwan':                 'TW',
    'Turkey':                 'TR',
    'Ukraine':                'UA',
    'United Arab Emirates':   'AE',
    'United Kingdom':         'GB',
    'United States':          'US',
    'West Germany':           'DE', // same black-red-gold flag
    'Soviet Union':           'SU'  // no flagcdn image: served locally (see LOCAL_FLAGS)
};

// Flags flagcdn.com does not have, served from the app's own assets instead.
const LOCAL_FLAGS = {
    'SU': 'assets/flags/su.svg'
};

// Converts an ISO 3166-1 alpha-2 code to a small flag <img> tag using flagcdn.com.
// flagcdn.com is a free, reliable CDN — the same internet connection used for
// the Leaflet map tiles is sufficient.
function isoToFlagImg(iso) {
    const code = iso.toLowerCase();
    const src = LOCAL_FLAGS[iso] || `https://flagcdn.com/20x15/${code}.png`;
    return `<img src="${src}"
                 alt="${iso}"
                 style="height:14px;vertical-align:middle;margin-right:3px;border-radius:1px;display:inline-block;"
                 onerror="this.style.display='none'">`;
}

// Returns flag <img> HTML for an origin string.
// Handles simple names ('Turkey' → 🇹🇷 img) and multi-country origins
// ('United States / United Kingdom' → two flag imgs).
function getCountryFlagHTML(origin) {
    if (!origin) return '';
    const parts = origin.split(/\s*\/\s*/);
    const imgs = parts
        .map(p => p.trim())
        .map(p => COUNTRY_TO_ISO[p])
        .filter(Boolean)
        .map(isoToFlagImg);
    return imgs.join(' ');
}

let state = {
    score: 0,
    round: 1,
    maxRounds: 5,
    currentEquipment: null,
    userGuess: null,
    selectedCountry: null,
    hoveredCountry: null,
    map: null,
    bgLayer: null,
    marker: null,
    actualMarker: null,
    geoJsonLayer: null,
    mapDataLoaded: false,
    bonusSubmitted: false,
    roundResults: [],
    currentRoundResult: null,
    roundTimeout: null,    // pending move to the next step of a round, cancelled on quit
    nextImage: null,       // photo already preloaded for the next round: { equipment, index }
    isDailyMode: false,
    playerName: '',
    isHardMode: false,
    isReviewMode: false,   // replaying past mistakes: no XP, medals or sharing
    missedThisGame: [],    // equipment names missed in the current game
    challenge: null,       // friend's challenge being played (see parseChallenge)
    challengeReplay: false, // already played these targets: no stats or XP
    imagesShown: [],       // photo index used each round, so a challenge link can repeat them
    frostRevealPercentage: 0,
    triviaSubmitted: false,
    currentTriviaQuestion: null,
    dailyRoundStartTime: null,
    dailyTimerInterval: null,
    dailyTimeMultiplier: 100,
    // ── Speedrun state ──
    speedrunTimeRemaining: 60,
    speedrunEndsAt: 0,     // clock time (ms) the run ends; penalties bring it forward
    speedrunTimerInterval: null,
    speedrunResults: [],          // [{name, imageSrc, correct, points, origin}]
    consecutiveCorrect: 0,        // Current correct streak for combo
    comboMultiplier: 1.0,         // 1.0 or 1.5
    bestCombo: 0,                 // Best combo streak this run
    targetsCleared: 0,            // Targets completed in speedrun
    speedrunScoreProgression: []  // Cumulative score after each target
};

// Sound System using Web Audio API
let soundEnabled = localStorage.getItem('soundEnabled') !== 'false'; // Default: enabled
let audioContext = null;

function initAudioContext() {
    if (!audioContext) {
        audioContext = new (window.AudioContext || window.webkitAudioContext)();
    }
    return audioContext;
}

function playTone(frequency, duration, type = 'sine', volume = 0.3) {
    if (!soundEnabled) return;

    try {
        const ctx = initAudioContext();
        if (ctx.state === 'suspended') {
            ctx.resume();
        }

        const oscillator = ctx.createOscillator();
        const gainNode = ctx.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(ctx.destination);

        oscillator.type = type;
        oscillator.frequency.setValueAtTime(frequency, ctx.currentTime);

        gainNode.gain.setValueAtTime(volume, ctx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration);

        oscillator.start(ctx.currentTime);
        oscillator.stop(ctx.currentTime + duration);
    } catch (e) {
        console.warn('Sound playback failed:', e);
    }
}

function playCorrectSound() {
    // Pleasant ascending two-tone chord
    playTone(523.25, 0.15, 'sine', 0.25); // C5
    setTimeout(() => playTone(659.25, 0.2, 'sine', 0.25), 100); // E5
}

function playIncorrectSound() {
    // Descending minor tone
    playTone(311.13, 0.25, 'sine', 0.2); // Eb4
    setTimeout(() => playTone(261.63, 0.3, 'sine', 0.2), 150); // C4
}

function playBonusCorrectSound() {
    // Three-note ascending fanfare
    playTone(523.25, 0.1, 'triangle', 0.3); // C5
    setTimeout(() => playTone(659.25, 0.1, 'triangle', 0.3), 80); // E5
    setTimeout(() => playTone(783.99, 0.2, 'triangle', 0.3), 160); // G5
}

function playBonusIncorrectSound() {
    // Single low tone
    playTone(196.00, 0.3, 'sine', 0.2); // G3
}

function playGameOverSound() {
    // Final fanfare
    playTone(392.00, 0.15, 'triangle', 0.25); // G4
    setTimeout(() => playTone(523.25, 0.15, 'triangle', 0.25), 100); // C5
    setTimeout(() => playTone(659.25, 0.15, 'triangle', 0.25), 200); // E5
    setTimeout(() => playTone(783.99, 0.3, 'triangle', 0.3), 300); // G5
}

function playPromotionSound() {
    // Rising five-note fanfare with a held top note
    playTone(392.00, 0.15, 'triangle', 0.3); // G4
    setTimeout(() => playTone(523.25, 0.15, 'triangle', 0.3), 130); // C5
    setTimeout(() => playTone(659.25, 0.15, 'triangle', 0.3), 260); // E5
    setTimeout(() => playTone(783.99, 0.2, 'triangle', 0.3), 390); // G5
    setTimeout(() => playTone(1046.50, 0.6, 'triangle', 0.3), 560); // C6
}

function playClickSound() {
    if (!soundEnabled) return;
    playTone(800, 0.05, 'sine', 0.1);
}

function playTickSound() { playTone(880, 0.06, 'square', 0.08); }

// ── Speedrun Timer ──────────────────────────────────────────────
function startSpeedrunTimer() {
    state.speedrunTimeRemaining = 60;
    state.speedrunEndsAt = Date.now() + 60 * 1000;
    updateSpeedrunTimerDisplay();
    document.getElementById('speedrun-timer')?.classList.remove('hidden');
    state.speedrunTimerInterval = setInterval(tickSpeedrunTimer, 200);
}
// Works from the real time, not a count of ticks: phones freeze timers while the
// app is in the background, which would otherwise pause the run.
function tickSpeedrunTimer() {
    if (!state.speedrunTimerInterval) return;
    const remaining = Math.max(0, Math.ceil((state.speedrunEndsAt - Date.now()) / 1000));
    if (remaining >= state.speedrunTimeRemaining) return; // same second still showing
    state.speedrunTimeRemaining = remaining;
    updateSpeedrunTimerDisplay();
    if (remaining <= 10 && remaining > 0) playTickSound();
    if (remaining <= 0) endSpeedrun();
}
document.addEventListener('visibilitychange', () => { if (!document.hidden) tickSpeedrunTimer(); });
function stopSpeedrunTimer() {
    if (state.speedrunTimerInterval) { clearInterval(state.speedrunTimerInterval); state.speedrunTimerInterval = null; }
    document.getElementById('speedrun-timer')?.classList.add('hidden');
}
function addSpeedrunTimePenalty(secs) {
    state.speedrunEndsAt -= secs * 1000;
    state.speedrunTimeRemaining = Math.max(0, state.speedrunTimeRemaining - secs);
    updateSpeedrunTimerDisplay();
    if (state.speedrunTimeRemaining <= 0) { stopSpeedrunTimer(); endSpeedrun(); }
}
function updateSpeedrunTimerDisplay() {
    const el = document.getElementById('speedrun-timer');
    const val = document.getElementById('speedrun-timer-value');
    if (!el || !val) return;
    val.textContent = state.speedrunTimeRemaining;
    el.classList.remove('speedrun-high','speedrun-medium','speedrun-low','speedrun-critical');
    const t = state.speedrunTimeRemaining;
    if (t > 30) el.classList.add('speedrun-high');
    else if (t > 15) el.classList.add('speedrun-medium');
    else if (t > 5) el.classList.add('speedrun-low');
    else el.classList.add('speedrun-critical');
}

// ── Combo Display ────────────────────────────────────────────
function updateComboDisplay() {
    const el = document.getElementById('combo-indicator');
    const cnt = document.getElementById('combo-streak-count');
    if (!el || !cnt) return;
    el.classList.remove('hidden');
    cnt.textContent = state.consecutiveCorrect;
    el.classList.toggle('combo-active', state.consecutiveCorrect >= 4);
}
function hideComboDisplay() { document.getElementById('combo-indicator')?.classList.add('hidden'); }

// ── Speedrun Feedback Overlay ─────────────────────────────────
function showSpeedrunFeedback(isCorrect, points, penaltySecs, operatorHit) {
    const fb = document.getElementById('speedrun-feedback'); if (!fb) return;
    const badge = document.getElementById('sf-result-badge');
    badge.textContent = isCorrect ? '✓ ON TARGET' : operatorHit ? '✗ MISSED · OPERATOR' : '✗ MISSED';
    badge.className = 'sf-result-badge ' + (isCorrect ? 'correct' : 'incorrect');
    const ptsEl = document.getElementById('sf-points');
    ptsEl.textContent = '+' + points.toLocaleString();
    ptsEl.style.color = isCorrect ? '#00ff88' : '#ff6600';
    fb.className = 'speedrun-feedback ' + (isCorrect ? 'correct-fb' : 'incorrect-fb');
    const penEl = document.getElementById('sf-penalty');
    if (penaltySecs > 0) { penEl.textContent = `⏱ -${penaltySecs}s PENALTY`; penEl.classList.remove('hidden'); } else penEl.classList.add('hidden');
    const comboEl = document.getElementById('sf-combo');
    const streak = state.consecutiveCorrect;
    if (streak >= 4) { comboEl.textContent = '🔥 COMBO ×1.5'; comboEl.classList.remove('hidden'); }
    else if (streak > 0) { comboEl.textContent = `${streak} streak`; comboEl.classList.remove('hidden'); }
    else comboEl.classList.add('hidden');
    fb.classList.remove('hidden','animating'); void fb.offsetWidth; fb.classList.add('animating');
    setTimeout(() => fb.classList.add('hidden'), 1500);
}

// ── Replay Reel ─────────────────────────────────────────────
function showReplayReel() {
    const modal = document.getElementById('replay-reel-modal');
    const grid = document.getElementById('replay-reel-grid');
    if (!modal || !grid) { endGame(); return; }
    grid.innerHTML = '';
    state.speedrunResults.forEach(r => {
        const item = document.createElement('div');
        item.className = 'reel-item ' + (r.correct ? 'reel-correct' : 'reel-incorrect');
        item.title = `View ${r.name} in Practice Hub`;
        item.innerHTML = `<img src="${r.imageSrc}" alt="${r.name}" loading="lazy"><div class="reel-item-badge">${r.correct?'✓':'✗'}</div><div class="reel-item-name">${r.name}</div>`;
        item.addEventListener('click', () => {
            const equipment = equipmentData.find(e => e.name === r.name);
            if (!equipment) return;
            openPracticeModal(equipment);
        });
        grid.appendChild(item);
    });
    const correct = state.speedrunResults.filter(r => r.correct).length;
    document.getElementById('reel-targets').textContent = state.speedrunResults.length;
    document.getElementById('reel-correct').textContent = correct;
    document.getElementById('reel-best-combo').textContent = state.bestCombo;
    document.getElementById('reel-score').textContent = state.score.toLocaleString();
    const btn = document.getElementById('replay-reel-continue-btn');
    if (btn) btn.onclick = () => { modal.classList.add('hidden'); endGame(); };
    modal.classList.remove('hidden');
}
function endSpeedrun() {
    stopSpeedrunTimer(); state.guessSubmitted = true;
    hideEquipmentPopup();
    dom.equipmentThumbnail.classList.add('hidden');
    hideComboDisplay();
    showReplayReel();
}
// ── Speedrun Archetype Detection ────────────────────────────────────────────
const ARCHETYPES = [
    {
        id: 'sniper',
        name: 'The Sniper',
        subtitle: 'Designated Marksman',
        card: 'A♦',
        cardLabel: 'Ace of Diamonds',
        img: 'Archetypes/AceOfDiamonds.jpg',
        caption: "One shot, one kill. You spent 45 seconds staring at a single piece of tank track, but hey — you got it right.",
        detect: (r, targets, accuracy) => accuracy >= 90 && targets <= 6 && targets > 0
    },
    {
        id: 'tier1',
        name: 'Tier 1 Operator',
        subtitle: 'The Ace',
        card: 'A♠',
        cardLabel: 'Ace of Spades',
        img: 'Archetypes/AceOfSpades.jpg',
        caption: "Fast, lethal, and suspiciously accurate. The CIA would like to know your location.",
        detect: (r, targets, accuracy) => targets >= 9 && accuracy >= 90
    },
    {
        id: 'suppression',
        name: 'Suppressing Fire',
        subtitle: 'The Machine Gunner',
        card: 'J♣',
        cardLabel: 'Jack of Clubs',
        img: 'Archetypes/JackOfClubs.jpg',
        caption: "Accuracy by volume! You couldn't hit the broad side of a barn, but you definitely scared it.",
        detect: (r, targets, accuracy) => targets >= 9 && accuracy < 45
    },
    {
        id: 'brokenarrow',
        name: 'Broken Arrow',
        subtitle: 'Last Stand',
        card: 'K♥',
        cardLabel: 'King of Hearts',
        img: 'Archetypes/KingOfHearts.jpg',
        caption: "You spent the first 30 seconds getting your teeth kicked in, then woke up and chose violence. A legendary comeback.",
        detect: (r, targets) => {
            if (targets < 6) return false;
            const mid = Math.floor(r.length / 2);
            const firstHalf = r.slice(0, mid);
            const secondHalf = r.slice(mid);
            const acc1 = firstHalf.length ? firstHalf.filter(x => x.correct).length / firstHalf.length : 1;
            const acc2 = secondHalf.length ? secondHalf.filter(x => x.correct).length / secondHalf.length : 0;
            return acc1 < 0.4 && acc2 >= 0.75;
        }
    },
    {
        id: 'shocker',
        name: 'Shock Trooper',
        subtitle: 'Point Man',
        card: 'J♠',
        cardLabel: 'Jack of Spades',
        img: 'Archetypes/JackOfSpades.jpg',
        caption: "You kicked the door down like a hero, then tripped over the rug and panicked for the last 15 seconds.",
        detect: (r, targets) => {
            if (targets < 6) return false;
            const mid = Math.floor(r.length / 2);
            const firstHalf = r.slice(0, mid);
            const secondHalf = r.slice(mid);
            const acc1 = firstHalf.length ? firstHalf.filter(x => x.correct).length / firstHalf.length : 0;
            const acc2 = secondHalf.length ? secondHalf.filter(x => x.correct).length / secondHalf.length : 1;
            return acc1 >= 0.75 && acc2 < 0.4;
        }
    },
    {
        id: 'loosecannon',
        name: 'Loose Cannon',
        subtitle: 'FUBAR',
        card: '🃏',
        cardLabel: 'The Joker',
        img: 'Archetypes/Joker.jpg',
        caption: "You instantly identified a prototype drone, then missed a globally famous tank. Your strategy is a coin flip with extra steps.",
        detect: (r, targets, accuracy) => accuracy >= 40 && accuracy <= 65 && targets >= 5
    },
    {
        id: 'rookie',
        name: 'The Rookie',
        subtitle: 'Shell Shocked',
        card: '2♣',
        cardLabel: 'Two of Clubs',
        img: 'Archetypes/TwoOfClubs.jpg',
        caption: "The lads have been informed. They've agreed not to bring it up. Much.",
        detect: (r, targets) => targets <= 4
    },
    {
        id: 'firemission',
        name: 'Fire Mission',
        subtitle: 'The Artillery',
        card: 'K♦',
        cardLabel: 'King of Diamonds',
        img: 'Archetypes/KingOfDiamonds.jpg',
        caption: "No rushing, no hesitation. Just the cold, mechanical clicking of a sociopath. Are you a metronome?",
        detect: () => true  // Fallback — steady, methodical
    }
];

function detectSpeedrunArchetype() {
    const r = state.speedrunResults;
    const targets = r.length;
    const correct = r.filter(x => x.correct).length;
    const accuracy = targets > 0 ? Math.round((correct / targets) * 100) : 0;
    return ARCHETYPES.find(a => a.detect(r, targets, accuracy)) || ARCHETYPES[ARCHETYPES.length - 1];
}

function showArchetypeCard(archetype) {
    const section = document.getElementById('archetype-section');
    if (!section) return;
    section.classList.remove('hidden');

    // Card label and values
    document.getElementById('archetype-name').textContent = archetype.name;
    document.getElementById('archetype-subtitle').textContent = archetype.subtitle;
    document.getElementById('archetype-card-label').textContent = archetype.cardLabel;
    document.getElementById('archetype-caption').textContent = archetype.caption;

    // Card image (front face)
    const img = document.getElementById('archetype-card-img');
    if (img) {
        img.src = archetype.img;
        img.alt = archetype.cardLabel;
        img.onerror = () => {
            // Image not yet created — show card symbol as text fallback
            img.style.display = 'none';
            const fallback = document.getElementById('archetype-card-symbol');
            if (fallback) { fallback.textContent = archetype.card; fallback.classList.remove('hidden'); }
        };
    }

    // Trigger the flip animation after a short delay for drama
    const cardEl = document.getElementById('archetype-card-flip');
    if (cardEl) {
        cardEl.classList.remove('flipped');
        void cardEl.offsetWidth; // force reflow
        setTimeout(() => cardEl.classList.add('flipped'), 800);
    }
}

function toggleSound() {
    soundEnabled = !soundEnabled;
    localStorage.setItem('soundEnabled', soundEnabled);
    updateSoundIcon();
    if (soundEnabled) {
        playClickSound();
    }
}

function updateSoundIcon() {
    const soundBtn = document.getElementById('sound-toggle');
    if (soundBtn) {
        soundBtn.textContent = soundEnabled ? '🔊' : '🔇';
        soundBtn.title = soundEnabled ? 'Sound: ON' : 'Sound: OFF';
    }
}

// DOM Elements
const screens = {
    start: document.getElementById('start-screen'),
    practice: document.getElementById('practice-screen'),
    awards: document.getElementById('awards-screen'),
    game: document.getElementById('game-screen'),
    result: document.getElementById('result-screen'),
    gameOver: document.getElementById('game-over-screen')
};

const dom = {
    score: document.getElementById('score'),
    round: document.getElementById('round'),
    image: document.getElementById('equipment-image'),
    guessBtn: document.getElementById('guess-btn'),
    equipmentPopup: document.getElementById('equipment-popup'),
    closeEquipmentBtn: document.getElementById('close-equipment'),
    equipmentThumbnail: document.getElementById('equipment-thumbnail'),
    thumbnailImage: document.getElementById('thumbnail-image'),
    resultDetails: {
        origin: document.getElementById('actual-origin'),
        distance: document.getElementById('distance-error'),
        points: document.getElementById('points-awarded')
    },
    finalScore: document.getElementById('final-score'),
    bonus: {
        section: document.getElementById('bonus-section'),
        choices: document.getElementById('bonus-choices'),
        result: document.getElementById('bonus-result')
    },
    summary: {
        section: document.getElementById('equipment-summary'),
        year: document.getElementById('summary-year'),
        status: document.getElementById('summary-status'),
        users: document.getElementById('summary-users')
    },
    trivia: {
        section: document.getElementById('trivia-section'),
        questionText: document.getElementById('trivia-question-text'),
        choices: document.getElementById('trivia-choices'),
        result: document.getElementById('trivia-result')
    }
};

// Initialization
function init() {
    setupEventListeners();
    initMap();
    setupLeaderboardModal();
    setupCallsignModal();
    setupCallsignSubmitModal();
    setupReviewPromptModal();
    setupSoundToggle();
    initImageZoom();
    registerServiceWorker();
    // Award "Top of the Board" for any period that closed since last open.
    // Delayed so Firebase has time to initialise; the function self-guards if not.
    setTimeout(() => { checkPeriodWinners(); }, 3000);
    console.log("Defence Guesser Initialized");
}

function setupSoundToggle() {
    const soundBtn = document.getElementById('sound-toggle');
    if (soundBtn) {
        soundBtn.addEventListener('click', toggleSound);
        updateSoundIcon();
    }
}

// PWA Service Worker Registration
function registerServiceWorker() {
    if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
            navigator.serviceWorker.register('./sw.js')
                .then(registration => {
                    console.log('[PWA] Service Worker registered:', registration.scope);
                })
                .catch(error => {
                    console.warn('[PWA] Service Worker registration failed:', error);
                });
        });
    }
}

// PWA Install Prompt (optional - for custom install button)
let deferredPrompt;
window.addEventListener('beforeinstallprompt', (e) => {
    // Prevent Chrome 67 and earlier from automatically showing the prompt
    e.preventDefault();
    // Stash the event so it can be triggered later
    deferredPrompt = e;
    console.log('[PWA] Install prompt available');
});

function setupEventListeners() {
    document.getElementById('start-btn').addEventListener('click', showGameOptionsModal);
    setupGameOptionsModal();
    document.getElementById('guess-btn').addEventListener('click', submitGuess);
    document.getElementById('next-btn').addEventListener('click', nextRound);
    document.getElementById('restart-btn').addEventListener('click', () => {
        if (state.isDailyMode) {
            switchScreen('start');
        } else if (state.isBattleMode) {
            startBattleGuesser();
        } else if (state.isLastStand) {
            startLastStand();
        } else if (state.isReviewMode) {
            startMistakeReview();
        } else if (state.challenge) {
            // A friend may be new here: let them choose their own game
            switchScreen('start');
            showGameOptionsModal();
        } else {
            startGame(false, gameFilters);
        }
    });
    document.getElementById('mistakes-btn').addEventListener('click', () => startMistakeReview());
    document.getElementById('debrief-review-btn').addEventListener('click', () => startMistakeReview(state.missedThisGame));
    document.getElementById('menu-btn').addEventListener('click', () => {
        switchScreen('start');
    });

    // View daily stats button (on mission debrief)
    const viewDailyStatsBtn = document.getElementById('view-daily-stats-btn');
    if (viewDailyStatsBtn) {
        viewDailyStatsBtn.addEventListener('click', () => {
            viewDailyStatsBtn.classList.remove('btn-pulse-cta');
            // Stats live in the Service Record now; BACK returns to this debrief
            openServiceRecord('stats', 'gameOver');
        });
    }

    // View daily leaderboard button (on mission debrief)
    const viewDailyLeaderboardBtn = document.getElementById('view-daily-leaderboard-btn');
    if (viewDailyLeaderboardBtn) {
        viewDailyLeaderboardBtn.addEventListener('click', () => {
            viewDailyLeaderboardBtn.classList.remove('btn-pulse-cta');
            // If a daily score was just earned and hasn't been submitted, prompt for callsign first
            if (state.isDailyMode && state.score > 0 && !hasSubmittedDailyScoreToday()) {
                openCallsignSubmitModal();
                return;
            }
            openDailyLeaderboardOnGlobal();
        });
    }

    // Share buttons
    setupChallenge();
    document.getElementById('share-x-btn').addEventListener('click', shareToX);
    document.getElementById('share-whatsapp-btn').addEventListener('click', shareToWhatsApp);
    document.getElementById('share-copy-btn').addEventListener('click', copyShareText);

    // Equipment popup minimize/maximize
    dom.closeEquipmentBtn.addEventListener('click', minimizeEquipment);
    dom.equipmentThumbnail.addEventListener('click', maximizeEquipment);

    // Result screen image preview (view equipment image from results)
    const resultImagePreview = document.getElementById('result-image-preview');
    if (resultImagePreview) {
        resultImagePreview.addEventListener('click', () => {
            showEquipmentPopup();
        });
    }

    // Practice Hub event listeners
    setupPracticeHub();

    // Help System (Terms & Conditions + How to Play)
    setupHelpSystem();

    // Daily Challenge setup
    setupDailyChallenge();

    // Quit game button setup
    setupQuitGame();

    // First-time tutorial tooltip
    setupFirstTimeTutorial();
}

// Quit Game functionality
function setupQuitGame() {
    const quitBtn = document.getElementById('quit-game-btn');
    const quitModal = document.getElementById('quit-modal');
    const quitConfirmBtn = document.getElementById('quit-confirm-btn');
    const quitCancelBtn = document.getElementById('quit-cancel-btn');

    if (quitBtn) {
        quitBtn.addEventListener('click', showQuitModal);
    }

    if (quitConfirmBtn) {
        quitConfirmBtn.addEventListener('click', () => {
            hideQuitModal();
            quitGame();
        });
    }

    if (quitCancelBtn) {
        quitCancelBtn.addEventListener('click', hideQuitModal);
    }

    // Close modal on background click
    if (quitModal) {
        quitModal.addEventListener('click', (e) => {
            if (e.target === quitModal) {
                hideQuitModal();
            }
        });
    }
}

function showQuitModal() {
    const quitModal = document.getElementById('quit-modal');
    if (quitModal) {
        document.getElementById('quit-text').textContent = state.ranked
            ? `This is a ranked duel. You have ${rankedMinutesLeft(state.ranked.deadline)} to come back from the Duel menu. After that, rounds you haven't played score 0.`
            : 'Are you sure you wish to quit? All progress will be lost.';
        quitModal.classList.remove('hidden');
    }
}

function hideQuitModal() {
    const quitModal = document.getElementById('quit-modal');
    if (quitModal) {
        quitModal.classList.add('hidden');
    }
}

function quitGame() {
    clearTimeout(state.roundTimeout);
    stopDailyTimer();
    stopSpeedrunTimer();
    hideComboDisplay();
    // Reset round display label safely (no innerHTML — preserves dom.round reference)
    const roundLabel = document.getElementById('round-label');
    if (roundLabel) roundLabel.textContent = 'ROUND: ';
    dom.round.textContent = '1';

    state.score = 0;
    state.round = 1;
    state.currentEquipment = null;
    state.userGuess = null;
    state.selectedCountry = null;
    state.bonusSubmitted = false;
    state.roundResults = [];
    state.currentRoundResult = null;

    state.ranked = null; // still open on the server until its time runs out

    hideEquipmentPopup();
    dom.equipmentThumbnail.classList.add('hidden');

    resetMapVisuals();

    switchScreen('start');
}


// Equipment Popup Controls
function minimizeEquipment() {
    resetImageZoom(); // Reset zoom when minimizing
    hideEquipmentPopup();
    // Only show game thumbnail if on game screen
    if (!screens.game.classList.contains('hidden')) {
        dom.equipmentThumbnail.classList.remove('hidden');

        // Apply blur to thumbnail in Hard Mode to prevent cheating
        if (state.isHardMode) {
            dom.equipmentThumbnail.classList.add('hard-mode-blur');
        } else {
            dom.equipmentThumbnail.classList.remove('hard-mode-blur');
        }
    }
}

function maximizeEquipment() {
    showEquipmentPopup();
    dom.equipmentThumbnail.classList.add('hidden');
    dom.equipmentThumbnail.classList.remove('hard-mode-blur');
}

function showEquipmentPopup() {
    dom.equipmentPopup.classList.remove('hidden');
    dom.equipmentPopup.classList.remove('minimized');

    // Show first-time tutorial if user hasn't seen it
    if (!hasSeenTutorial() && !screens.game.classList.contains('hidden')) {
        showFirstTimeTutorial();
    }
}

function hideEquipmentPopup() {
    resetImageZoom();
    dom.equipmentPopup.classList.add('hidden');

    // Also hide the tutorial tooltip when closing
    hideFirstTimeTutorial();
}

// First-time tutorial tooltip functions
function hasSeenTutorial() {
    return localStorage.getItem('hasSeenMinimizeTutorial') === 'true';
}

function markTutorialAsSeen() {
    localStorage.setItem('hasSeenMinimizeTutorial', 'true');
}

function showFirstTimeTutorial() {
    const tooltip = document.getElementById('first-time-tooltip');
    if (tooltip && !hasSeenTutorial()) {
        tooltip.classList.remove('hidden');
    }
}

function hideFirstTimeTutorial() {
    const tooltip = document.getElementById('first-time-tooltip');
    if (tooltip) {
        tooltip.classList.add('hidden');
        markTutorialAsSeen();
    }
}

function setupFirstTimeTutorial() {
    const dismissBtn = document.getElementById('tooltip-dismiss-btn');
    if (dismissBtn) {
        dismissBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            hideFirstTimeTutorial();
        });
    }

    // Hard Mode tutorial dismiss button
    const hmDismissBtn = document.getElementById('hard-mode-tutorial-dismiss');
    if (hmDismissBtn) {
        hmDismissBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            hideHardModeTutorial();
        });
    }
}

// Hard Mode first-time tutorial functions
function hasSeenHardModeTutorial() {
    return localStorage.getItem('hasSeenHardModeTutorial') === 'true';
}

function markHardModeTutorialSeen() {
    localStorage.setItem('hasSeenHardModeTutorial', 'true');
}

function showHardModeTutorial() {
    const tutorial = document.getElementById('hard-mode-tutorial');
    if (tutorial && !hasSeenHardModeTutorial()) {
        tutorial.classList.remove('hidden');
        // Pause frost interactions while tutorial is visible
        removeFrostInteractions();
    }
}

function hideHardModeTutorial() {
    const tutorial = document.getElementById('hard-mode-tutorial');
    if (tutorial) {
        tutorial.classList.add('hidden');
        markHardModeTutorialSeen();
        // Resume frost interactions after dismissing tutorial
        setupFrostInteractions();
    }
}

// ===========================
// HARD MODE - FROST CANVAS SYSTEM
// ===========================

// Frost state
let frostState = {
    canvas: null,
    ctx: null,
    image: null,
    layer: null,  // Offscreen canvas holding the frost, minus everything melted so far
    coverage: null,  // Grid (Uint8Array) of melted cells, so overlapping strokes only count once
    coverageCols: 0,
    coverageRows: 0,
    coverageCell: 4,  // px per grid cell
    activeTouches: new Map(),  // Map of touch/mouse ID to { x, y, currentRadius }
    animationId: null,
    isInitialized: false,
    maxRevealRadius: 80,  // max radius in pixels
    // The melt grows with time and thins with distance moved, so a fast drag
    // leaves a thin line and a slow one a thick line.
    minDragRadius: 10,  // thinnest trail, for very fast drags
    dragThinning: 120,  // px of movement over which the melt thins out (higher = thicker trails)
    dragStep: 3,  // px between trail stamps
    revealDuration: 5000,  // 5 seconds to full reveal
    totalRevealedArea: 0,  // px² melted, overlaps counted once
    totalRevealTime: 0,  // Total milliseconds spent actively revealing
    lastAnimationTime: 0,  // For tracking delta time
    gracePeriod: 4000,  // 4 seconds before multiplier starts dropping
    // Grace also ends once this much is melted (about one 4-second hold), so a
    // fast sweep can't clear the whole image for free.
    graceArea: 19000,
    // Fixed reference area used to normalise the reveal percentage so that
    // the multiplier drop is the same regardless of the actual image/canvas size.
    // Chosen as a typical mid-size display canvas (~600×350 px).
    REFERENCE_AREA: 210000
};

function initFrostCanvas() {
    const canvas = document.getElementById('frost-canvas');
    const container = document.getElementById('image-zoom-container');
    const equipmentImage = document.getElementById('equipment-image');

    if (!canvas || !container || !equipmentImage) return;

    frostState.canvas = canvas;
    frostState.ctx = canvas.getContext('2d');
    frostState.image = equipmentImage;

    // Wait for image to load before initializing
    if (equipmentImage.complete && equipmentImage.naturalWidth > 0) {
        setupFrostCanvasSize();
    } else {
        equipmentImage.addEventListener('load', setupFrostCanvasSize, { once: true });
    }
}

function setupFrostCanvasSize() {
    const canvas = frostState.canvas;
    const container = document.getElementById('image-zoom-container');

    if (!canvas || !container) return;

    // Match canvas to container size
    const rect = container.getBoundingClientRect();
    canvas.width = rect.width;
    canvas.height = rect.height;

    // Render the frost once; melting erases from this layer
    const layer = document.createElement('canvas');
    layer.width = canvas.width;
    layer.height = canvas.height;
    const layerCtx = layer.getContext('2d');
    layerCtx.fillStyle = 'rgba(220, 235, 250, 0.95)';
    layerCtx.fillRect(0, 0, layer.width, layer.height);
    drawFrostTexture(layerCtx, layer.width, layer.height);
    layerCtx.globalCompositeOperation = 'destination-out';
    frostState.layer = layer;

    frostState.coverageCols = Math.ceil(canvas.width / frostState.coverageCell);
    frostState.coverageRows = Math.ceil(canvas.height / frostState.coverageCell);
    frostState.coverage = new Uint8Array(frostState.coverageCols * frostState.coverageRows);
    frostState.totalRevealedArea = 0;

    frostState.isInitialized = true;

    // Draw initial fully frosted state
    drawFrostOverlay();
}

function showFrostOverlay() {
    const canvas = document.getElementById('frost-canvas');
    const multiplier = document.getElementById('frost-multiplier');

    if (canvas) canvas.classList.remove('hidden');
    if (multiplier) multiplier.classList.remove('hidden');

    // Reset frost state for new round
    frostState.activeTouches.clear();
    frostState.totalRevealedArea = 0;
    frostState.totalRevealTime = 0;
    frostState.lastAnimationTime = 0;
    state.frostRevealPercentage = 0;

    // Initialize if needed
    if (!frostState.isInitialized) {
        initFrostCanvas();
    } else {
        setupFrostCanvasSize();
    }

    // Setup interactions
    setupFrostInteractions();

    // Update multiplier display
    updateMultiplierDisplay();

    // Start animation loop
    startFrostAnimation();

    // Show hard mode tutorial on first play
    if (!hasSeenHardModeTutorial()) {
        // Small delay so frost is visually rendered before overlay appears
        setTimeout(() => showHardModeTutorial(), 200);
    }
}

function hideFrostOverlay() {
    const canvas = document.getElementById('frost-canvas');
    const multiplier = document.getElementById('frost-multiplier');

    if (canvas) canvas.classList.add('hidden');
    if (multiplier) multiplier.classList.add('hidden');

    // Stop animation
    if (frostState.animationId) {
        cancelAnimationFrame(frostState.animationId);
        frostState.animationId = null;
    }

    // Remove event listeners
    removeFrostInteractions();
}

function setupFrostInteractions() {
    const canvas = frostState.canvas;
    if (!canvas) return;

    // Mouse events
    canvas.addEventListener('mousedown', onFrostPointerDown);
    // Tracked on window so a drag survives briefly leaving the image
    window.addEventListener('mousemove', onFrostPointerMove);
    window.addEventListener('mouseup', onFrostPointerUp);

    // Touch events
    canvas.addEventListener('touchstart', onFrostTouchStart, { passive: false });
    canvas.addEventListener('touchmove', onFrostTouchMove, { passive: false });
    canvas.addEventListener('touchend', onFrostTouchEnd);
    canvas.addEventListener('touchcancel', onFrostTouchEnd);
}

function removeFrostInteractions() {
    const canvas = frostState.canvas;
    if (!canvas) return;

    canvas.removeEventListener('mousedown', onFrostPointerDown);
    window.removeEventListener('mousemove', onFrostPointerMove);
    window.removeEventListener('mouseup', onFrostPointerUp);

    canvas.removeEventListener('touchstart', onFrostTouchStart);
    canvas.removeEventListener('touchmove', onFrostTouchMove);
    canvas.removeEventListener('touchend', onFrostTouchEnd);
    canvas.removeEventListener('touchcancel', onFrostTouchEnd);
}

function onFrostPointerDown(e) {
    if (e.button !== 0) return;
    e.preventDefault();
    beginMelt('mouse', getCanvasPosition(e));
}

function onFrostPointerMove(e) {
    if (!frostState.activeTouches.has('mouse')) return;
    // Button was released outside the window
    if (!(e.buttons & 1)) {
        endMelt('mouse');
        return;
    }
    moveMelt('mouse', getCanvasPosition(e));
}

function onFrostPointerUp(e) {
    if (e.button === 0) endMelt('mouse');
}

function onFrostTouchStart(e) {
    e.preventDefault();
    // Two fingers means pinch-zoom: stop melting so the gesture doesn't cost score
    if (e.touches.length > 1) {
        for (const id of [...frostState.activeTouches.keys()]) endMelt(id);
        return;
    }
    for (const touch of e.changedTouches) {
        beginMelt(touch.identifier, getCanvasPosition(touch));
    }
}

function onFrostTouchMove(e) {
    e.preventDefault();
    for (const touch of e.changedTouches) {
        moveMelt(touch.identifier, getCanvasPosition(touch));
    }
}

function onFrostTouchEnd(e) {
    for (const touch of e.changedTouches) {
        endMelt(touch.identifier);
    }
}

// Accepts a MouseEvent or a Touch
function getCanvasPosition(point) {
    const canvas = frostState.canvas;
    const rect = canvas.getBoundingClientRect();
    // Scale in case the canvas is displayed at a different size than it was created
    return {
        x: (point.clientX - rect.left) * (canvas.width / rect.width),
        y: (point.clientY - rect.top) * (canvas.height / rect.height)
    };
}

function beginMelt(id, pos) {
    frostState.activeTouches.set(id, {
        x: pos.x,
        y: pos.y,
        currentRadius: 0
    });
}

// Melt a trail from the last position to the new one. The radius shrinks with distance
// here and grows with time in updateFrostReveal, so the width follows the drag speed.
function moveMelt(id, pos) {
    const touch = frostState.activeTouches.get(id);
    if (!touch) return;

    const { minDragRadius, dragThinning, dragStep } = frostState;
    const dx = pos.x - touch.x;
    const dy = pos.y - touch.y;
    const distance = Math.hypot(dx, dy);
    if (distance < dragStep) return;

    const startRadius = Math.max(touch.currentRadius, minDragRadius);
    const radiusAfter = moved =>
        minDragRadius + (startRadius - minDragRadius) * Math.exp(-moved / dragThinning);

    const steps = Math.ceil(distance / dragStep);
    for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        meltCircle(touch.x + dx * t, touch.y + dy * t, radiusAfter(distance * t));
    }

    touch.x = pos.x;
    touch.y = pos.y;
    touch.currentRadius = radiusAfter(distance);
}

function endMelt(id) {
    const touch = frostState.activeTouches.get(id);
    if (!touch) return;
    meltCircle(touch.x, touch.y, touch.currentRadius);
    frostState.activeTouches.delete(id);
}

// Permanently melt a circle of frost
function meltCircle(x, y, radius) {
    if (radius <= 0 || !frostState.layer) return;
    drawRevealGradient(frostState.layer.getContext('2d'), x, y, radius);
    markCoverage(x, y, radius);
}

// Record a circle as melted, adding only newly uncovered area to the total
function markCoverage(x, y, radius) {
    const { coverage, coverageCols, coverageRows, coverageCell: cell } = frostState;
    if (!coverage) return;

    const minCol = Math.max(0, Math.floor((x - radius) / cell));
    const maxCol = Math.min(coverageCols - 1, Math.floor((x + radius) / cell));
    const minRow = Math.max(0, Math.floor((y - radius) / cell));
    const maxRow = Math.min(coverageRows - 1, Math.floor((y + radius) / cell));

    for (let row = minRow; row <= maxRow; row++) {
        for (let col = minCol; col <= maxCol; col++) {
            const index = row * coverageCols + col;
            if (coverage[index]) continue;
            const dx = (col + 0.5) * cell - x;
            const dy = (row + 0.5) * cell - y;
            if (dx * dx + dy * dy <= radius * radius) {
                coverage[index] = 1;
                frostState.totalRevealedArea += cell * cell;
            }
        }
    }
}

function startFrostAnimation() {
    function animate() {
        updateFrostReveal();
        drawFrostOverlay();
        calculateRevealPercentage();
        updateMultiplierDisplay();

        frostState.animationId = requestAnimationFrame(animate);
    }
    animate();
}

function updateFrostReveal() {
    const now = Date.now();

    const deltaTime = frostState.lastAnimationTime > 0 ? now - frostState.lastAnimationTime : 0;
    frostState.lastAnimationTime = now;

    // Track total reveal time when user is actively revealing
    if (frostState.activeTouches.size > 0) {
        frostState.totalRevealTime += deltaTime;
    }

    // Grow each active melt along an ease-out curve, continuing from its current radius
    const maxRadius = frostState.maxRevealRadius;
    for (const touch of frostState.activeTouches.values()) {
        const remaining = Math.sqrt(1 - touch.currentRadius / maxRadius);
        const next = Math.max(remaining - deltaTime / frostState.revealDuration, 0);
        touch.currentRadius = maxRadius * (1 - next * next);
        markCoverage(touch.x, touch.y, touch.currentRadius);
    }
}

function drawFrostOverlay() {
    const { ctx, canvas, layer } = frostState;

    if (!ctx || !canvas || !layer) return;

    // Remaining frost, with everything melted so far already erased
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(layer, 0, 0);

    // Erase the still-growing circles under each active finger / cursor
    ctx.save();
    ctx.globalCompositeOperation = 'destination-out';
    for (const touch of frostState.activeTouches.values()) {
        if (touch.currentRadius > 0) {
            drawRevealGradient(ctx, touch.x, touch.y, touch.currentRadius);
        }
    }
    ctx.restore();
}

function drawFrostTexture(ctx, width, height) {
    // Create heavy frost texture that significantly obscures the image

    // Layer 1: Dense white dots for primary frost
    ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
    const dotCount = Math.floor((width * height) / 100);  // Much denser
    for (let i = 0; i < dotCount; i++) {
        const x = (i * 7919) % width;
        const y = (i * 104729) % height;
        const size = ((i * 31) % 4) + 1;
        ctx.beginPath();
        ctx.arc(x, y, size, 0, Math.PI * 2);
        ctx.fill();
    }

    // Layer 2: Larger semi-transparent blobs for blur effect
    ctx.fillStyle = 'rgba(230, 240, 250, 0.4)';
    const blobCount = Math.floor((width * height) / 800);
    for (let i = 0; i < blobCount; i++) {
        const x = (i * 12347) % width;
        const y = (i * 56789) % height;
        const size = ((i * 17) % 8) + 4;
        ctx.beginPath();
        ctx.arc(x, y, size, 0, Math.PI * 2);
        ctx.fill();
    }

    // Layer 3: Ice crystal pattern
    ctx.fillStyle = 'rgba(200, 220, 240, 0.3)';
    const crystalCount = Math.floor((width * height) / 1500);
    for (let i = 0; i < crystalCount; i++) {
        const x = (i * 31337) % width;
        const y = (i * 271828) % height;
        const size = ((i * 23) % 12) + 6;
        ctx.beginPath();
        ctx.arc(x, y, size, 0, Math.PI * 2);
        ctx.fill();
    }
}

function drawRevealGradient(ctx, x, y, radius) {
    // Create radial gradient for smooth edges
    const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
    gradient.addColorStop(0, 'rgba(0, 0, 0, 1)');
    gradient.addColorStop(0.7, 'rgba(0, 0, 0, 0.8)');
    gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');

    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
}

function calculateRevealPercentage() {
    // Normalise against a FIXED reference area rather than the actual canvas size.
    // This ensures the multiplier penalty is the same regardless of image dimensions:
    // a small image won't be unfairly penalised just because each melted patch
    // covers a larger fraction of its smaller canvas.
    state.frostRevealPercentage = Math.min((frostState.totalRevealedArea / frostState.REFERENCE_AREA) * 100, 100);
}

function getScoreMultiplier() {
    // Grace period: first 4 seconds of revealing = 100% multiplier,
    // unless a fast drag has already melted more than graceArea
    // After grace period: 3x faster penalty based on reveal percentage
    // Formula: 100% reveal after grace = 20% score multiplier (minimum)

    if (frostState.totalRevealTime <= frostState.gracePeriod &&
        frostState.totalRevealedArea <= frostState.graceArea) {
        // Within grace period - always 100%
        return 100;
    }

    // After grace period: 3x the original rate (original was 0.8, now 2.4)
    const multiplier = 100 - (state.frostRevealPercentage * 2.4);
    return Math.max(multiplier, 20);
}

function updateMultiplierDisplay() {
    const multiplierEl = document.getElementById('frost-multiplier');
    const valueEl = multiplierEl?.querySelector('.multiplier-value');

    if (!multiplierEl || !valueEl) return;

    const multiplier = Math.round(getScoreMultiplier());
    valueEl.textContent = `${multiplier}%`;

    // Update color class based on value
    multiplierEl.classList.remove('high', 'medium', 'low');
    if (multiplier >= 70) {
        multiplierEl.classList.add('high');
    } else if (multiplier >= 40) {
        multiplierEl.classList.add('medium');
    } else {
        multiplierEl.classList.add('low');
    }
}

// ===========================
// DAILY CHALLENGE TIME ATTACK
// ===========================

const DAILY_GRACE_PERIOD_MS = 5000; // 5-second grace period before penalty starts
const DAILY_PENALTY_RATE    = 5;    // % per second deducted after grace period
const DAILY_MIN_MULTIPLIER  = 20;   // Minimum score multiplier % (floor)

function getDailyTimeMultiplier() {
    if (!state.dailyRoundStartTime) return 100;
    const elapsed = Date.now() - state.dailyRoundStartTime;
    if (elapsed <= DAILY_GRACE_PERIOD_MS) return 100;
    const secondsAfterGrace = (elapsed - DAILY_GRACE_PERIOD_MS) / 1000;
    return Math.max(100 - secondsAfterGrace * DAILY_PENALTY_RATE, DAILY_MIN_MULTIPLIER);
}

function startDailyTimer() {
    if (!state.isDailyMode) return;
    stopDailyTimer(); // Clear any leftover from a previous round

    state.dailyRoundStartTime = Date.now();
    state.dailyTimeMultiplier = 100;

    const timerEl    = document.getElementById('daily-timer');
    const timerValue = document.getElementById('daily-timer-value');
    const timerLabel = document.getElementById('daily-timer-label');
    if (!timerEl || !timerValue || !timerLabel) return;

    timerEl.classList.remove('hidden');
    let hasTransitioned = false;

    state.dailyTimerInterval = setInterval(() => {
        const elapsed = Date.now() - state.dailyRoundStartTime;
        const inGrace = elapsed < DAILY_GRACE_PERIOD_MS;

        if (inGrace) {
            // Grace period: show countdown
            const secondsLeft = Math.ceil((DAILY_GRACE_PERIOD_MS - elapsed) / 1000);
            timerValue.textContent = secondsLeft;
            timerLabel.textContent = 'GO IN';
            timerEl.className = 'daily-timer grace';
            hasTransitioned = false;
        } else {
            // Penalty phase: show live multiplier
            if (!hasTransitioned) {
                timerEl.classList.add('transition-flash');
                setTimeout(() => timerEl.classList.remove('transition-flash'), 450);
                hasTransitioned = true;
            }
            const multiplier = getDailyTimeMultiplier();
            state.dailyTimeMultiplier = multiplier;
            timerValue.textContent = `${Math.round(multiplier)}%`;
            timerLabel.textContent = 'SCORE';
            timerEl.className = 'daily-timer';
            if (multiplier >= 70)      timerEl.classList.add('high');
            else if (multiplier >= 40) timerEl.classList.add('medium');
            else                       timerEl.classList.add('low');
        }
    }, 100);
}

function stopDailyTimer() {
    // Capture the current multiplier BEFORE nulling the start time
    if (state.dailyRoundStartTime) {
        state.dailyTimeMultiplier = Math.round(getDailyTimeMultiplier());
    }
    if (state.dailyTimerInterval) {
        clearInterval(state.dailyTimerInterval);
        state.dailyTimerInterval = null;
    }
    state.dailyRoundStartTime = null;
    const timerEl = document.getElementById('daily-timer');
    if (timerEl) timerEl.classList.add('hidden');
}

// Image Pinch-Zoom System
let imageZoomState = {
    scale: 1,
    translateX: 0,
    translateY: 0,
    startDistance: 0,
    startScale: 1,
    startTranslateX: 0,
    startTranslateY: 0,
    startCenterX: 0,
    startCenterY: 0,
    isPinching: false,
    isPanning: false,
    lastTouchX: 0,
    lastTouchY: 0,
    isMouseDragging: false,
    lastMouseX: 0,
    lastMouseY: 0
};

function initImageZoom() {
    const container = document.getElementById('image-zoom-container');
    const image = document.getElementById('equipment-image');

    if (!container || !image) return;

    // Touch events for pinch-zoom and pan
    container.addEventListener('touchstart', handleTouchStart, { passive: false });
    container.addEventListener('touchmove', handleTouchMove, { passive: false });
    container.addEventListener('touchend', handleTouchEnd, { passive: false });
    container.addEventListener('touchcancel', handleTouchEnd, { passive: false });

    // Zoom button controls
    const zoomInBtn = document.getElementById('zoom-in-btn');
    const zoomOutBtn = document.getElementById('zoom-out-btn');

    if (zoomInBtn) {
        zoomInBtn.addEventListener('click', () => zoomImageByButton(1.5));
    }
    if (zoomOutBtn) {
        zoomOutBtn.addEventListener('click', () => zoomImageByButton(0.67));
    }

    // Double-tap to reset zoom
    let lastTap = 0;
    container.addEventListener('touchend', (e) => {
        const currentTime = new Date().getTime();
        const tapLength = currentTime - lastTap;
        if (tapLength < 300 && tapLength > 0 && e.changedTouches.length === 1) {
            // Double tap - reset zoom
            resetImageZoom();
            e.preventDefault();
        }
        lastTap = currentTime;
    });

    // Mouse events for panning when zoomed
    container.addEventListener('mousedown', handleMouseDown);
    container.addEventListener('mousemove', handleMouseMove);
    container.addEventListener('mouseup', handleMouseUp);
    container.addEventListener('mouseleave', handleMouseUp);

    // Double-click to reset zoom
    container.addEventListener('dblclick', (e) => {
        resetImageZoom();
        e.preventDefault();
    });
}

// In Hard Mode a drag melts the frost, so it must not also pan the image underneath
function isFrostActive() {
    return !!frostState.canvas && !frostState.canvas.classList.contains('hidden');
}

function handleTouchStart(e) {
    const image = document.getElementById('equipment-image');
    if (!image) return;

    if (e.touches.length === 2) {
        // Pinch gesture start
        e.preventDefault();
        imageZoomState.isPinching = true;
        imageZoomState.isPanning = false;
        imageZoomState.startDistance = getTouchDistance(e.touches);
        imageZoomState.startScale = imageZoomState.scale;

        // Calculate center point of the pinch
        const center = getTouchCenter(e.touches);
        imageZoomState.startCenterX = center.x;
        imageZoomState.startCenterY = center.y;
        imageZoomState.startTranslateX = imageZoomState.translateX;
        imageZoomState.startTranslateY = imageZoomState.translateY;
    } else if (e.touches.length === 1 && imageZoomState.scale > 1 && !isFrostActive()) {
        // Single touch pan (only when zoomed in)
        imageZoomState.isPanning = true;
        imageZoomState.isPinching = false;
        imageZoomState.lastTouchX = e.touches[0].clientX;
        imageZoomState.lastTouchY = e.touches[0].clientY;
        imageZoomState.startTranslateX = imageZoomState.translateX;
        imageZoomState.startTranslateY = imageZoomState.translateY;
    }
}

function handleTouchMove(e) {
    const image = document.getElementById('equipment-image');
    const container = document.getElementById('image-zoom-container');
    if (!image || !container) return;

    if (imageZoomState.isPinching && e.touches.length === 2) {
        e.preventDefault();

        // Calculate new scale
        const currentDistance = getTouchDistance(e.touches);
        const scaleChange = currentDistance / imageZoomState.startDistance;
        let newScale = imageZoomState.startScale * scaleChange;

        // Clamp scale between 1 and 5
        newScale = Math.max(1, Math.min(5, newScale));

        // Calculate new center
        const center = getTouchCenter(e.touches);

        // Only apply translation if scale > 1
        if (newScale > 1) {
            // Calculate how much the scale changed
            const scaleRatio = newScale / imageZoomState.startScale;

            // Adjust translation to zoom toward pinch center
            const containerRect = container.getBoundingClientRect();
            const containerCenterX = containerRect.width / 2;
            const containerCenterY = containerRect.height / 2;

            const pinchOffsetX = imageZoomState.startCenterX - containerRect.left - containerCenterX;
            const pinchOffsetY = imageZoomState.startCenterY - containerRect.top - containerCenterY;

            imageZoomState.translateX = imageZoomState.startTranslateX - pinchOffsetX * (scaleRatio - 1);
            imageZoomState.translateY = imageZoomState.startTranslateY - pinchOffsetY * (scaleRatio - 1);
        }

        imageZoomState.scale = newScale;

        // Apply bounds
        applyZoomBounds(container, image);
        applyImageTransform(image);

    } else if (imageZoomState.isPanning && e.touches.length === 1 && imageZoomState.scale > 1) {
        e.preventDefault();

        const touch = e.touches[0];
        const deltaX = touch.clientX - imageZoomState.lastTouchX;
        const deltaY = touch.clientY - imageZoomState.lastTouchY;

        imageZoomState.translateX += deltaX;
        imageZoomState.translateY += deltaY;

        imageZoomState.lastTouchX = touch.clientX;
        imageZoomState.lastTouchY = touch.clientY;

        // Apply bounds
        applyZoomBounds(container, image);
        applyImageTransform(image);
    }
}

function handleTouchEnd(e) {
    if (e.touches.length === 0) {
        imageZoomState.isPinching = false;
        imageZoomState.isPanning = false;
    } else if (e.touches.length === 1) {
        // Transitioned from pinch to single finger - setup for pan
        imageZoomState.isPinching = false;
        if (imageZoomState.scale > 1 && !isFrostActive()) {
            imageZoomState.isPanning = true;
            imageZoomState.lastTouchX = e.touches[0].clientX;
            imageZoomState.lastTouchY = e.touches[0].clientY;
        }
    }

    // If scale is close to 1, snap back to 1
    if (imageZoomState.scale < 1.05) {
        resetImageZoom();
    }
}

function handleMouseDown(e) {
    if (imageZoomState.scale > 1 && !isFrostActive()) {
        e.preventDefault();
        imageZoomState.isMouseDragging = true;
        imageZoomState.lastMouseX = e.clientX;
        imageZoomState.lastMouseY = e.clientY;

        // Update cursor style
        const container = document.getElementById('image-zoom-container');
        if (container) container.style.cursor = 'grabbing';
    }
}

function handleMouseMove(e) {
    if (!imageZoomState.isMouseDragging || imageZoomState.scale <= 1) return;

    e.preventDefault();

    const image = document.getElementById('equipment-image');
    const container = document.getElementById('image-zoom-container');
    if (!image || !container) return;

    const deltaX = e.clientX - imageZoomState.lastMouseX;
    const deltaY = e.clientY - imageZoomState.lastMouseY;

    imageZoomState.translateX += deltaX;
    imageZoomState.translateY += deltaY;

    imageZoomState.lastMouseX = e.clientX;
    imageZoomState.lastMouseY = e.clientY;

    // Apply bounds and transform
    applyZoomBounds(container, image);
    applyImageTransform(image);
}

function handleMouseUp(e) {
    if (imageZoomState.isMouseDragging) {
        imageZoomState.isMouseDragging = false;

        // Reset cursor style
        const container = document.getElementById('image-zoom-container');
        if (container) {
            container.style.cursor = imageZoomState.scale > 1 ? 'grab' : 'default';
        }
    }
}

function getTouchDistance(touches) {
    const dx = touches[0].clientX - touches[1].clientX;
    const dy = touches[0].clientY - touches[1].clientY;
    return Math.sqrt(dx * dx + dy * dy);
}

function getTouchCenter(touches) {
    return {
        x: (touches[0].clientX + touches[1].clientX) / 2,
        y: (touches[0].clientY + touches[1].clientY) / 2
    };
}

function applyZoomBounds(container, image) {
    if (imageZoomState.scale <= 1) {
        imageZoomState.translateX = 0;
        imageZoomState.translateY = 0;
        return;
    }

    const containerRect = container.getBoundingClientRect();
    const imageWidth = image.offsetWidth * imageZoomState.scale;
    const imageHeight = image.offsetHeight * imageZoomState.scale;

    // Calculate max translation values to keep image within container
    const maxTranslateX = Math.max(0, (imageWidth - containerRect.width) / 2);
    const maxTranslateY = Math.max(0, (imageHeight - containerRect.height) / 2);

    // Clamp translation
    imageZoomState.translateX = Math.max(-maxTranslateX, Math.min(maxTranslateX, imageZoomState.translateX));
    imageZoomState.translateY = Math.max(-maxTranslateY, Math.min(maxTranslateY, imageZoomState.translateY));
}

function applyImageTransform(image) {
    image.style.transform = `scale(${imageZoomState.scale}) translate(${imageZoomState.translateX / imageZoomState.scale}px, ${imageZoomState.translateY / imageZoomState.scale}px)`;
}

function resetImageZoom() {
    const image = document.getElementById('equipment-image');
    const container = document.getElementById('image-zoom-container');
    imageZoomState.scale = 1;
    imageZoomState.translateX = 0;
    imageZoomState.translateY = 0;
    imageZoomState.isPinching = false;
    imageZoomState.isPanning = false;
    imageZoomState.isMouseDragging = false;
    if (image) {
        image.style.transform = 'scale(1) translate(0px, 0px)';
    }
    if (container) {
        container.style.cursor = 'default';
    }
}

function zoomImageByButton(multiplier) {
    const image = document.getElementById('equipment-image');
    const container = document.getElementById('image-zoom-container');
    if (!image || !container) return;

    // Calculate new scale
    let newScale = imageZoomState.scale * multiplier;

    // Clamp scale between 1 and 5
    newScale = Math.max(1, Math.min(5, newScale));

    // If zooming out to 1x, reset translation
    if (newScale <= 1) {
        resetImageZoom();
        return;
    }

    imageZoomState.scale = newScale;

    // Apply bounds and transform
    applyZoomBounds(container, image);
    applyImageTransform(image);

    // Update cursor to indicate panning is available
    container.style.cursor = 'grab';
}

// Map Logic & Data
const MAP_TILE_URL = 'https://basemaps.cartocdn.com/rastertiles/dark_all/{z}/{x}/{y}.png?key=cb1_2vn7_1_bb32a5dc91ba1b88535e2f5d';
const MAP_MIN_ZOOM = 2;
const MAP_BOUNDS = [[-90, -180], [90, 180]];

function initMap() {
    if (state.map) return;

    state.map = L.map('map', {
        center: [20, 0],
        zoom: 2,
        minZoom: MAP_MIN_ZOOM,
        maxBounds: MAP_BOUNDS
    });

    // Low-detail copy of the whole world that always stays loaded under the main
    // tiles, so fast camera moves never show empty map
    L.tileLayer(MAP_TILE_URL, { minNativeZoom: 2, maxNativeZoom: 2, maxZoom: 20, keepBuffer: 4, zIndex: 0 }).addTo(state.map);

    state.bgLayer = L.tileLayer(MAP_TILE_URL, {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
        maxZoom: 20
    }).addTo(state.map);

    state.map.on('click', (e) => handleMapInteraction(e, null));

    loadCountryData();
}

async function loadCountryData() {
    if (window.countryBoundaryData) {
        processGeoJSON(window.countryBoundaryData);
    } else {
        try {
            const response = await fetch('assets/countries.geo.json');
            const data = await response.json();
            processGeoJSON(data);
        } catch (e) {
            console.error("Failed to load country data:", e);
            // Fallback: Try to use the pre-loaded global valid if fetch failed 
            // (already checked above, but valid for debugging flow)
            alert("Map data failed to load. Please ensure assets/geo-data.js exists.");
        }
    }
}

function processGeoJSON(data) {
    state.geoJsonLayer = L.geoJSON(data, {
        style: {
            fillColor: '#00ff88',
            weight: 1,
            opacity: 0.2,       // Visible borders
            color: '#00ff88',
            fillOpacity: 0
        },
        onEachFeature: onEachFeature
    }).addTo(state.map);

    state.mapDataLoaded = true;
    console.log(`GeoJSON loaded: ${data.features.length} countries.`);
}

function onEachFeature(feature, layer) {
    layer.on({
        mouseover: highlightFeature,
        mouseout: resetHighlight,
        click: (e) => {
            // Stop event from propagating to the map (otherwise map click overrides with null)
            L.DomEvent.stopPropagation(e);
            handleMapInteraction(e, feature.properties.name);
        }
    });
}

function highlightFeature(e) {
    if (state.guessSubmitted) return; // the reveal does its own highlighting
    const layer = e.target;

    layer.setStyle({
        weight: 2,
        color: '#00ff88',
        opacity: 1,
        fillOpacity: 0.3
    });

    if (!L.Browser.ie && !L.Browser.opera && !L.Browser.edge) {
        layer.bringToFront();
    }

    state.hoveredCountry = layer.feature.properties.name;
    // Show tool tip or status?
    // console.log("Hover: " + state.hoveredCountry);
}

function resetHighlight(e) {
    state.geoJsonLayer.resetStyle(e.target);
    state.hoveredCountry = null;
}

function handleMapInteraction(e, countryName) {
    if (screens.game.classList.contains('hidden')) return;
    if (state.guessSubmitted) {
        // The guess is locked in; a tap just skips the rest of the reveal
        if (state.reveal) state.reveal.finish();
        return;
    }

    const { lat, lng } = e.latlng;
    state.userGuess = { lat, lng };

    // Starting up sound is slow the first time: do it now, not mid-animation
    if (soundEnabled) {
        try { initAudioContext(); } catch (e) { console.warn('Sound unavailable:', e); }
    }

    // Prioritize specific polygon click
    state.selectedCountry = countryName;

    if (state.marker) {
        state.marker.setLatLng([lat, lng]);
    } else {
        state.marker = L.marker([lat, lng], { icon: mapPin('guess') }).addTo(state.map);
    }

    console.log(`Selection: ${lat.toFixed(2)}, ${lng.toFixed(2)} | Country: ${state.selectedCountry || "None"}`);
}

// Game Logic
// European countries for filtering
const EUROPEAN_COUNTRIES = [
    'Germany', 'France', 'United Kingdom', 'Italy', 'Spain', 'Sweden', 'Poland',
    'Netherlands', 'Belgium', 'Czech Republic', 'Austria', 'Switzerland', 'Norway',
    'Finland', 'Denmark', 'Hungary', 'Portugal', 'Greece', 'Romania', 'Bulgaria',
    'Ukraine', 'Serbia', 'Croatia', 'Slovakia', 'Ireland', 'Lithuania', 'Latvia',
    'Estonia', 'Slovenia', 'Luxembourg', 'Turkey', 'Israel'
];

// Game options modal state
// Equipment-type categories shared by the practice hub and the game-options filter.
// Each game-mode category key maps to one or more raw equipment `type` values.
const GAME_CATEGORIES = [
    { key: 'Main Battle Tank', label: 'Tanks' },
    { key: 'APC/IFV', label: 'APC/IFV' },
    { key: 'Light Vehicles', label: 'Light Vehicles' },
    { key: 'Fighter Aircraft', label: 'Aircraft' },
    { key: 'Naval Vessel', label: 'Naval' },
    { key: 'Air Defense System', label: 'Air Defense' },
    { key: 'Artillery', label: 'Artillery' },
    { key: 'Drones & Missiles', label: 'Drones & Missiles' },
    { key: 'Small Arms', label: 'Small Arms' },
    { key: 'Support Vehicles', label: 'Support' }
];

// Single source of truth for "does this equipment belong to this category?".
// Used by both the practice-hub category buttons and the game-options chips.
function equipmentMatchesCategory(eq, category) {
    if (!eq || !eq.type) return false;
    switch (category) {
        case 'Main Battle Tank':
            return eq.type === 'Main Battle Tank' || eq.type === 'Light Tank';
        case 'APC/IFV':
            return eq.type === 'APC' || eq.type === 'IFV' || eq.type === 'Reconnaissance Vehicle';
        case 'Light Vehicles':
            return eq.type === 'Light Utility Vehicle' ||
                eq.type === 'MRAP Vehicle' ||
                eq.type === 'Patrol Vehicle';
        case 'Artillery':
            return eq.type === 'Artillery' || eq.type === 'Mortar';
        case 'Drones & Missiles':
            return eq.type === 'Combat Drone' ||
                eq.type === 'Reconnaissance Drone' ||
                eq.type === 'Cruise Missile' ||
                eq.type === 'Anti-Ship Missile' ||
                eq.type === 'Air-to-Ground Missile' ||
                eq.type === 'Intercontinental Ballistic Missile' ||
                eq.type === 'Tactical Ballistic Missile' ||
                eq.type === 'Medium-Range Ballistic Missile' ||
                eq.type === 'Loitering Munition';
        case 'Support Vehicles':
            return eq.type === 'Electronic Warfare System' ||
                eq.type === 'Command and Communication Vehicle' ||
                eq.type === 'Armoured Vehicle Launched Bridge' ||
                eq.type === 'Wheeled Vehicle-Launched Bridge' ||
                eq.type === 'Mine-Clearing Vehicle' ||
                eq.type === 'Minelayer' ||
                eq.type === 'Armoured Recovery Vehicle' ||
                eq.type === 'Counter-Battery Radar' ||
                eq.type === 'Multi-Purpose Tracked Vehicle' ||
                eq.type === 'Combat Engineer Vehicle' ||
                eq.type === 'Tank Support Vehicle' ||
                eq.type === 'NBC Reconnaissance Vehicle' ||
                eq.type === 'Tank Destroyer';
        case 'Fighter Aircraft':
            return eq.type.includes('Aircraft') ||
                eq.type.includes('Helicopter') ||
                eq.type === 'Transport Tiltrotor' ||
                eq.type === 'Gunship' ||
                eq.type === 'Strategic Bomber';
        case 'Small Arms':
            return eq.type === 'Assault Rifle' ||
                eq.type === 'Sniper Rifle' ||
                eq.type === 'Pistol' ||
                eq.type === 'Combat Shotgun' ||
                eq.type === 'Submachine Gun' ||
                eq.type === 'Small Arms' ||
                eq.type === 'Machine Gun' ||
                eq.type === 'Sharpshooter Rifle' ||
                eq.type === 'Anti-Tank Weapon' ||
                eq.type === 'Anti-Tank Missile' ||
                eq.type === 'Grenade Launcher';
        default:
            // Naval Vessel, Air Defense System, Artillery — exact-match categories
            return eq.type === category;
    }
}

let gameFilters = {
    origin: 'all',
    categories: GAME_CATEGORIES.map(c => c.key)
};

function showGameOptionsModal(opts = {}) {
    const modal = document.getElementById('game-options-modal');
    // Duel mode: same options, titled for the squadmate being challenged
    if (!opts.duelName) duelState.pendingStart = null;
    const title = document.getElementById('game-options-title');
    const info = document.querySelector('#game-options-modal .game-options-info');
    const begin = document.getElementById('game-begin-btn');
    if (title) title.innerHTML = opts.duelName ? 'DUEL <span class="highlight">OPTIONS</span>' : 'GAME <span class="highlight">OPTIONS</span>';
    if (info) info.textContent = opts.duelName
        ? `vs ${opts.duelName}. They'll get the same targets and mode.`
        : 'Customize your game filters';
    if (begin) begin.textContent = opts.duelName ? 'BEGIN DUEL' : 'BEGIN';
    const unranked = document.getElementById('duel-unranked');
    const { rankedProblem, unrankedProblem } = (opts.duelName && duelState.pendingStart) || {};
    unranked.checked = !!rankedProblem;
    unranked.disabled = !!(rankedProblem || unrankedProblem);
    // Reset filters to default (all countries, all equipment-type categories on)
    document.getElementById('game-origin-filter').value = 'all';
    gameFilters.origin = 'all';
    gameFilters.categories = GAME_CATEGORIES.map(c => c.key);
    renderGameTypeChips();
    updateGameTypeState();
    updateDuelRanked();

    // Reset the equipment accordion to collapsed
    const body = document.getElementById('game-type-body');
    if (body) body.classList.add('collapsed');
    const toggle = document.getElementById('game-type-toggle');
    if (toggle) {
        toggle.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
    }

    modal.classList.remove('hidden');
}

// Whether the options sheet is set up for a ranked duel
function isRankedChosen() {
    return !!duelState.pendingStart && rankedAvailable() && !document.getElementById('duel-unranked').checked;
}

// Ranked always uses all equipment, so the filters only show for unranked
function updateDuelRanked() {
    const pending = duelState.pendingStart;
    const ranked = isRankedChosen();
    document.getElementById('duel-ranked').classList.toggle('hidden', !pending || !rankedAvailable());
    document.querySelector('#game-options-modal .game-options-filters').classList.toggle('hidden', ranked);
    if (!pending) return;
    document.getElementById('duel-ranked-note').textContent = pending.rankedProblem || pending.unrankedProblem
        || (ranked ? 'Counts towards your rating. All equipment, and 15 minutes to finish.' : "Won't change your rating. Choose any equipment.");
    const begin = document.getElementById('game-begin-btn');
    begin.textContent = ranked ? 'BEGIN RANKED DUEL' : 'BEGIN DUEL';
    if (ranked) begin.disabled = false;
    else updateGameTypeState();
}

// Render the equipment-type chips (all enabled by default)
function renderGameTypeChips() {
    const container = document.getElementById('game-type-chips');
    if (!container) return;
    container.innerHTML = GAME_CATEGORIES.map(c =>
        `<button type="button" class="type-chip active" data-category="${c.key}">${c.label}</button>`
    ).join('');
}

// Read which category chips are currently enabled
function getSelectedGameCategories() {
    return [...document.querySelectorAll('#game-type-chips .type-chip.active')]
        .map(chip => chip.dataset.category);
}

// Recompute selection -> live match count -> summary line -> BEGIN enabled/disabled
function updateGameTypeState() {
    const selected = getSelectedGameCategories();
    gameFilters.categories = selected;

    const origin = document.getElementById('game-origin-filter').value;
    const count = getFilteredEquipment({ origin, categories: selected }).length;
    const total = GAME_CATEGORIES.length;

    // Collapsed-header summary, e.g. "All (256 matches)" / "207 matches" / "None"
    const summaryEl = document.getElementById('game-type-summary');
    if (summaryEl) {
        if (selected.length === 0) {
            summaryEl.textContent = 'None';
        } else {
            const matchText = `${count} match${count === 1 ? '' : 'es'}`;
            summaryEl.textContent = selected.length === total ? `All (${matchText})` : matchText;
        }
    }

    const beginBtn = document.getElementById('game-begin-btn');
    if (beginBtn) beginBtn.disabled = count === 0;
}

function hideGameOptionsModal() {
    document.getElementById('game-options-modal').classList.add('hidden');
}

function setupGameOptionsModal() {
    // Begin button - start game with filters
    document.getElementById('duel-unranked').addEventListener('change', updateDuelRanked);
    document.getElementById('game-begin-btn').addEventListener('click', () => {
        if (isRankedChosen()) return beginRankedDuel();
        gameFilters.origin = document.getElementById('game-origin-filter').value;
        gameFilters.categories = getSelectedGameCategories();

        // Guard against an empty pool (BEGIN should be disabled, but double-check)
        if (gameFilters.categories.length === 0) return;

        // Check Hard Mode toggle
        const hardModeToggle = document.getElementById('hard-mode-toggle');
        state.isHardMode = hardModeToggle ? hardModeToggle.checked : false;

        hideGameOptionsModal();
        const duel = duelState.pendingStart;
        duelState.pendingStart = null;
        startGame(false, gameFilters);
        // Set after startGame(), which clears any duel left over from an earlier game
        if (duel && state.gameData.length) state.duelOutgoing = Object.assign({ label: duelFilterLabel(gameFilters) }, duel);
    });

    // Equipment-type accordion expand/collapse
    const typeToggle = document.getElementById('game-type-toggle');
    if (typeToggle) {
        typeToggle.addEventListener('click', () => {
            const body = document.getElementById('game-type-body');
            const collapsed = body.classList.toggle('collapsed');
            typeToggle.classList.toggle('open', !collapsed);
            typeToggle.setAttribute('aria-expanded', String(!collapsed));
        });
    }

    // Equipment-type chips (event delegation so re-rendering keeps the handler)
    const chipContainer = document.getElementById('game-type-chips');
    if (chipContainer) {
        chipContainer.addEventListener('click', (e) => {
            const chip = e.target.closest('.type-chip');
            if (!chip) return;
            chip.classList.toggle('active');
            updateGameTypeState();
        });
    }

    // All / None quick toggles
    document.getElementById('game-types-all').addEventListener('click', () => {
        document.querySelectorAll('#game-type-chips .type-chip').forEach(c => c.classList.add('active'));
        updateGameTypeState();
    });
    document.getElementById('game-types-none').addEventListener('click', () => {
        document.querySelectorAll('#game-type-chips .type-chip').forEach(c => c.classList.remove('active'));
        updateGameTypeState();
    });

    // Recompute the live match count when the country filter changes
    document.getElementById('game-origin-filter').addEventListener('change', updateGameTypeState);

    // Cancel button - go back
    document.getElementById('game-options-cancel-btn').addEventListener('click', () => {
        hideGameOptionsModal();
        // Backing out of a duel's options returns to the squadmate list
        if (duelState.pendingStart) { duelState.pendingStart = null; openDuelModal('pick'); }
    });

    // Close on background click
    document.getElementById('game-options-modal').addEventListener('click', (e) => {
        if (e.target.id === 'game-options-modal') {
            hideGameOptionsModal();
        }
    });
}

function getFilteredEquipment(filters) {
    let filtered = [...equipmentData];

    // Helper function to check if an origin matches a target list
    // Handles multi-origin entries like "United Kingdom / France"
    function originMatchesAny(origin, targetCountries) {
        if (!origin) return false;
        // Split by " / " to handle multi-origin equipment
        const origins = origin.split(' / ').map(o => o.trim());
        return origins.some(o => targetCountries.includes(o));
    }

    function originIsUSOrEurope(origin) {
        if (!origin) return false;
        const origins = origin.split(' / ').map(o => o.trim());
        return origins.some(o => o === 'United States' || o === 'West Germany' || EUROPEAN_COUNTRIES.includes(o));
    }

    function originIsRussiaChinaIran(origin) {
        if (!origin) return false;
        const origins = origin.split(' / ').map(o => o.trim());
        return origins.some(o => o === 'Russia' || o === 'Soviet Union' || o === 'China' || o === 'Iran');
    }

    // Filter by origin
    if (filters.origin !== 'all') {
        if (filters.origin === 'america-europe') {
            // America & Europe
            filtered = filtered.filter(eq => eq && originIsUSOrEurope(eq.origin));
        } else if (filters.origin === 'russia-china-iran') {
            // Russia, China & Iran
            filtered = filtered.filter(eq => eq && originIsRussiaChinaIran(eq.origin));
        } else if (filters.origin === 'rest-of-world') {
            // Rest of World (not America, Europe, Russia, China, or Iran)
            filtered = filtered.filter(eq =>
                eq && !originIsUSOrEurope(eq.origin) && !originIsRussiaChinaIran(eq.origin)
            );
        }
    }

    // Filter by selected equipment-type categories.
    // An item is kept if it matches ANY selected category. Because the 10
    // categories fully partition every equipment type, "all selected" == everything.
    // (If categories is omitted entirely, skip this filter for backward compatibility.)
    if (Array.isArray(filters.categories)) {
        const cats = filters.categories;
        filtered = filtered.filter(eq => cats.some(cat => equipmentMatchesCategory(eq, cat)));
    }

    return filtered;
}

// ── Last Stand ───────────────────────────────────────────────
// Endless Standard rounds of completely random equipment. Each wrong country
// costs a life; the run ends when all LAST_STAND_LIVES are gone.
const LAST_STAND_LIVES = 3;

function startLastStand() {
    startGame(false, null, null, null, { lastStand: true });
}

// Keep at least one target queued past the current round, so the preload and
// the next round always have something. Each pass is a fresh shuffle of
// everything, without repeating the item just played.
function topUpLastStandTargets() {
    while (state.gameData.length < state.round + 1) {
        const last = state.gameData[state.gameData.length - 1];
        const next = shuffleArray(equipmentData.slice());
        if (next[0] === last && next.length > 1) next.push(next.shift());
        state.gameData.push(...next);
    }
}

function livesHTML(lives) {
    return Array.from({ length: LAST_STAND_LIVES }, (_, i) =>
        `<span class="life${i < lives ? '' : ' lost'}" aria-hidden="true">♥</span>`).join('');
}

function updateLivesDisplay() {
    const el = document.getElementById('lives-display');
    if (!el) return;
    el.classList.toggle('hidden', !state.isLastStand);
    if (!state.isLastStand) return;
    el.innerHTML = livesHTML(state.lives);
    el.setAttribute('aria-label', `${state.lives} ${state.lives === 1 ? 'life' : 'lives'} left`);
}

// ── Battle Guesser ───────────────────────────────────────────
// One battle a day, the same for everyone, from battles fought since April 1982
// (battles.js). The player pins where it happened; a pin inside the battle area
// scores in full, otherwise the score falls with the distance to the area's
// nearest edge. Only the first photo shows at the start: the second photo is the
// first clue, then the written clues. Each clue lowers the most the round can score.
// Once today's battle is played, the mode replays past battles for practice, with no XP.
const BATTLE_CLUE_SHARES = [1, 0.85, 0.7, 0.55, 0.4]; // most a round can score after 0–4 clues
const BATTLE_DAILY_KEY = 'dgBattleDaily';
const BATTLE_EPOCH = Date.UTC(2026, 0, 1); // day 0 of the battle cycle
const BATTLE_SIDE_COLOURS = { a: '#4da3ff', b: '#ff8c42' };
// Distance points (GeoGuessr-style decay) go up to 4,500; landing inside the battle area adds the rest
const BATTLE_DISTANCE_MAX = 4500;
const BATTLE_DIRECT_HIT_BONUS = 500;

// battles.js is fetched the first time the mode starts, so the main game stays light
let battleDataLoading = null;
function loadBattleData() {
    if (Array.isArray(window.battleData)) return Promise.resolve();
    if (!battleDataLoading) {
        battleDataLoading = new Promise((resolve, reject) => {
            const script = document.createElement('script');
            script.src = 'battles.js';
            script.onload = resolve;
            script.onerror = () => { battleDataLoading = null; script.remove(); reject(new Error('battles.js failed to load')); };
            document.body.appendChild(script);
        });
    }
    return battleDataLoading;
}

// Battles are added in batches, and each batch joins the rotation on a set game day,
// so a release never changes the battle partway through a day. To add more: give them
// the next ids and a new line here, starting at least a day after the release.
const BATTLE_BATCHES = [
    { upToId: 10, from: BATTLE_EPOCH },
    { upToId: 20, from: Date.UTC(2027, 0, 2) }
];

function shuffleBattles(battles) {
    const list = battles.slice().sort((a, b) => a.id - b.id);
    for (let i = list.length - 1; i > 0; i--) {
        const j = Math.floor(seededRandom(1982 + i) * (i + 1));
        [list[i], list[j]] = [list[j], list[i]];
    }
    return list;
}

// The same battle for every player on a given game day (a UTC date in ms). A new batch
// plays first, then the older battles carry on from where they were, so no battle comes
// round again until all have been used.
function battleForDay(dayMs) {
    let order = [];
    let start = BATTLE_EPOCH;
    let lastId = 0;
    const daysSince = (to, from) => Math.round((to - from) / 86400000);
    const at = days => ((days % order.length) + order.length) % order.length;
    for (const batch of BATTLE_BATCHES) {
        if (order.length && dayMs < batch.from) break;
        const fresh = shuffleBattles(window.battleData.filter(b => b.id > lastId && b.id <= batch.upToId));
        lastId = batch.upToId;
        if (!fresh.length) continue;
        if (order.length) {
            const next = at(daysSince(batch.from, start));
            order = order.slice(next).concat(order.slice(0, next));
        }
        order = fresh.concat(order);
        start = batch.from;
    }
    return order[at(daysSince(dayMs, start))];
}

function getTodaysBattle() {
    return battleForDay(dateFromSeed(getTodaysSeed()).getTime());
}

// { history: { YYYYMMDD: { id, score } } }; score is null until the round is finished
function getBattleDaily() {
    try {
        const d = JSON.parse(localStorage.getItem(BATTLE_DAILY_KEY));
        if (d && d.history) return d;
    } catch (e) { /* fall through */ }
    return { history: {} };
}

function saveBattleDaily(d) {
    try { localStorage.setItem(BATTLE_DAILY_KEY, JSON.stringify(d)); } catch (e) { console.warn(e); }
}

function battlePlayedToday() {
    return !!getBattleDaily().history[getTodaysSeed()];
}

// Accuracy bands for the Battle Report, judged on distance alone (clues cost points, not the band)
const BATTLE_BANDS = [
    { id: 'hit',    icon: '🎯', label: 'DIRECT HIT',     name: 'Direct hit',    colour: '#ffd700', xp: 80 },
    { id: 'zone',   icon: '🟢', label: 'IN THE WAR ZONE', name: 'In the war zone', colour: '#00ff88', xp: 60 },
    { id: 'close',  icon: '🟡', label: 'CLOSE',          name: 'Close',         colour: '#ffe066', xp: 40, km: 500 },
    { id: 'region', icon: '🟠', label: 'IN THE REGION',  name: 'In the region', colour: '#ffaa00', xp: 20, km: 1500 },
    { id: 'off',    icon: '🔴', label: 'OFF TARGET',     name: 'Off target',    colour: '#ff5c5c', xp: 10 }
];
const BATTLE_XP = { completed: 20, unaided: 25, lightIntel: 10, streakPerDay: 5, streakCap: 50 };

function battleBand(result) {
    if (!result) return BATTLE_BANDS[BATTLE_BANDS.length - 1];
    if (result.directHit) return BATTLE_BANDS[0];
    if (result.locationCorrect) return BATTLE_BANDS[1];
    return BATTLE_BANDS.find(b => b.km && result.distanceKm <= b.km) || BATTLE_BANDS[BATTLE_BANDS.length - 1];
}

// Days in a row with a finished daily battle, ending today (or yesterday, before today's is played)
function battleStreak() {
    const history = getBattleDaily().history;
    let key = getTodaysSeed();
    if (!(history[key] && history[key].score != null)) key = prevDayKey(key);
    let streak = 0;
    while (history[key] && history[key].score != null) { streak++; key = prevDayKey(key); }
    return streak;
}

// Squares for the intel row: filled for each clue used
function battleIntelSquares(used, total) {
    return '🟦'.repeat(used) + '⬜'.repeat(Math.max(0, total - used));
}


// ── Battle Guesser leaderboard ───────────────────────────────
// Its own Firestore collection (battleScores, one doc per player per game day,
// id dateKey_uid) and its own window, so the Daily Challenge board is untouched.
// Rows show results only (band, intel, points), never the battle or a pin.
// Everything is sorted on the device, so no Firestore indexes are needed.
const BATTLE_LB_FETCH = 500;
const battleLbState = { tab: 'today', request: 0, timer: null };

function battleLbUid() {
    return (typeof auth !== 'undefined' && auth.currentUser) ? auth.currentUser.uid : null;
}

// Higher score first; then fewer clues; then closer
function compareBattleEntries(a, b) {
    return (b.score - a.score) || ((a.clues || 0) - (b.clues || 0)) || ((a.km || 0) - (b.km || 0));
}

// Post today's result once. Returns true when it is on the board.
async function submitBattleScore() {
    if (typeof db === 'undefined') return false;
    const daily = getBattleDaily();
    const seed = getTodaysSeed();
    const h = daily.history[seed];
    if (!h || h.score == null || h.posted) return !!(h && h.posted);
    const callsign = sanitiseCallsign(localStorage.getItem('dg_callsign'));
    if (!callsign) return false;
    try {
        if (typeof auth !== 'undefined' && !auth.currentUser) {
            try { await auth.signInAnonymously(); } catch (e) { console.warn('[Battle board] Anonymous sign-in failed:', e); }
        }
        const uid = battleLbUid();
        if (!uid) return false;
        await db.collection('battleScores').doc(`${seed}_${uid}`).set({
            playerName: callsign,
            uid,
            dateKey: String(seed),
            score: Math.round(h.score),
            clues: h.clues || 0,
            band: h.band || 'off',
            km: Math.round(h.km || 0),
            xp: getCareerXp(getProfile()),
            timestamp: firebase.firestore.FieldValue.serverTimestamp()
        });
        h.posted = true;
        saveBattleDaily(daily);
        return true;
    } catch (err) {
        // Already posted (a create can't be repeated), e.g. from another device
        if (err.code === 'permission-denied') {
            try {
                const own = await db.collection('battleScores').doc(`${seed}_${battleLbUid()}`).get();
                if (own.exists) { h.posted = true; saveBattleDaily(daily); return true; }
            } catch (e) { /* fall through */ }
        }
        console.warn('[Battle board] Submit failed:', err);
        return false;
    }
}

async function fetchBattleDay(dateKey) {
    const snap = await db.collection('battleScores').where('dateKey', '==', String(dateKey)).limit(BATTLE_LB_FETCH).get();
    return snap.docs.map(d => d.data()).filter(d => typeof d.score === 'number');
}

// The last seven battles, today included
function battleWeekKeys() {
    const keys = [getTodaysSeed()];
    while (keys.length < 7) keys.push(prevDayKey(keys[keys.length - 1]));
    return keys.map(String);
}

async function fetchBattleWeek() {
    const snap = await db.collection('battleScores').where('dateKey', 'in', battleWeekKeys()).limit(BATTLE_LB_FETCH * 2).get();
    const byPlayer = new Map();
    snap.docs.forEach(doc => {
        const d = doc.data();
        if (typeof d.score !== 'number' || !d.uid) return;
        const e = byPlayer.get(d.uid) || { uid: d.uid, playerName: d.playerName, score: 0, days: 0, xp: 0 };
        e.score += d.score;
        e.days++;
        e.xp = Math.max(e.xp, d.xp || 0);
        if (d.dateKey >= (e.lastKey || '')) { e.playerName = d.playerName; e.lastKey = d.dateKey; }
        byPlayer.set(d.uid, e);
    });
    return [...byPlayer.values()].sort((a, b) => (b.score - a.score) || (b.days - a.days));
}

async function fetchBattleSquad() {
    const uid = squadUid();
    if (!uid) return { signedOut: true };
    await loadSquad(true);
    if (squadState.error) return null;
    const key = getTodaysSeed();
    const people = squadmates().map(l => ({ uid: squadOther(l), name: squadName(l) }));
    people.push({ uid, name: sanitiseCallsign(localStorage.getItem('dg_callsign')) || 'YOU', isUser: true });
    return Promise.all(people.map(async p => {
        let d = null;
        try {
            const snap = await db.collection('battleScores').doc(`${key}_${p.uid}`).get();
            if (snap.exists) d = snap.data();
        } catch (e) { /* shown as not played */ }
        return Object.assign({}, d || {}, p, { played: !!d, xp: d ? d.xp : (squadState.profiles[p.uid] || {}).xp });
    }));
}

// Where today's result placed: { rank, total, beat } (beat = % of the others you outscored)
function battlePlacing(entries, uid) {
    const sorted = entries.slice().sort(compareBattleEntries);
    const i = sorted.findIndex(e => e.uid === uid);
    if (i < 0) return null;
    const total = sorted.length;
    const below = sorted.filter(e => compareBattleEntries(sorted[i], e) < 0).length;
    return { rank: i + 1, total, beat: total > 1 ? Math.round((below / (total - 1)) * 100) : 100 };
}

function battleBandById(id) {
    return BATTLE_BANDS.find(b => b.id === id) || BATTLE_BANDS[BATTLE_BANDS.length - 1];
}

function battleLbRow(e, rank, isUser, detail) {
    const rankLabel = rank === 1 ? '🥇' : rank === 2 ? '🥈' : rank === 3 ? '🥉' : rank;
    return `<div class="lb-entry${isUser ? ' lb-user-entry' : ''}" role="button" tabindex="0" data-profile="1" data-uid="${escapeHtml(e.uid || '')}" data-device="" data-name="${escapeHtml(e.playerName || e.name || '')}">
        <span class="lb-rank ${rank <= 3 ? 'rank-' + rank : ''}">${rankLabel}</span>
        <span class="lb-callsign">${rankAbbrHTML(isUser ? Math.max(getCareerXp(getProfile()), e.xp || 0) : e.xp)}${escapeHtml(e.playerName || e.name || '')}${isUser ? '<span class="you-tag">YOU</span>' : ''}</span>
        <span class="blb-detail">${detail}</span>
        <span class="lb-score">${Number(e.score).toLocaleString()}</span>
    </div>`;
}

function battleDayDetail(e) {
    const band = battleBandById(e.band);
    return `<span title="${escapeHtml(band.name)}">${band.icon}</span><span class="blb-intel" title="${e.clues || 0} clues used">${battleIntelSquares(e.clues || 0, 4)}</span>`;
}

function renderBattleBoard(tab, data) {
    const list = document.getElementById('blb-list');
    if (!list) return;
    const uid = battleLbUid();
    if (data === null) {
        list.innerHTML = '<div class="lb-error">⚠️ Couldn\'t load scores right now.<br>Check your connection and try again.</div>';
        return;
    }
    if (tab === 'squad') {
        if (data.signedOut) {
            list.innerHTML = `<div class="lb-empty"><span class="lb-empty-icon">🪖</span>Sign in and add squadmates to compare today's battle.<br><button type="button" class="sr-link" data-blb="signin">Sign in ›</button></div>`;
            return;
        }
        if (data.length === 1) {
            list.innerHTML = `<div class="lb-empty"><span class="lb-empty-icon">🪖</span>No squadmates yet.<br><button type="button" class="sr-link" data-blb="squad">Build your squad ›</button></div>`;
            return;
        }
        const played = data.filter(e => e.played).sort(compareBattleEntries);
        const waiting = data.filter(e => !e.played);
        let html = played.map((e, i) => battleLbRow(e, i + 1, e.isUser, battleDayDetail(e))).join('');
        if (waiting.length) html += '<div class="lb-separator">NOT PLAYED YET</div>' + waiting.map(e => `
            <div class="lb-entry lb-waiting${e.isUser ? ' lb-user-entry' : ''}" role="button" tabindex="0" data-profile="1" data-uid="${escapeHtml(e.uid)}" data-device="" data-name="${escapeHtml(e.name)}">
                <span class="lb-rank">–</span>
                <span class="lb-callsign">${rankAbbrHTML(e.xp)}${escapeHtml(e.name)}${e.isUser ? '<span class="you-tag">YOU</span>' : ''}</span>
                <span class="blb-detail"></span>
                <span class="lb-score">–</span>
            </div>`).join('');
        list.innerHTML = html;
        return;
    }
    if (!data.length) {
        list.innerHTML = '<div class="lb-empty"><span class="lb-empty-icon">🗺️</span>No scores yet.<br>Be the first on today\'s battle board!</div>';
        return;
    }
    const sorted = tab === 'week' ? data : data.slice().sort(compareBattleEntries);
    const detail = e => tab === 'week' ? `<span class="blb-days">${e.days} battle${e.days === 1 ? '' : 's'}</span>` : battleDayDetail(e);
    let html = sorted.slice(0, 10).map((e, i) => battleLbRow(e, i + 1, uid && e.uid === uid, detail(e))).join('');
    const mine = uid ? sorted.findIndex(e => e.uid === uid) : -1;
    if (mine >= 10) html += '<div class="lb-separator">· · ·</div>' + battleLbRow(sorted[mine], mine + 1, true, detail(sorted[mine])).replace(`>${mine + 1}<`, `>${ordinalSuffix(mine + 1)}<`);
    list.innerHTML = html;
}

async function loadBattleBoard(tab) {
    battleLbState.tab = tab;
    document.querySelectorAll('.blb-tab').forEach(t => t.classList.toggle('active', t.dataset.blbTab === tab));
    const list = document.getElementById('blb-list');
    const request = ++battleLbState.request;
    list.innerHTML = '<div class="lb-loading">' + '<div class="lb-skeleton"></div>'.repeat(5) + '</div>';
    if (typeof db === 'undefined') { renderBattleBoard(tab, null); return; }
    let data = null;
    try {
        await submitBattleScore(); // catch up on a post that failed earlier (offline, say)
        data = tab === 'week' ? await fetchBattleWeek()
            : tab === 'squad' ? await fetchBattleSquad()
            : await fetchBattleDay(getTodaysSeed());
    } catch (err) {
        console.warn('[Battle board] Fetch failed:', err);
    }
    if (request === battleLbState.request) renderBattleBoard(tab, data);
}

function updateBattleLbCountdown() {
    const el = document.getElementById('blb-countdown-timer');
    const modal = document.getElementById('battle-leaderboard-modal');
    if (!el || !modal || modal.classList.contains('hidden')) {
        clearInterval(battleLbState.timer);
        battleLbState.timer = null;
        return;
    }
    el.textContent = formatCountdown(getNextPeriodReset('daily').getTime() - Date.now());
}

function openBattleLeaderboard(tab = 'today') {
    const modal = document.getElementById('battle-leaderboard-modal');
    if (!modal) return;
    modal.classList.remove('hidden');
    loadBattleBoard(tab);
    if (!battleLbState.timer) battleLbState.timer = setInterval(updateBattleLbCountdown, 1000);
    updateBattleLbCountdown();
}

function closeBattleLeaderboard() {
    document.getElementById('battle-leaderboard-modal')?.classList.add('hidden');
}

function setupBattleLeaderboard() {
    const modal = document.getElementById('battle-leaderboard-modal');
    if (!modal) return;
    document.getElementById('blb-close-btn')?.addEventListener('click', closeBattleLeaderboard);
    modal.addEventListener('click', e => { if (e.target === modal) closeBattleLeaderboard(); });
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && !modal.classList.contains('hidden')
            && document.getElementById('player-profile-modal')?.classList.contains('hidden') !== false) closeBattleLeaderboard();
    });
    document.querySelectorAll('.blb-tab').forEach(t => t.addEventListener('click', () => loadBattleBoard(t.dataset.blbTab)));
    const list = document.getElementById('blb-list');
    const openRow = target => {
        const row = target.closest('[data-profile]');
        if (!row) return false;
        openPlayerProfile({ uid: row.dataset.uid, deviceId: '', name: row.dataset.name });
        return true;
    };
    list.addEventListener('click', e => {
        const link = e.target.closest('[data-blb]');
        if (link) {
            closeBattleLeaderboard();
            document.getElementById('daily-options-modal')?.classList.add('hidden');
            if (link.dataset.blb === 'signin') openSignInModal();
            else openServiceRecord('squad', 'start');
            return;
        }
        openRow(e.target);
    });
    list.addEventListener('keydown', e => {
        if ((e.key === 'Enter' || e.key === ' ') && openRow(e.target)) e.preventDefault();
    });
}

// Battle Report: post the result, then show where it placed (or ask for a callsign first)
async function renderBattleStanding() {
    const el = document.getElementById('br-standing');
    if (!el) return;
    const callsign = sanitiseCallsign(localStorage.getItem('dg_callsign'));
    if (!callsign) {
        el.innerHTML = `<div class="br-callsign">
            <span>Pick a callsign to join today's battle board</span>
            <span class="br-callsign-row">
                <input id="br-callsign-input" class="callsign-input" maxlength="16" placeholder="CALLSIGN" autocomplete="off" spellcheck="false">
                <button type="button" class="btn primary" id="br-callsign-btn">POST</button>
            </span></div>`;
        const input = document.getElementById('br-callsign-input');
        input.addEventListener('input', () => {
            const cleaned = input.value.replace(/[^A-Za-z0-9\-_]/g, '').toUpperCase();
            if (input.value !== cleaned) input.value = cleaned;
        });
        const go = () => {
            const c = sanitiseCallsign(input.value);
            if (!c) { input.focus(); return; }
            localStorage.setItem('dg_callsign', c);
            renderBattleStanding();
        };
        document.getElementById('br-callsign-btn').addEventListener('click', go);
        input.addEventListener('keydown', e => { if (e.key === 'Enter') go(); });
        return;
    }
    el.innerHTML = '<span class="br-standing-text">Posting to the battle board…</span>';
    const posted = await submitBattleScore();
    if (!posted) {
        el.innerHTML = '<span class="br-standing-text">Couldn\'t reach the battle board. It will post when you next open it.</span>';
        return;
    }
    try {
        const placing = battlePlacing(await fetchBattleDay(getTodaysSeed()), battleLbUid());
        el.innerHTML = placing
            ? `<span class="br-standing-text"><strong>${ordinalSuffix(placing.rank)}</strong> of ${placing.total.toLocaleString()} today${placing.total > 1 ? ` · better than ${placing.beat}% of players` : ' · first on the board'}</span>`
            : '<span class="br-standing-text">Posted to the battle board</span>';
    } catch (e) {
        el.innerHTML = '<span class="br-standing-text">Posted to the battle board</span>';
    }
}

function battleShareText() {
    const r = state.roundResults[0] || {};
    const band = battleBand(r);
    const total = battleClueList(state.currentEquipment).length;
    const date = dateFromSeed(state.battleSeed || getTodaysSeed())
        .toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' });
    const where = band.id === 'hit' || band.id === 'zone' ? '' : ` · ${Math.round(r.distanceKm || 0).toLocaleString()} km out`;
    const streak = state.battlePractice ? 0 : battleStreak();
    return [
        state.battlePractice ? `Defence Guesser · Battle Guesser · practice round` : `Defence Guesser · Battle Guesser ${date}`,
        `${band.icon} ${band.name}${where}`,
        `Intel ${battleIntelSquares(r.cluesUsed || 0, total)} · ${state.score.toLocaleString()} pts${streak > 1 ? ` · 🔥${streak}` : ''}`,
        'defenceguesser.com'
    ].join('\n');
}

// A quote about the battle, picked at random (battles.js: window.battleQuotes)
function battleQuoteHTML(battle) {
    const quotes = (window.battleQuotes || {})[battle.id] || [];
    if (!quotes.length) return '';
    const q = quotes[Math.floor(Math.random() * quotes.length)];
    return `<blockquote class="br-quote"><p>“${escapeBattleText(q.text)}”</p><cite>${escapeBattleText(q.by)}</cite></blockquote>`;
}

// Battle Report: accuracy band, points, intel used and streak, in place of the mission assessment
function renderBattleReport() {
    const el = document.getElementById('battle-report');
    if (!el) return;
    const battle = state.currentEquipment;
    const r = state.roundResults[0] || {};
    const band = battleBand(r);
    const total = battleClueList(battle).length;
    const used = r.cluesUsed || 0;
    const km = Math.round(r.distanceKm || 0).toLocaleString();
    const sub = band.id === 'hit' ? 'Inside the battle area'
        : band.id === 'zone' ? `In the war zone · ${km} km from the battle area`
        : `${km} km from the battle area`;
    const streak = state.battlePractice ? 0 : battleStreak();
    el.innerHTML = `
        <div class="br-band" style="--band:${band.colour}">
            <span class="br-band-icon" aria-hidden="true">${band.icon}</span>
            <span class="br-band-label">${band.label}</span>
            <span class="br-band-battle">${escapeBattleText(battle.name)}</span>
            <span class="br-band-sub">${escapeBattleText(sub)}</span>
        </div>
        <div class="br-score"><span class="br-score-value">${state.score.toLocaleString()}</span><span class="br-score-max">/ ${(BATTLE_DISTANCE_MAX + BATTLE_DIRECT_HIT_BONUS).toLocaleString()} pts</span></div>
        ${battleQuoteHTML(battle)}
        <div class="br-rows">
            <div class="br-row">
                <span class="br-row-label">INTEL USED</span>
                <span class="br-intel" aria-label="${used} of ${total} clues used">${battleIntelSquares(used, total)}</span>
                <span class="br-row-value">${used === 0 ? 'Unaided' : `${used} of ${total}`}</span>
            </div>
            ${state.battlePractice ? `<div class="br-row br-practice">Practice round · no XP and no streak</div>` : `
            <div class="br-row">
                <span class="br-row-label">BATTLE STREAK</span>
                <span class="br-streak">${streak > 1 ? '🔥' : ''} ${streak} day${streak === 1 ? '' : 's'}</span>
                <span class="br-row-value">Back tomorrow</span>
            </div>`}
        </div>
        ${state.battlePractice ? '' : '<div class="br-standing" id="br-standing"></div>'}
        <div class="br-actions">
            <button type="button" class="btn secondary br-share-btn" id="br-share-btn">SHARE RESULT</button>
            ${state.battlePractice ? '' : '<button type="button" class="btn secondary br-share-btn" id="br-lb-btn">🏆 LEADERBOARD</button>'}
        </div>`;
    document.getElementById('br-lb-btn')?.addEventListener('click', () => openBattleLeaderboard('today'));
    if (!state.battlePractice) renderBattleStanding();
    document.getElementById('br-share-btn')?.addEventListener('click', async e => {
        const text = battleShareText();
        if (navigator.share && window.matchMedia('(pointer: coarse)').matches) {
            navigator.share({ text }).catch(() => { /* closed by the player */ });
            return;
        }
        try {
            await navigator.clipboard.writeText(text);
            e.target.textContent = 'COPIED ✓';
            setTimeout(() => { e.target.textContent = 'SHARE RESULT'; }, 2000);
        } catch (err) {
            prompt('Copy your result:', text);
        }
    });
}

async function startBattleGuesser() {
    try {
        await loadBattleData();
    } catch (e) {
        console.warn(e);
    }
    if (!Array.isArray(window.battleData) || !window.battleData.length) {
        alert('Battle data failed to load. Check your connection and try again.');
        return;
    }
    const daily = getBattleDaily();
    const seed = getTodaysSeed();
    // Purely daily: once today's is played, the card just says when the next one arrives
    if (daily.history[seed]) {
        // Already played: the card opens today's battle board instead
        updateSpecialOpsStatus();
        openBattleLeaderboard('today');
        return;
    }
    const battle = getTodaysBattle();
    // Locked as soon as it starts, as the daily speedrun is, so quitting can't buy a second go
    daily.history[seed] = { id: battle.id, score: null };
    saveBattleDaily(daily);
    startGame(false, null, null, null, { battle, battlePractice: false, battleSeed: seed });
}

// The clues in the order they are given: the second photo first (when there is one), then the written ones
function battleClueList(b) {
    return (b.images && b.images.length > 1 ? [{ photo: 1 }] : []).concat(b.clues);
}

function showBattlePhoto(index) {
    const b = state.currentEquipment;
    const src = b.images && b.images[index];
    if (!src) return;
    state.currentImageIndex = index;
    dom.image.src = src;
    dom.thumbnailImage.src = src;
    const preview = document.getElementById('result-preview-img');
    if (preview) preview.src = src;
    showEquipmentPopup();
    dom.equipmentThumbnail.classList.add('hidden');
    renderBattleIntel();
}

// Steeper than the equipment curve: knowing the right country is not enough here
// About GeoGuessr's world-map scale (5,000 × e^(−km/1,493)); measured to the edge of the battle area
function battleProximityScore(distanceKm) {
    return Math.round(BATTLE_DISTANCE_MAX * Math.exp(-distanceKm / 1500));
}

// Is the point in one of the countries the war was fought in? (GeoJSON rings are [lng, lat])
function pointInBattleZone(p, battle) {
    const inRing = ring => {
        let inside = false;
        for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
            const [xi, yi] = ring[i], [xj, yj] = ring[j];
            if ((yi > p.lat) !== (yj > p.lat) && p.lng < (xj - xi) * (p.lat - yi) / (yj - yi) + xi) inside = !inside;
        }
        return inside;
    };
    return battleFeatures(battle.zone).some(f => {
        const polys = f.geometry.type === 'MultiPolygon' ? f.geometry.coordinates : [f.geometry.coordinates];
        return polys.some(poly => inRing(poly[0]) && !poly.slice(1).some(inRing));
    });
}

// Ray casting on [lat, lng] points
function pointInBattleArea(p, area) {
    let inside = false;
    for (let i = 0, j = area.length - 1; i < area.length; j = i++) {
        const [yi, xi] = area[i], [yj, xj] = area[j];
        if ((yi > p.lat) !== (yj > p.lat) && p.lng < (xj - xi) * (p.lat - yi) / (yj - yi) + xi) inside = !inside;
    }
    return inside;
}

// Closest point on the area's outline, worked out on a flat projection around the guess
function nearestPointOnBattleArea(p, area) {
    const k = Math.cos(deg2rad(p.lat));
    const toXY = ([lat, lng]) => ({ x: (lng - p.lng) * k, y: lat - p.lat });
    let best = null, bestD = Infinity;
    for (let i = 0; i < area.length; i++) {
        const a = toXY(area[i]), b = toXY(area[(i + 1) % area.length]);
        const dx = b.x - a.x, dy = b.y - a.y;
        const t = Math.max(0, Math.min(1, -(a.x * dx + a.y * dy) / ((dx * dx + dy * dy) || 1)));
        const x = a.x + t * dx, y = a.y + t * dy;
        const d = x * x + y * y;
        if (d < bestD) { bestD = d; best = { lat: p.lat + y, lng: p.lng + x / k }; }
    }
    return best;
}

function escapeBattleText(s) {
    return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

// Intel panel on the map: the year range, clues so far and the request button
function renderBattleIntel() {
    const panel = document.getElementById('battle-intel');
    if (!panel) return;
    panel.classList.toggle('hidden', !state.isBattleMode);
    if (!state.isBattleMode) return;
    const b = state.currentEquipment;
    const used = state.battleCluesUsed;
    document.getElementById('battle-intel-years').textContent = b.years;
    const clues = battleClueList(b);
    document.getElementById('battle-clues').innerHTML = clues.slice(0, used)
        .map((c, i) => c.photo
            ? `<li class="clue-photo"><span class="clue-num">${i + 1}</span><span>Second photo unlocked</span>
                <span class="clue-photo-btns">${b.images.map((_, k) => `<button type="button" class="clue-photo-btn${k === state.currentImageIndex ? ' active' : ''}" data-photo="${k}">Photo ${k + 1}</button>`).join('')}</span></li>`
            : `<li><span class="clue-num">${i + 1}</span>${escapeBattleText(c)}</li>`).join('');
    const btn = document.getElementById('battle-clue-btn');
    const left = clues.length - used;
    const nextShare = BATTLE_CLUE_SHARES[used + 1];
    btn.disabled = left <= 0 || state.guessSubmitted;
    btn.textContent = left <= 0 ? 'NO MORE INTEL'
        : clues[used].photo ? `SECOND PHOTO · max ${Math.round(nextShare * 100)}%`
        : `REQUEST INTEL · max ${Math.round(nextShare * 100)}%`;
    document.getElementById('battle-intel-max').textContent = `Max score ${Math.round(BATTLE_CLUE_SHARES[used] * 5000).toLocaleString()}`;
}

function requestBattleClue() {
    if (!state.isBattleMode || state.guessSubmitted) return;
    const clues = battleClueList(state.currentEquipment);
    if (state.battleCluesUsed >= clues.length) return;
    const clue = clues[state.battleCluesUsed];
    state.battleCluesUsed++;
    if (clue.photo) showBattlePhoto(clue.photo);
    else renderBattleIntel();
}

function submitBattleGuess() {
    const battle = state.currentEquipment;
    const guess = state.userGuess;
    const inside = pointInBattleArea(guess, battle.area);
    const edge = inside ? { lat: guess.lat, lng: guess.lng } : nearestPointOnBattleArea(guess, battle.area);
    const distanceKm = inside ? 0 : calculateDistance(guess.lat, guess.lng, edge.lat, edge.lng);
    const inZone = inside || pointInBattleZone(guess, battle);
    const share = BATTLE_CLUE_SHARES[state.battleCluesUsed];
    const points = Math.round((inside ? BATTLE_DISTANCE_MAX + BATTLE_DIRECT_HIT_BONUS : battleProximityScore(distanceKm)) * share);
    state.score += points;
    dom.score.textContent = state.score;

    state.currentRoundResult = {
        round: state.round,
        equipment: battle.name,
        battleId: battle.id,
        locationCorrect: inZone,
        directHit: inside,
        locationPoints: points,
        cluesUsed: state.battleCluesUsed,
        distanceKm: Math.round(distanceKm),
        bonusCorrect: false,
        bonusPoints: 0,
        totalPoints: points
    };

    renderBattleIntel();
    preloadNextRoundImage();
    renderBattleResult(battle, { inside, inZone, distanceKm, points });

    const nextBtn = document.getElementById('next-btn');
    nextBtn.textContent = state.round >= state.maxRounds ? 'RESULTS' : 'NEXT BATTLE';

    playGuessReveal({
        actual: edge,
        isCorrect: inside,
        close: inZone,          // in the war zone: a green pin, no shake, but still the distance line
        answerPin: 'battle',
        distanceKm,
        // Every combatant first, then in close to the pin and the battle area
        onStart: () => drawBattleLayers(battle, edge),
        onLand: () => (inside ? playCorrectSound : playIncorrectSound)(),
        onDone: () => {
            switchScreen('result');
            goToBattlePage(0, false);
        }
    });
}

function battleFeatures(names) {
    const wanted = new Set(names.flatMap(mapNamesFor));
    const found = [];
    if (state.geoJsonLayer) state.geoJsonLayer.eachLayer(l => {
        if (wanted.has(l.feature.properties.name.toLowerCase())) found.push(l.feature);
    });
    return found;
}

function ensureBattleHatch() {
    if (document.getElementById('battle-hatch')) return;
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('width', '0');
    svg.setAttribute('height', '0');
    svg.setAttribute('aria-hidden', 'true');
    svg.style.position = 'absolute';
    svg.innerHTML = '<defs><pattern id="battle-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">' +
        '<line x1="0" y1="0" x2="0" y2="8" stroke="#e8eef2" stroke-width="1.6" stroke-opacity="0.55"/></pattern></defs>';
    document.body.appendChild(svg);
}

// Sides, backers, the hatched conflict zone and the battle area, drawn when the pin lands.
// The reveal moves the answer to the world copy nearest the guess, so the layers follow it.
function drawBattleLayers(battle, target) {
    const layers = state.revealLayers;
    if (!layers) return;
    const map = state.map;
    const shift = Math.round((state.userGuess.lng - target.lng) / 360) * 360;
    const renderer = L.svg({ pane: 'reveal', padding: 0.5 });
    const toLatLng = c => L.latLng(c[1], c[0] + shift);
    const add = (features, style) => {
        if (!features.length) return null;
        return L.geoJSON({ type: 'FeatureCollection', features }, { pane: 'reveal', renderer, interactive: false, coordsToLatLng: toLatLng, style }).addTo(layers);
    };

    ensureBattleHatch();
    ['a', 'b'].forEach(side => {
        const colour = BATTLE_SIDE_COLOURS[side];
        add(battleFeatures(battle.backers[side] || []), { className: 'battle-backer', color: colour, weight: 1, opacity: 0.7, dashArray: '3 4', fillColor: colour, fillOpacity: 0.16 });
        add(battleFeatures(battle.sides[side].countries), { className: 'battle-side', color: colour, weight: 1.5, opacity: 0.9, fillColor: colour, fillOpacity: 0.3 });
    });
    state.battleZoneLayer = add(battleFeatures(battle.zone), { className: 'battle-zone', color: '#e8eef2', weight: 1.2, opacity: 0.7, fillColor: 'url(#battle-hatch)', fillOpacity: 1 });
    state.battleAreaLayer = L.polygon(battle.area.map(([lat, lng]) => [lat, lng + shift]), {
        pane: 'reveal', renderer, interactive: false, className: 'battle-area', color: '#ffe066', weight: 2.5, fillColor: '#ffe066', fillOpacity: 0.3
    }).addTo(layers);
    showBattleLegend(battle);

    // Overview: the guess, the area and every country involved. Each country counts by its
    // largest landmass, so Alaska or Russia's far east across the 180° line don't stretch it
    const overview = L.latLngBounds([state.userGuess, ...battle.area.map(([lat, lng]) => [lat, lng + shift])]);
    const names = [...battle.zone, ...battle.sides.a.countries, ...battle.sides.b.countries, ...(battle.backers.a || []), ...(battle.backers.b || [])];
    battleFeatures(names).forEach(f => {
        const polys = f.geometry.type === 'MultiPolygon' ? f.geometry.coordinates : [f.geometry.coordinates];
        let best = null, bestSize = -1;
        polys.forEach(poly => {
            const b = L.latLngBounds(poly[0].map(c => [c[1], c[0]]));
            const size = (b.getNorth() - b.getSouth()) * (b.getEast() - b.getWest());
            if (size > bestSize) { bestSize = size; best = b; }
        });
        if (best) overview.extend([[best.getSouth(), best.getWest() + shift], [best.getNorth(), best.getEast() + shift]]);
    });
    return overview;
}

function showBattleLegend(battle) {
    hideRevealLegend();
    const el = document.createElement('div');
    el.className = 'reveal-legend battle-legend';
    el.id = 'reveal-legend';
    const side = s => `<span class="legend-item"><span class="legend-swatch" style="background:${BATTLE_SIDE_COLOURS[s]}"></span>${escapeBattleText(battle.sides[s].label)}</span>`;
    el.innerHTML = '<span class="legend-item"><span class="legend-swatch battle-area-swatch"></span>Battle area (approx.)</span>' +
        '<span class="legend-item"><span class="legend-swatch battle-zone-swatch"></span>Wider conflict</span>' + side('a') + side('b') +
        ((battle.backers.a || []).length || (battle.backers.b || []).length
            ? '<span class="legend-item"><span class="legend-swatch battle-backer-swatch"></span>Backers (lighter shade)</span>' : '');
    const mapEl = state.map.getContainer();
    mapEl.appendChild(el);
    const zoom = mapEl.querySelector('.leaflet-control-zoom');
    if (zoom) {
        const m = mapEl.getBoundingClientRect(), z = zoom.getBoundingClientRect(), k = el.getBoundingClientRect();
        if (z.width && z.left < k.right && z.right > k.left && z.top < k.bottom && z.bottom > k.top) el.style.top = Math.round(z.bottom - m.top + 8) + 'px';
    }
}

function battleSideHTML(battle, side) {
    const s = battle.sides[side];
    const who = [...s.countries, ...s.groups.filter(g => !s.countries.includes(g))].filter(w => w !== s.label);
    const backers = (battle.backers[side] || []);
    const note = battle.backerNote && battle.backerNote[side];
    return `<div class="battle-side-row">
        <span class="battle-side-chip" style="background:${BATTLE_SIDE_COLOURS[side]}"></span>
        <span class="battle-side-text"><strong>${escapeBattleText(s.label)}</strong>
        ${who.length ? `<span class="battle-side-who">${escapeBattleText(who.join(', '))}</span>` : ''}
        ${backers.length ? `<span class="battle-side-backers">Backed by ${escapeBattleText(backers.join(', '))}${note ? ` (${escapeBattleText(note)})` : ''}</span>` : ''}</span>
    </div>`;
}

function renderBattleResult(battle, { inside, inZone, distanceKm, points }) {
    // The headline is how far out the pin was, as in other location guessing games
    const km = Math.round(distanceKm);
    const title = document.getElementById('result-title');
    title.textContent = inside ? 'DIRECT HIT' : km < 1 ? 'UNDER 1 KM OUT' : `${km.toLocaleString()} KM OUT`;
    title.style.color = inZone ? '#00ff88' : km < 1000 ? '#ffd166' : '#ffaa00';

    const used = state.battleCluesUsed;
    const where = inside ? `Inside the battle area · includes the ${BATTLE_DIRECT_HIT_BONUS}-point direct hit bonus`
        : inZone ? 'In the war zone · measured to the edge of the battle area'
        : 'Measured to the edge of the battle area';
    const clues = used ? ` · ${used} clue${used > 1 ? 's' : ''} used` : '';

    document.getElementById('battle-page-brief').innerHTML = `
        <div class="battle-head">
            <span class="battle-name">${escapeBattleText(battle.name)}</span>
            <span class="battle-dates">${escapeBattleText(battle.dates)}${battle.aka ? ` · ${escapeBattleText(battle.aka)}` : ''}</span>
        </div>
        <p class="battle-score-line"><span class="battle-points">+${points.toLocaleString()} pts</span> ${where}${clues}</p>
        <h4 class="battle-section-title">THE BATTLE</h4>
        <p class="battle-text">${escapeBattleText(battle.battle)}</p>
        <h4 class="battle-section-title">THE WIDER CONFLICT</h4>
        <p class="battle-text">${escapeBattleText(battle.conflict)}</p>
        <div class="battle-sides">${battleSideHTML(battle, 'a')}${battleSideHTML(battle, 'b')}</div>
        <details class="battle-sources"><summary>Sources</summary><ul>${battle.sources.map(s =>
            `<li><a href="${escapeBattleText(s.url)}" target="_blank" rel="noopener">${escapeBattleText(s.title)}</a></li>`).join('')}</ul></details>`;

    const items = battle.equipment
        .map(e => ({ ...e, eq: equipmentData.find(x => x.id === e.id) }))
        .filter(e => e.eq);
    const sideName = s => s === 'both' ? 'Both sides' : battle.sides[s].label;
    document.getElementById('battle-page-kit').innerHTML = `
        <h4 class="battle-section-title">EQUIPMENT USED IN THIS CONFLICT</h4>
        <p class="battle-kit-hint">Tap a tile to study it in the Practice Hub</p>
        <div class="battle-tiles">${items.map(e => `
            <button type="button" class="battle-tile side-${e.side}" data-eq-id="${e.eq.id}"
                style="--side-colour:${e.side === 'both' ? BATTLE_SIDE_COLOURS.a : BATTLE_SIDE_COLOURS[e.side]};--side-colour-2:${e.side === 'both' ? BATTLE_SIDE_COLOURS.b : BATTLE_SIDE_COLOURS[e.side]}">
                <img src="${escapeBattleText((e.eq.images && e.eq.images[0]) || e.eq.image)}" alt="" loading="lazy">
                <span class="battle-tile-name">${escapeBattleText(e.eq.name)}</span>
                <span class="battle-tile-side">${escapeBattleText(sideName(e.side))}</span>
            </button>`).join('')}</div>`;

    const hasKit = items.length >= 3;
    document.getElementById('battle-page-kit').classList.toggle('hidden', !hasKit);
    document.getElementById('battle-page-dots').classList.toggle('hidden', !hasKit);

    const credit = battle.imageCredits && battle.imageCredits[state.currentImageIndex];
    document.getElementById('battle-image-credit').textContent = credit || '';
    state.battlePage = 0;
    updateBattleDots();
}

function updateBattleDots() {
    document.querySelectorAll('#battle-page-dots .page-dot').forEach((d, i) => d.classList.toggle('active', i === state.battlePage));
    const prev = document.getElementById('battle-page-prev');
    const next = document.getElementById('battle-page-next');
    if (prev) prev.disabled = state.battlePage === 0;
    if (next) next.disabled = state.battlePage === 1;
}

function goToBattlePage(index, smooth = true) {
    const pages = document.getElementById('battle-pages');
    if (!pages) return;
    pages.scrollTo({ left: pages.offsetWidth * index, behavior: smooth ? 'smooth' : 'auto' });
    state.battlePage = index;
    updateBattleDots();
    fitPagedPanel(pages, '.battle-page', index);
}

// Direct hits come from the daily battle history; the profile keeps the count
// so it syncs and can show on other devices. Returns true if it went up.
function syncBattleHits(p) {
    const hist = getBattleDaily().history || {};
    const n = Object.values(hist).filter(e => e && e.band === 'hit').length;
    if (n <= (p.battleDirectHits || 0)) return false;
    p.battleDirectHits = n;
    return true;
}

function setupBattleGuesser() {
    setupBattleLeaderboard();
    // Back-fill for earlier play, once the rest of the script has loaded
    setTimeout(() => { const prof = getProfile(); if (syncBattleHits(prof)) saveProfile(prof); }, 0);
    document.getElementById('ops-battle-lb-btn').addEventListener('click', () => openBattleLeaderboard('today'));
    document.getElementById('ops-battle-btn')?.addEventListener('click', () => {
        if (!battlePlayedToday()) document.getElementById('daily-options-modal')?.classList.add('hidden');
        startBattleGuesser();
    });
    document.getElementById('battle-clue-btn')?.addEventListener('click', requestBattleClue);
    document.getElementById('battle-clues')?.addEventListener('click', e => {
        const b = e.target.closest('[data-photo]');
        if (b) showBattlePhoto(Number(b.dataset.photo));
    });
    const pages = document.getElementById('battle-pages');
    pages?.addEventListener('scroll', () => {
        const page = Math.round(pages.scrollLeft / (pages.offsetWidth || 1));
        if (page !== state.battlePage) { state.battlePage = page; updateBattleDots(); fitPagedPanel(pages, '.battle-page', page); }
    });
    // The panel follows the height of the page on show (as the equipment profile does)
    watchPagedPanel('battle-pages', '.battle-page', () => state.battlePage || 0);
    document.querySelectorAll('#battle-page-dots .page-dot').forEach((d, i) => d.addEventListener('click', () => goToBattlePage(i)));
    document.getElementById('battle-page-prev')?.addEventListener('click', () => goToBattlePage(0));
    document.getElementById('battle-page-next')?.addEventListener('click', () => goToBattlePage(1));
    document.getElementById('battle-page-kit')?.addEventListener('click', e => {
        const tile = e.target.closest('.battle-tile');
        if (!tile) return;
        const eq = equipmentData.find(x => x.id === Number(tile.dataset.eqId));
        if (eq) openPracticeModal(eq);
    });
}

function endBattleGame() {
    // Career XP, as for a Standard mission. Nothing else is recorded: no equipment
    // stats, mistakes or leaderboard entries
    // Practice replays of past battles give no XP and don't change today's score
    let xpAward = null;
    if (!state.battlePractice) {
        const daily = getBattleDaily();
        const entry = daily.history[state.battleSeed];
        if (entry && entry.score == null) {
            const r = state.roundResults[0] || {};
            Object.assign(entry, { score: state.score, clues: r.cluesUsed || 0, band: battleBand(r).id, km: Math.round(r.distanceKm || 0) });
            saveBattleDaily(daily);
        }
        ensureXpBackfill();
        const profileBefore = getProfile();
        withUnlockDetection(() => { const p = getProfile(); if (syncBattleHits(p)) saveProfile(p); });
        try { xpAward = awardMissionXp(profileBefore); } catch (e) { console.error('XP:', e); }
    }
    renderXpPanel(xpAward);
    document.getElementById('xp-panel')?.classList.toggle('hidden', !!state.battlePractice);

    screens.gameOver.classList.add('battle-debrief');
    screens.gameOver.classList.remove('review-debrief'); // left over from a review, it would hide the XP panel
    document.getElementById('debrief-title').innerHTML = state.battlePractice
        ? 'PRACTICE <span class="highlight">DEBRIEF</span>'
        : 'BATTLE <span class="highlight">DEBRIEF</span>';
    document.querySelector('#game-over-screen .debrief-subtitle').textContent = 'Battle Report';
    renderBattleReport();
    document.getElementById('final-score').textContent = state.score.toLocaleString();

    const pct = state.score / (state.maxRounds * (BATTLE_DISTANCE_MAX + BATTLE_DIRECT_HIT_BONUS)) * 100;
    const grade = MISSION_GRADES.find(g => pct >= g.minPct) || MISSION_GRADES[MISSION_GRADES.length - 1];
    const ratingEl = document.getElementById('score-rating');
    document.getElementById('score-headline').classList.remove('score-headline-row');
    document.getElementById('rating-value').textContent = grade.id;
    ratingEl.classList.remove('rating-red', 'rating-amber', 'rating-green', 'rating-gold');
    ratingEl.classList.add(grade.colour);
    const trophy = document.getElementById('performance-trophy');
    if (trophy) {
        if (grade.img) trophy.src = `PerformanceSymbols/${grade.img}`;
        trophy.classList.toggle('hidden', !grade.img);
    }
    const quote = getRandomQuote(grade.id);
    const quoteEl = document.getElementById('rating-quote');
    if (quote) {
        document.getElementById('quote-text').textContent = quote.text;
        document.getElementById('quote-author').textContent = quote.author ? `— ${quote.author}` : '';
    }
    quoteEl.classList.toggle('hidden', !quote);

    const located = state.roundResults.filter(r => r.locationCorrect).length;
    const clues = state.roundResults.reduce((s, r) => s + (r.cluesUsed || 0), 0);
    document.getElementById('stat-correct-locations').textContent = `${located}/${state.maxRounds}`;
    document.getElementById('label-correct-locations').textContent = 'In The War Zone';
    document.getElementById('stat-correct-ids').textContent = String(clues);
    document.getElementById('label-correct-ids').textContent = 'Clues Used';
    document.getElementById('stat-accuracy').textContent = `${Math.round(pct)}%`;

    ['archetype-section', 'daily-summary-bar', 'inline-callsign-panel', 'view-daily-stats-btn', 'view-daily-leaderboard-btn', 'debrief-mistakes', 'challenge-result']
        .forEach(id => document.getElementById(id)?.classList.add('hidden'));
    const restartBtn = document.getElementById('restart-btn');
    restartBtn.classList.add('hidden'); // one battle a day: nothing to replay
    updateSpecialOpsStatus();
    switchScreen('gameOver');
}

function startGame(isDailyMode = false, filters = null, reviewItems = null, challenge = null, opts = {}) {
    clearTimeout(state.roundTimeout);
    stopDailyTimer();
    stopSpeedrunTimer();
    state.nextImage = null;
    state.dailyTimeMultiplier = 100;
    state.score = 0;
    state.round = 1;
    state.maxRounds = 5;
    state.userGuess = null;
    state.selectedCountry = null;
    state.roundResults = [];
    state.currentRoundResult = null;
    state.isDailyMode = isDailyMode;
    state.isReviewMode = !!reviewItems;
    state.missedThisGame = [];
    state.challenge = challenge;
    state.challengeReplay = !!challenge && !opts.ranked && hasPlayedTargets(challenge.items);
    state.ranked = opts.ranked || null;
    state.duelOutgoing = null; // a duel is attached by its caller after this
    state.duelIncoming = null;
    state.isLastStand = !!opts.lastStand;
    state.isBattleMode = !!opts.battle;
    state.battlePractice = !!opts.battlePractice;
    state.battleSeed = opts.battleSeed || null;
    state.battleCluesUsed = 0;
    screens.game.classList.toggle('battle-mode', state.isBattleMode);
    screens.result.classList.toggle('battle-mode', state.isBattleMode);
    state.lives = LAST_STAND_LIVES;
    state.lastStandBest = null;
    state.imagesShown = [];
    // Speedrun state reset
    state.speedrunResults = [];
    state.consecutiveCorrect = 0;
    state.comboMultiplier = 1.0;
    state.bestCombo = 0;
    state.targetsCleared = 0;
    state.speedrunScoreProgression = [];

    if (state.isBattleMode) {
        state.isHardMode = false;
        state.gameData = [opts.battle];
        state.maxRounds = 1;
    } else if (state.isLastStand) {
        state.isHardMode = false;
        state.maxRounds = Infinity; // set to the rounds played when the run ends
        state.gameData = shuffleArray(equipmentData.slice());
    } else if (reviewItems) {
        state.isHardMode = false;
        state.maxRounds = reviewItems.length;
        state.gameData = shuffleArray(reviewItems);
    } else if (challenge) {
        // Same targets in the same order, so the two scores are comparable
        state.isHardMode = challenge.hard;
        state.maxRounds = challenge.items.length;
        state.gameData = challenge.items;
        markTargetsPlayed(challenge.items);
        if (opts.savedRounds) restoreRankedRounds(opts.savedRounds);
    } else if (isDailyMode) {
        state.isHardMode = false;
        state.maxRounds = 50;
        state.gameData = getDailyEquipment();
        markDailyAttempt(); // lock today's daily immediately (anti-replay)
    } else if (filters) {
        let filteredData = getFilteredEquipment(filters);
        if (filteredData.length === 0) { alert('No equipment matches your filters. Try different options.'); return; }
        state.maxRounds = Math.min(filteredData.length, 5);
        state.gameData = shuffleArray(filteredData).slice(0, state.maxRounds);
    } else {
        state.gameData = shuffleArray(equipmentData).slice(0, state.maxRounds);
    }

    switchScreen('game');
    updateLivesDisplay();
    loadRound();

    if (isDailyMode) {
        const roundContainer = document.querySelector('.round-container');
        if (roundContainer) roundContainer.style.display = 'none';
        updateComboDisplay();
        startSpeedrunTimer();
    } else {
        const roundContainer = document.querySelector('.round-container');
        if (roundContainer) roundContainer.style.display = '';
        hideComboDisplay();
    }

    requestAnimationFrame(() => { state.map.invalidateSize(); });
}


// Random photo, except in a review: there, avoid the one shown last time so the
// player learns the equipment rather than the picture.
function pickImageIndex(equipment) {
    const count = equipment.images.length;
    if (state.challenge) {
        const shown = state.challenge.images[state.challenge.items.indexOf(equipment)];
        if (shown < count) return shown;
    }
    const entry = state.isReviewMode ? getProfile().mistakes[equipment.name] : null;
    if (entry && count > 1 && entry.img >= 0 && entry.img < count) {
        return (entry.img + 1 + Math.floor(Math.random() * (count - 1))) % count;
    }
    return Math.floor(Math.random() * count);
}

function loadRound() {
    resetMapVisuals();
    resetImageZoom(); // Reset zoom state for new round

    // Hide frost overlay from previous round (will be re-shown after image loads if Hard Mode)
    hideFrostOverlay();
    // Stop daily timer from previous round (new one starts when image loads)
    stopDailyTimer();
    state.frostRevealPercentage = 0;

    if (state.isLastStand) topUpLastStandTargets();
    state.currentEquipment = state.gameData[state.round - 1];
    state.userGuess = null;
    state.selectedCountry = null;
    state.guessSubmitted = false;
    state.battleCluesUsed = 0;
    renderBattleIntel();

    dom.score.textContent = state.score;
    // Update round label and value using separate spans — never replaces innerHTML
    const roundLabel = document.getElementById('round-label');
    if (state.isDailyMode) {
        if (roundLabel) roundLabel.textContent = 'CLEARED: ';
        dom.round.textContent = state.targetsCleared;
    } else {
        if (roundLabel) roundLabel.textContent = state.isReviewMode ? 'REVIEW: ' : 'ROUND: ';
        dom.round.textContent = state.isLastStand ? String(state.round) : `${state.round}/${state.maxRounds}`;
    }

    // Get random image if equipment has multiple images (support both old 'image' and new 'images' format)
    let imageSrc;
    if (state.currentEquipment.images && state.currentEquipment.images.length > 0) {
        // Use the photo that was preloaded for this round, if there is one
        // A battle always opens on its first photo: the second is a clue
        const imageIndex = state.isBattleMode ? 0
            : state.nextImage?.equipment === state.currentEquipment
            ? state.nextImage.index
            : pickImageIndex(state.currentEquipment);
        imageSrc = state.currentEquipment.images[imageIndex];
        state.currentImageIndex = imageIndex;
    } else {
        // Fallback to single image property
        imageSrc = state.currentEquipment.image;
        state.currentImageIndex = 0;
    }

    state.imagesShown[state.round - 1] = state.currentImageIndex;

    dom.image.src = imageSrc;
    dom.thumbnailImage.src = imageSrc;

    // Also set the result preview image for the result screen
    const resultPreviewImg = document.getElementById('result-preview-img');
    if (resultPreviewImg) {
        resultPreviewImg.src = imageSrc;
    }

    // Show popup, hide thumbnail
    showEquipmentPopup();
    dom.equipmentThumbnail.classList.add('hidden');

    const loader = document.querySelector('.loader');
    loader.classList.remove('hidden');
    loader.textContent = "ACCESSING ARCHIVE...";
    dom.image.classList.remove('loaded');

    // In Hard Mode, hide the image immediately to prevent a flash of the clear image
    // before the frost overlay can render on top
    if (state.isHardMode) {
        dom.image.style.opacity = '0';
    } else {
        dom.image.style.opacity = '';
    }

    dom.image.onload = () => {
        loader.classList.add('hidden');
        dom.image.classList.add('loaded');

        // Show frost overlay after image loads if Hard Mode is enabled
        if (state.isHardMode) {
            // Draw frost first, then reveal the (now covered) image
            showFrostOverlay();
            // Small delay to ensure frost canvas is painted before showing image
            requestAnimationFrame(() => {
                requestAnimationFrame(() => {
                    dom.image.style.opacity = '';
                });
            });
        }

        // Start per-round daily timer only in legacy mode (not speedrun)
        if (state.isDailyMode) {
            // Speedrun uses global timer, not per-round timer — do nothing here
        }
    };

    dom.image.onerror = () => {
        console.warn("Image switching to fallback.");
        dom.image.src = `https://placehold.co/600x400/1a1a1a/00ff88?text=${encodeURIComponent(state.currentEquipment.name)}`;
        dom.image.onerror = null;
        loader.classList.add('hidden');
        dom.image.classList.add('loaded');
    };

}

function submitGuess() {
    if (!state.userGuess) {
        alert("Close the equipment image using the X icon and select a location on the map first!");
        return;
    }

    // Prevent double-click from awarding points multiple times
    if (state.guessSubmitted) return;
    state.guessSubmitted = true;
    if (state.isBattleMode) return submitBattleGuess();

    const equipment = state.currentEquipment;
    const actual = { lat: equipment.coords[0], lng: equipment.coords[1] };

    let isCorrectCountry = false;

    if (state.selectedCountry) {
        // Handle multi-origin entries (e.g. "Russia / India"): clicking ANY of the
        // listed origin countries counts as correct. Each sub-country is expanded to
        // its known name aliases (e.g. "Russia" -> "Russian Federation").
        const originCountries = equipment.origin.split(/\s*\/\s*/).map(c => c.trim());
        const acceptableNames = originCountries.flatMap(c => COUNTRY_ALIASES[c] || [c]);
        isCorrectCountry = acceptableNames.some(alias =>
            state.selectedCountry.toLowerCase() === alias.toLowerCase()
        );
    }

    // Fallback for micro-states with no clickable polygon (e.g. Singapore):
    // accept a click within the country's radius as a correct selection.
    if (!isCorrectCountry && state.userGuess) {
        const originCountries = equipment.origin.split(/\s*\/\s*/).map(c => c.trim());
        for (const c of originCountries) {
            const pt = POINT_COUNTRIES[c];
            if (pt) {
                const d = calculateDistance(state.userGuess.lat, state.userGuess.lng, pt.lat, pt.lng);
                if (d <= pt.radiusKm) { isCorrectCountry = true; break; }
            }
        }
    }

    let points = 0;
    let operatorHit = null, operatorBonus = 0;
    const distanceKm = calculateDistance(
        state.userGuess.lat, state.userGuess.lng,
        actual.lat, actual.lng
    );

    // Award max points ONLY if correct country is clicked
    if (isCorrectCountry) {
        points = 5000;
        console.log("Country Verified via Leaflet Layer! Max Points.");
    } else {
        // Use distance-based scoring for all other clicks
        points = calculateScore(distanceKm);
        operatorHit = findOperatorHit(equipment, state.selectedCountry, state.userGuess);
        if (operatorHit) {
            operatorBonus = Math.round(OPERATOR_BONUS_SHARE * (5000 - points));
            points += operatorBonus;
        }
        console.log(`Mismatch. Selected: ${state.selectedCountry}, Target: ${equipment.origin}, Distance: ${Math.round(distanceKm)}km`);
    }

    // The country alone decides whether this was a mistake; the name is a bonus.
    // Saved straight away, so quitting part-way still counts
    recordMistakeAnswer(equipment, isCorrectCountry);

    // ── SPEEDRUN PATH (Daily Mode) ───────────────────────────────────────────
    if (state.isDailyMode) {
        // Combo multiplier: 4+ consecutive correct = 1.5x (capped)
        if (isCorrectCountry) {
            state.consecutiveCorrect++;
            if (state.consecutiveCorrect > state.bestCombo) state.bestCombo = state.consecutiveCorrect;
            if (state.consecutiveCorrect >= 4) { state.comboMultiplier = 1.5; }
        } else {
            state.consecutiveCorrect = 0;
            state.comboMultiplier = 1.0;
        }
        // Apply combo to points
        if (state.comboMultiplier > 1.0) points = Math.round(points * state.comboMultiplier);

        state.score += points;
        state.targetsCleared++;
        state.speedrunScoreProgression.push(state.score);

        // Log for replay reel (timestamp in ms since run start for half-split analysis)
        state.speedrunResults.push({
            name: equipment.name,
            imageSrc: dom.image.src,
            correct: isCorrectCountry,
            operator: operatorHit,
            points,
            origin: equipment.origin,
            type: equipment.type,
            inService: equipment.inService,
            ts: 60 - state.speedrunTimeRemaining   // seconds elapsed at time of guess
        });

        dom.score.textContent = state.score;
        updateComboDisplay();

        // Time penalty for wrong country (-3 seconds)
        const penaltySecs = isCorrectCountry ? 0 : 3;
        if (!isCorrectCountry) {
            if (isCorrectCountry) playCorrectSound(); else playIncorrectSound();
            addSpeedrunTimePenalty(penaltySecs);
        } else {
            playCorrectSound();
        }

        showSpeedrunFeedback(isCorrectCountry, points, penaltySecs, operatorHit);
        playGuessReveal({ actual, isCorrect: isCorrectCountry, distanceKm, quick: true });
        preloadNextRoundImage();

        // Auto-advance after feedback animation
        state.roundTimeout = setTimeout(() => {
            if (state.speedrunTimeRemaining > 0 && state.round < state.maxRounds) {
                state.round++;
                loadRound();
            } else if (state.speedrunTimeRemaining <= 0) {
                // Timer already called endSpeedrun, nothing to do
            } else {
                // Ran out of items (all 50 done)
                endSpeedrun();
            }
        }, 1550);
        return;
    }

    // ── NORMAL / HARD MODE PATH ──────────────────────────────────────────────
    // Apply Hard Mode multiplier if enabled
    if (state.isHardMode) {
        const multiplier = getScoreMultiplier() / 100;
        points = Math.round(points * multiplier);
        operatorBonus = Math.round(operatorBonus * multiplier);
        hideFrostOverlay();
    }

    state.score += points;

    state.currentRoundResult = {
        round: state.round,
        equipment: state.currentEquipment.name,
        origin: state.currentEquipment.origin,
        type: state.currentEquipment.type,
        inService: state.currentEquipment.inService,
        hardMode: state.isHardMode,
        revealPercent: state.isHardMode ? state.frostRevealPercentage : null,
        locationCorrect: isCorrectCountry,
        locationPoints: points,
        operatorHit,
        operatorBonus,
        bonusCorrect: false,
        bonusPoints: 0,
        totalPoints: points
    };

    if (state.isLastStand && !isCorrectCountry) {
        state.lives = Math.max(0, state.lives - 1);
        state.currentRoundResult.lifeLost = true;
        updateLivesDisplay();
    }
    saveRankedRound(state.currentRoundResult);

    showRoundResult(distanceKm, points, actual, state.selectedCountry || "Unknown Territory", isCorrectCountry);
}

// Silently fetch the next round's image in the background while the user
// reads their round result, so the browser cache has it ready for loadRound().
function preloadNextRoundImage() {
    const nextIndex = state.round; // rounds are 1-based; index = round (i.e. the *next* item)
    if (!state.gameData || nextIndex >= state.gameData.length) return;
    const nextEquipment = state.gameData[nextIndex];
    if (!nextEquipment) return;

    // Pick the photo now and remember it, so loadRound() shows the one fetched here
    let src;
    if (nextEquipment.images && nextEquipment.images.length > 0) {
        const index = pickImageIndex(nextEquipment);
        state.nextImage = { equipment: nextEquipment, index };
        src = nextEquipment.images[index];
    } else {
        src = nextEquipment.image;
    }
    if (!src) return;

    const img = new Image();
    img.src = src; // browser quietly fetches and caches; no DOM attachment needed
}

function showRoundResult(distance, points, actual, detectedName, isCorrect) {
    // Kick off background preload of the next round's image immediately,
    // so by the time the user clicks "Next Target" it is already cached.
    preloadNextRoundImage();

    // Prepend country flag img to the origin display
    const originFlag = getCountryFlagHTML(state.currentEquipment.origin);
    const originText = originWithYears(state.currentEquipment.origin);
    dom.resultDetails.origin.innerHTML = originFlag
        ? `${originFlag} ${originText}`
        : originText;

    const resultTitle = document.getElementById('result-title');

    if (isCorrect) {
        dom.resultDetails.distance.textContent = "Correct Country";
        resultTitle.textContent = "TARGET NEUTRALIZED";
        resultTitle.style.color = "#00ff88";
    } else {
        dom.resultDetails.distance.textContent = `${Math.round(distance).toLocaleString()} km off`;
        resultTitle.textContent = "TARGET MISSED";
        resultTitle.style.color = "#ffaa00";
    }

    dom.resultDetails.points.textContent = points;
    dom.score.textContent = state.score;

    // Operator bonus line: only shown when the pick operates the equipment
    const opLine = document.getElementById('operator-bonus-line');
    if (opLine) {
        const r = state.currentRoundResult;
        if (!isCorrect && r && r.operatorHit) {
            document.getElementById('operator-bonus-text').textContent =
                `${r.operatorHit} operates it +${r.operatorBonus.toLocaleString()}`;
            opLine.classList.remove('hidden');
        } else {
            opLine.classList.add('hidden');
        }
    }

    // Show or hide the speed modifier on the result screen
    const dailyPenaltyEl = document.getElementById('daily-time-penalty');
    const dailyMultiplierValueEl = document.getElementById('daily-multiplier-value');
    if (dailyPenaltyEl && dailyMultiplierValueEl) {
        if (state.isDailyMode && state.dailyTimeMultiplier < 100) {
            const mult = state.dailyTimeMultiplier;
            dailyMultiplierValueEl.textContent = `${mult}%`;
            dailyMultiplierValueEl.className = mult >= 70 ? 'multiplier-high' : mult >= 40 ? 'multiplier-medium' : 'multiplier-low';
            dailyPenaltyEl.classList.remove('hidden');
        } else {
            dailyPenaltyEl.classList.add('hidden');
        }
    }

    // Reset bonus section for new round
    state.bonusSubmitted = false;
    dom.bonus.section.classList.remove('disabled');
    dom.bonus.result.textContent = '';
    dom.bonus.result.className = 'bonus-result';

    // Reset trivia section
    state.triviaSubmitted = false;
    state.currentTriviaQuestion = null;
    dom.trivia.section.classList.add('hidden');
    dom.trivia.section.classList.remove('disabled');
    dom.trivia.result.textContent = '';
    dom.trivia.result.className = 'bonus-result';

    // Update bonus points label based on mode (Hard Mode: 2500, Normal: 5000)
    const bonusPtsLabel = document.getElementById('bonus-pts-label');
    if (bonusPtsLabel) {
        bonusPtsLabel.textContent = state.isHardMode ? '+2500 pts' : '+5000 pts';
    }

    // Hide summary section initially
    dom.summary.section.classList.add('hidden');

    // Update button text based on round
    const nextBtn = document.getElementById('next-btn');
    if (state.isLastStand ? state.lives <= 0 : state.round >= state.maxRounds) {
        nextBtn.textContent = state.isLastStand ? 'FINAL DEBRIEF' : 'RESULTS';
    } else {
        nextBtn.textContent = 'NEXT TARGET';
    }

    // Last Stand: what this round cost
    const livesLine = document.getElementById('lives-line');
    if (livesLine) {
        const lost = state.isLastStand && state.currentRoundResult && state.currentRoundResult.lifeLost;
        livesLine.classList.toggle('hidden', !lost);
        if (lost) {
            const left = state.lives;
            livesLine.innerHTML = `<span class="lives-line-hearts">${livesHTML(left)}</span>${
                left === 0 ? 'No lives left. Run over.' : left === 1 ? '−1 life · last life!' : `−1 life · ${left} left`}`;
            livesLine.classList.toggle('final', left === 0);
        }
    }

    // Generate multiple choice options
    generateBonusChoices();

    playGuessReveal({
        actual,
        isCorrect,
        distanceKm: distance,
        onLand: isCorrect ? playCorrectSound : playIncorrectSound,
        onDone: () => switchScreen('result')
    });
}

// ── Guess reveal ─────────────────────────────────────────────────────────────
// The camera frames both places, a line runs from the guess to the answer while
// the distance counts up, then the answer pin lands and its country lights up.

// Where the result panel sits beside the map instead of below it (matches style.css)
const RESULT_SIDE_PANEL = '(min-width: 900px), (orientation: landscape) and (min-width: 600px)';

function mapPin(kind) {
    return L.divIcon({
        className: `map-pin map-pin-${kind}`,
        html: '<svg viewBox="0 0 28 38" width="28" height="38" aria-hidden="true"><path d="M14 1C6.8 1 1 6.8 1 14c0 9.4 13 23 13 23s13-13.6 13-23C27 6.8 21.2 1 14 1z"/><circle cx="14" cy="14" r="5"/></svg>',
        iconSize: [28, 38],
        iconAnchor: [14, 37]
    });
}

// One shared SVG pattern for the operator hatching (map fills reference it by id)
function ensureOperatorHatch() {
    if (document.getElementById('operator-hatch')) return;
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('width', '0');
    svg.setAttribute('height', '0');
    svg.setAttribute('aria-hidden', 'true');
    svg.style.position = 'absolute';
    svg.innerHTML = '<defs><pattern id="operator-hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">' +
        '<rect width="7" height="7" fill="#00ff88" fill-opacity="0.07"/>' +
        '<line x1="0" y1="0" x2="0" y2="7" stroke="#00ff88" stroke-width="2.2" stroke-opacity="0.6"/></pattern></defs>';
    document.body.appendChild(svg);
}

// Key in the map corner so the hatching explains itself
function showRevealLegend(operatorCount) {
    hideRevealLegend();
    const el = document.createElement('div');
    el.className = 'reveal-legend';
    el.id = 'reveal-legend';
    el.innerHTML = '<span class="legend-item"><span class="legend-swatch origin"></span>Built here</span>' +
        `<span class="legend-item"><span class="legend-swatch operator"></span>Operators (${operatorCount})</span>`;
    const mapEl = state.map.getContainer();
    mapEl.appendChild(el);
    // Sit below the zoom buttons when they share the corner (as on phones)
    const zoom = mapEl.querySelector('.leaflet-control-zoom');
    if (zoom) {
        const m = mapEl.getBoundingClientRect();
        const z = zoom.getBoundingClientRect();
        const k = el.getBoundingClientRect();
        const overlapsX = z.left < k.right && z.right > k.left;
        const overlapsY = z.top < k.bottom && z.bottom > k.top;
        if (z.width && overlapsX && overlapsY) el.style.top = Math.round(z.bottom - m.top + 8) + 'px';
    }
}

function hideRevealLegend() {
    const el = document.getElementById('reveal-legend');
    if (el) el.remove();
}

function playGuessReveal({ actual, isCorrect, close = false, answerPin = 'answer', distanceKm, quick = false, onStart, onLand, onDone }) {
    const map = state.map;
    const guess = L.latLng(state.userGuess.lat, state.userGuess.lng);

    // Go the short way round the world (e.g. Japan to the USA across the Pacific)
    const shift = Math.round((guess.lng - actual.lng) / 360) * 360;
    const target = L.latLng(actual.lat, actual.lng + shift);

    screens.game.classList.add('revealing');
    if (state.geoJsonLayer) state.geoJsonLayer.resetStyle();

    // Let the camera pull back as far as it needs to; resetMapVisuals() undoes this
    map.stop();
    map.setMaxBounds(null);
    map.options.minZoom = 0;
    map.options.zoomSnap = 0;

    // Own pane, so drawing the line never repaints the country borders
    if (!map.getPane('reveal')) map.createPane('reveal').style.zIndex = 450;
    const layers = state.revealLayers = L.layerGroup().addTo(map);
    const renderer = L.svg({ pane: 'reveal', padding: 0.5 });

    // A battle draws its own layers (drawBattleLayers), so it has no origin or operators here
    const battle = state.isBattleMode;
    const names = battle ? [] : state.currentEquipment.origin.split(/\s*\/\s*/)
        .flatMap(c => COUNTRY_ALIASES[c] || [c]).map(n => n.toLowerCase());
    const originFeatures = [];
    const operatorFeatures = [];
    const operatorNames = new Set(battle ? [] : operatorCountries(state.currentEquipment).flatMap(mapNamesFor));
    if (state.geoJsonLayer) {
        state.geoJsonLayer.eachLayer(l => {
            const n = l.feature.properties.name.toLowerCase();
            if (names.includes(n)) originFeatures.push(l.feature);
            else if (operatorNames.has(n)) operatorFeatures.push(l.feature);
        });
    }

    // Keep both places clear of the top bar and of the result panel
    const size = map.getSize();
    const sidePanel = !quick && window.matchMedia(RESULT_SIDE_PANEL).matches;
    const view = {
        paddingTopLeft: [45, 105],
        paddingBottomRight: [
            sidePanel ? Math.min(440, size.x * 0.48) + 45 : 45,
            sidePanel ? 45 : size.y * (quick ? 0.35 : 0.58) + 25
        ],
        maxZoom: battle ? 8 : isCorrect ? 4 : 6
    };
    const bounds = L.latLngBounds([guess, target]);
    // A battle frames its whole area too (a pin inside it would otherwise give an empty frame)
    if (battle) state.currentEquipment.area.forEach(([lat, lng]) => bounds.extend([lat, lng + shift]));

    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const moveCamera = !(quick && isCorrect); // a quick hit is already in view
    const cameraMs = still || !moveCamera ? 0 : quick ? 450 : 900;
    const lineMs = still || isCorrect ? 0 : quick ? 450 : 900;
    const holdMs = quick ? 0 : 750;
    // A miss turns the pin red and shakes it (style.css: 150ms delay + 450ms shake)
    // before the line sets off. Normal rounds hold the camera until the shake is
    // over; daily rounds move it during the shake to keep the pace
    const shakeMs = still || isCorrect || close ? 0 : 600;
    let cameraDelay = quick ? 0 : shakeMs;
    let lineStart = Math.max(cameraDelay + cameraMs, shakeMs);

    // Optional opening view (Battle Guesser: every combatant), held before the usual camera move
    const overview = onStart ? onStart() : null;
    if (overview && overview.isValid()) {
        const overviewMs = still ? 0 : 1000;
        const overviewHold = 1800;
        const overviewView = { paddingTopLeft: [45, 105], paddingBottomRight: [45, 120], maxZoom: 6 };
        if (overviewMs) map.flyToBounds(overview, { ...overviewView, duration: overviewMs / 1000 });
        else map.fitBounds(overview, { ...overviewView, animate: false });
        cameraDelay = Math.max(cameraDelay, overviewMs + overviewHold);
        // On a wide map the close-up keeps clear of the map key, beside it. A phone has no
        // room for that, so the key, read during the overview, fades as the camera moves in
        const key = document.getElementById('reveal-legend');
        if (key && size.x >= 700) {
            const m = map.getContainer().getBoundingClientRect(), k = key.getBoundingClientRect();
            view.paddingTopLeft = [Math.round(k.right - m.left) + 20, 60];
        } else if (key) {
            setTimeout(() => key.classList.add('faded'), cameraDelay);
        }
        lineStart = Math.max(cameraDelay + cameraMs, shakeMs);
    }

    let line, label, landed = false, cameraTimer = 0;

    const setLine = progress => {
        if (!line) {
            line = L.polyline([], { pane: 'reveal', renderer, className: 'reveal-line', color: '#ffb020', weight: 3, dashArray: '2 9', lineCap: 'round', interactive: false, smoothFactor: 0 }).addTo(layers);
            label = L.marker(guess, { icon: L.divIcon({ className: 'reveal-distance', html: '<span></span>', iconSize: [0, 0] }), interactive: false, keyboard: false, zIndexOffset: 1000 }).addTo(layers);
        }
        // Interpolate on the flat map, so the line stays straight as it grows
        const merc = L.Projection.SphericalMercator;
        const a = merc.project(guess), b = merc.project(target);
        const at = t => merc.unproject(L.point(a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t));
        line.setLatLngs([guess, at(progress)]);
        label.setLatLng(at(progress / 2));
        label.getElement().firstChild.textContent = `${Math.round(distanceKm * progress).toLocaleString()} km`;
    };

    const land = () => {
        if (landed) return;
        landed = true;
        if (operatorFeatures.length) {
            ensureOperatorHatch();
            L.geoJSON({ type: 'FeatureCollection', features: operatorFeatures }, {
                pane: 'reveal',
                renderer,
                interactive: false,
                coordsToLatLng: c => L.latLng(c[1], c[0] + shift),
                style: { className: 'reveal-country reveal-operator', color: '#00ff88', weight: 1, opacity: 0.7, fillColor: 'url(#operator-hatch)', fillOpacity: 1 }
            }).addTo(layers).bringToBack();
            showRevealLegend(new Set(operatorFeatures.map(f => f.properties.name)).size);
        }
        if (originFeatures.length) {
            L.geoJSON({ type: 'FeatureCollection', features: originFeatures }, {
                pane: 'reveal',
                renderer,
                interactive: false,
                coordsToLatLng: c => L.latLng(c[1], c[0] + shift),
                style: { className: 'reveal-country', color: '#00ff88', weight: 2, fillColor: '#00ff88', fillOpacity: 0.3 }
            }).addTo(layers).bringToBack();
        }
        if (isCorrect) {
            state.marker.setIcon(mapPin('answer'));
        } else {
            setLine(1);
            // On a short line the label would cover the pins, so move it underneath
            const a = map.latLngToContainerPoint(guess), b = map.latLngToContainerPoint(target);
            if (a.distanceTo(b) < 130) {
                label.setLatLng(a.y > b.y ? guess : target);
                label.getElement().classList.add('below');
            }
            state.actualMarker = L.marker(target, { icon: mapPin(answerPin), interactive: false, zIndexOffset: 500 }).addTo(map);
        }
        if (onLand) onLand();
    };

    const reveal = state.reveal = {
        frame: 0,
        cancel() {
            cancelAnimationFrame(reveal.frame);
            clearTimeout(cameraTimer);
            if (state.reveal === reveal) state.reveal = null;
        },
        finish() {
            reveal.cancel();
            if (!landed) {
                if (moveCamera) map.fitBounds(bounds, { ...view, animate: false });
                land();
            }
            if (onDone) onDone();
        }
    };

    if (!isCorrect) state.marker.setIcon(mapPin(close ? 'close' : 'wrong'));

    if (moveCamera) {
        const frame = () => {
            if (cameraMs) map.flyToBounds(bounds, { ...view, duration: cameraMs / 1000 });
            else map.fitBounds(bounds, { ...view, animate: false });
        };
        if (cameraDelay) cameraTimer = setTimeout(frame, cameraDelay);
        else frame();
    }

    let start = null;
    const step = now => {
        if (start === null) start = now;
        const t = now - start - lineStart;
        if (t >= lineMs) land();
        else if (t > 0) {
            const p = t / lineMs;
            setLine(p < 0.5 ? 2 * p * p : 1 - 2 * (1 - p) * (1 - p)); // ease in and out
        }
        if (t >= lineMs + holdMs) reveal.finish();
        else reveal.frame = requestAnimationFrame(step);
    };
    reveal.frame = requestAnimationFrame(step);
}

function generateBonusChoices() {
    const shuffle = questionShuffler('name');
    const correctName = state.currentEquipment.name;
    const currentType = state.currentEquipment.type;

    // Wrong answers: same type first, then the same broad category, then anything,
    // so rare types aren't given away by unrelated choices
    const category = categoryOfType(currentType);
    const closeness = eq => eq.type === currentType ? 0
        : category && equipmentMatchesCategory(eq, category) ? 1 : 2;
    const wrongAnswers = shuffle(equipmentData.filter(eq => eq.name !== correctName))
        .sort((a, b) => closeness(a) - closeness(b))
        .slice(0, 3)
        .map(eq => eq.name);

    // Combine and shuffle all 4 options
    const allChoices = shuffle([correctName, ...wrongAnswers]);

    // Clear existing choices
    dom.bonus.choices.innerHTML = '';

    // Create buttons for each choice
    allChoices.forEach(name => {
        const btn = document.createElement('button');
        btn.className = 'bonus-choice-btn';
        btn.textContent = name;
        btn.addEventListener('click', () => handleBonusChoice(btn, name, correctName));
        dom.bonus.choices.appendChild(btn);
    });
}

function handleBonusChoice(clickedBtn, selectedName, correctName) {
    if (state.bonusSubmitted) return;

    state.bonusSubmitted = true;
    dom.bonus.section.classList.add('disabled');
    if (state.currentRoundResult) state.currentRoundResult.bonusAnswered = true;

    const isCorrect = selectedName === correctName;

    // Highlight correct and incorrect answers
    const allBtns = dom.bonus.choices.querySelectorAll('.bonus-choice-btn');
    allBtns.forEach(btn => {
        if (btn.textContent === correctName) {
            btn.classList.add('correct');
        } else if (btn === clickedBtn && !isCorrect) {
            btn.classList.add('incorrect');
        }
    });

    if (isCorrect) {
        playBonusCorrectSound();
        const bonusPoints = state.isHardMode ? 2500 : 5000;
        state.score += bonusPoints;
        dom.score.textContent = state.score;
        dom.bonus.result.textContent = `CORRECT! +${bonusPoints} bonus points!`;
        dom.bonus.result.className = 'bonus-result correct';

        // Update current round result with bonus
        if (state.currentRoundResult) {
            state.currentRoundResult.bonusCorrect = true;
            state.currentRoundResult.bonusPoints = bonusPoints;
            state.currentRoundResult.totalPoints += bonusPoints;
        }
    } else {
        playBonusIncorrectSound();
        dom.bonus.result.textContent = `INCORRECT! It was: ${correctName}`;
        dom.bonus.result.className = 'bonus-result incorrect';
    }

    // In Hard Mode: show trivia question next. In Normal Mode: show equipment profile.
    if (state.isHardMode) {
        // Don't save round result yet — trivia may still add points
        saveRankedRound(state.currentRoundResult, { named: true });
        state.roundTimeout = setTimeout(() => showTriviaQuestion(), 600);
    } else {
        // Save the round result now (Normal Mode — no trivia phase)
        if (state.currentRoundResult) {
            state.roundResults.push({ ...state.currentRoundResult });
            saveRankedRound(state.currentRoundResult, { done: true });
            state.currentRoundResult = null;
        }
        showEquipmentSummary();
    }
}

// ── Hard Mode Trivia ──────────────────────────────────────────────────────

// Build a trivia question auto-generated from equipment data fields.
// Returns { questionText, correctAnswer, choices: [string x4] }  or null.
function generateTriviaQuestion(equipment) {
    const shuffle = questionShuffler('trivia');
    const pool = [];  // candidate question-builders

    // 1. "Which country does NOT operate this equipment?"
    if (equipment.users && equipment.users.length >= 2) {
        pool.push(() => {
            // Reject aggregate/bulk entries like "100+ countries worldwide", "40+ countries", etc.
            // These are not real individual country names and make nonsensical answer choices.
            function isRealCountry(name) {
                return !/\d/.test(name) && !/\+/.test(name) && !/countries|nations|worldwide/i.test(name);
            }

            // Canonicalise country-name variants so the SAME country spelled two ways
            // (e.g. "UK"/"United Kingdom", "UAE"/"United Arab Emirates") is never treated
            // as two different countries. Without this the "does NOT operate" answer could
            // be a variant of a country that actually DOES operate the equipment.
            const COUNTRY_ALIASES = {
                'uk': 'United Kingdom',
                'u.k.': 'United Kingdom',
                'great britain': 'United Kingdom',
                'uae': 'United Arab Emirates',
                'u.a.e.': 'United Arab Emirates',
                'usa': 'United States',
                'u.s.': 'United States',
                'us': 'United States',
                'united states navy': 'United States',
                'republic of korea': 'South Korea',
                'rok': 'South Korea'
            };
            function canonCountry(name) {
                return COUNTRY_ALIASES[name.toLowerCase().trim()] || name;
            }

            // Wrong answers = actual named users of this equipment (pick up to 3, no aggregates).
            // Deduplicate by canonical name so two spellings of one country can't both appear.
            const seenWrong = new Set();
            const namedUsers = equipment.users.filter(u => {
                if (!isRealCountry(u)) return false;
                const c = canonCountry(u);
                if (seenWrong.has(c)) return false;
                seenWrong.add(c);
                return true;
            });
            if (namedUsers.length < 1) return null;
            const wrongAnswers = shuffle([...namedUsers])
                .slice(0, 3);

            // Correct answer = a genuine non-user country (compared on canonical names so a
            // variant of an actual operator is never offered as the "doesn't operate" answer).
            const allUsers = new Set(equipment.users.map(canonCountry));
            const nonUsers = equipmentData
                .flatMap(eq => (eq.users || []).map(u => ({ name: canonCountry(u), key: `${eq.name}|${u}` })))
                .filter(u => !allUsers.has(u.name) && isRealCountry(u.name));
            if (nonUsers.length === 0) return null;
            const correctAnswer = shuffle(nonUsers, u => u.key)[0].name;

            // Need at least 1 wrong answer to make a valid question (correct + up to 3 wrongs)
            if (wrongAnswers.length < 1) return null;

            return {
                questionText: 'Which of these countries does NOT operate this equipment?',
                correctAnswer,
                choices: shuffle([correctAnswer, ...wrongAnswers])
            };
        });
    }


    // 2. Speed question — label varies by unit type (vehicle speed vs rate of fire)
    if (equipment.specs && equipment.specs.speed) {
        pool.push(() => {
            const correctAnswer = equipment.specs.speed;

            // Skip if the speed value is non-informative (N/A, Static, TBD, etc.)
            if (/^(n\/a|static|tbd|unknown|-|n\.a\.)$/i.test(correctAnswer.trim())) return null;
            // Sources disagree on unconfirmed, estimated or claimed speeds, so never quiz players on them
            if (/unconfirmed|estimated|claimed/i.test(correctAnswer)) return null;

            // Classify the unit so we only compare like-for-like
            const isRateOfFire = /rounds|rpm|rds|cyclic|burst/i.test(correctAnswer);
            const isMach       = /mach/i.test(correctAnswer);
            const isKnots      = /knots?/i.test(correctAnswer);
            // Anything else (km/h, mph) = ground/vehicle speed

            // Helper: true if speedStr belongs to the same measurement category
            //         AND is a meaningful value (not N/A / Static / etc.)
            function isUsableAlternative(speedStr) {
                if (!speedStr || /unconfirmed|estimated|claimed/i.test(speedStr)) return false;
                if (/^(n\/a|static|tbd|unknown|-|n\.a\.)$/i.test(speedStr.trim())) return false;
                const rof  = /rounds|rpm|rds|cyclic|burst/i.test(speedStr);
                const mach = /mach/i.test(speedStr);
                const knot = /knots?/i.test(speedStr);
                if (isRateOfFire) return rof;
                if (isMach)       return mach;
                if (isKnots)      return knot;
                // vehicle speed: must NOT be rof/mach/knots and must contain a digit
                return !rof && !mach && !knot && /\d/.test(speedStr);
            }

            const questionText = isRateOfFire
                ? 'What is the rate of fire of this equipment?'
                : isMach
                    ? 'What is the maximum speed of this equipment?'
                    : 'What is the top speed of this equipment?';

            // For km/h ground speeds, bracket candidates to the same speed range
            // (sub-200 km/h vs 200+ km/h) so a slow APC is never paired with a jet speed.
            function extractKmh(speedStr) {
                if (!speedStr) return null;
                const m = speedStr.match(/(\d[\d,]*)/);
                return m ? parseFloat(m[1].replace(/,/g, '')) : null;
            }
            const isVehicleKmh = !isRateOfFire && !isMach && !isKnots;
            const correctKmh = isVehicleKmh ? extractKmh(correctAnswer) : null;
            const SPEED_BRACKET_THRESHOLD = 200; // km/h — below this = slow, above = fast

            // Collapse speed strings that DISPLAY the same value differently so two
            // visually-near-identical options can never both appear, e.g.
            //   "Mach 2" / "Mach 2.0" / "Mach 2+"        -> mach:2
            //   "30 knots" / "30+ knots" / "30 knots (submerged)" -> knots:30
            // Genuinely different values (Mach 2 vs 2.25, 59 vs 60 km/h) stay distinct.
            function speedKey(speedStr) {
                const s = speedStr.toLowerCase().replace(/,/g, '').replace(/\s+/g, ' ').trim();
                let m;
                if ((m = s.match(/mach\s*([\d.]+)/)))                 return 'mach:' + parseFloat(m[1]);
                if ((m = s.match(/([\d.]+)\s*\+?\s*knots?/)))         return 'knots:' + parseFloat(m[1]);
                if ((m = s.match(/([\d.]+)\s*(?:rounds|rpm|rds)/)))   return 'rof:' + parseFloat(m[1]);
                // Linear speed with an explicit unit: keep the unit so 200 m/s ≠ 200 km/h
                if ((m = s.match(/([\d.]+)\s*(km\/h|mph|m\/s)/)))     return 'spd:' + parseFloat(m[1]) + ':' + m[2];
                return s; // fallback: normalised string (original exact-ish behaviour)
            }

            // Draw wrong answers from equipment with a usable speed in the same category
            // AND (for km/h speeds) within the same speed bracket as the correct answer.
            // Greedily collect unique speed *keys* to prevent duplicate/near-duplicate buttons.
            const seenSpeeds = new Set([speedKey(correctAnswer)]);
            const others = [];
            const speedCandidates = shuffle(equipmentData
                .filter(eq => {
                    if (eq.name === equipment.name) return false;
                    if (!eq.specs || !eq.specs.speed) return false;
                    if (eq.specs.speed === correctAnswer) return false;
                    if (!isUsableAlternative(eq.specs.speed)) return false;
                    // Apply bracket filter only for km/h vehicle speeds
                    if (isVehicleKmh && correctKmh !== null) {
                        const altKmh = extractKmh(eq.specs.speed);
                        if (altKmh === null) return false;
                        const correctFast = correctKmh >= SPEED_BRACKET_THRESHOLD;
                        const altFast    = altKmh    >= SPEED_BRACKET_THRESHOLD;
                        if (correctFast !== altFast) return false;
                    }
                    return true;
                }));
            for (const eq of speedCandidates) {
                if (others.length >= 3) break;
                const sKey = speedKey(eq.specs.speed);
                if (!seenSpeeds.has(sKey)) {
                    seenSpeeds.add(sKey);
                    others.push(eq.specs.speed);
                }
            }

            if (others.length < 3) return null;
            return {
                questionText,
                correctAnswer,
                choices: shuffle([correctAnswer, ...others])
            };
        });
    }

    // 3. "What is the primary armament?"
    if (equipment.specs && equipment.specs.armament) {
        pool.push(() => {
            const correctAnswer = equipment.specs.armament;

            // Normalise an armament string to its first meaningful token so we can
            // detect near-duplicates (e.g. "5.56x45mm NATO" vs "5.56×45mm NATO").
            function normaliseArmament(str) {
                return str
                    .toLowerCase()
                    .replace(/[×x]/g, 'x')   // unify × and x
                    .replace(/\s+/g, ' ')
                    .trim();
            }

            // Extract a "key token" that captures the *essential identity* of an
            // armament so visually-similar options (e.g. "5.56x45mm NATO" vs
            // "5.56x45mm" vs "5.56×45mm NATO") collapse to the SAME key and can
            // never both appear as answer choices.
            function keyToken(str) {
                const norm = normaliseArmament(str); // already lowercases and unifies ×→x

                // 1. Imperial named cartridges: ".50 BMG", ".338 Lapua", ".300 Win".
                //    (Checked first so ".50 BMG (12.7x99mm)" keys the same as ".50 BMG".)
                //    Requires a word boundary after 2–3 digits, so metric like
                //    "5.56x45mm" (".56x…") is NOT caught here.
                let m = norm.match(/\.(\d{2,3})\b/);
                if (m) return 'cal:.' + m[1];

                // 2. Metric cartridge "boreXcaseMM" with NO spaces, e.g. 5.56x45mm,
                //    7.62x51mm, 9x19mm. The no-space + trailing "mm" guard prevents
                //    quantity prefixes like "2x 30mm" (which have a space) matching.
                m = norm.match(/(\d+(?:\.\d+)?)x(\d+)mm/);
                if (m) return 'cal:' + m[1] + 'x' + m[2];

                // 3. Shotgun gauge, e.g. "12 gauge".
                m = norm.match(/(\d+)\s*gauge/);
                if (m) return 'gauge:' + m[1];

                // 4. Leading large-calibre gun bore (tanks/artillery/autocannon):
                //    "120mm…", "30mm…", "155mm…". Collapses "120mm M256" and
                //    "120mm L/55" to one key so two 120mm options can't co-appear.
                m = norm.match(/^(\d+(?:\.\d+)?)\s*mm\b/);
                if (m) return 'mm:' + m[1];

                // 5. Fallback: first comma/slash-separated chunk (original behaviour).
                return norm.split(/[,/]/)[0].trim();
            }

            const correctKey = keyToken(correctAnswer);

            // Skip N/A or clearly meaningless armament values
            if (/^(n\/a|none|unarmed|static|tbd|unknown|-)/i.test(correctAnswer.trim())) return null;

            // Draw candidates from ALL equipment (not just same type) so there
            // is a wide pool of visually distinct options.
            const candidates = shuffle(equipmentData
                .filter(eq =>
                    eq.name !== equipment.name &&
                    eq.specs && eq.specs.armament &&
                    normaliseArmament(eq.specs.armament) !== normaliseArmament(correctAnswer) &&
                    !/^(n\/a|none|unarmed|static|tbd|unknown|-)/i.test(eq.specs.armament.trim())
                ));

            // Greedily pick 3 distractors, each with a key token different from
            // the correct answer AND from every already-chosen distractor.
            const chosenKeys = new Set([correctKey]);
            const others = [];
            for (const eq of candidates) {
                if (others.length >= 3) break;
                const tok = keyToken(eq.specs.armament);
                if (!chosenKeys.has(tok)) {
                    chosenKeys.add(tok);
                    others.push(eq.specs.armament);
                }
            }

            if (others.length < 3) return null;
            return {
                questionText: 'What is the primary armament of this equipment?',
                correctAnswer,
                choices: shuffle([correctAnswer, ...others])
            };
        });
    }

    // 4. "When did this equipment enter service?"
    // Estimated service dates are not firm enough to quiz on
    if (equipment.inService && !equipment.inServiceEstimated && !equipment.notInService) {
        pool.push(() => {
            const correctAnswer = equipment.inService;
            // Greedily collect unique inService years to prevent duplicate answer buttons
            // (many equipment entries can share the same service-entry year).
            const seenYears = new Set([correctAnswer]);
            const others = [];
            const yearCandidates = shuffle(equipmentData
                .filter(eq => eq.name !== equipment.name && eq.inService && eq.inService !== correctAnswer));
            for (const eq of yearCandidates) {
                if (others.length >= 3) break;
                if (!seenYears.has(eq.inService)) {
                    seenYears.add(eq.inService);
                    others.push(eq.inService);
                }
            }
            if (others.length < 3) return null;
            return {
                questionText: 'When did this equipment enter service?',
                correctAnswer,
                choices: shuffle([correctAnswer, ...others])
            };
        });
    }

    // Shuffle the candidate pool and return the first one that succeeds
    const shuffledPool = shuffle(pool, (_, i) => i);
    for (const builder of shuffledPool) {
        const result = builder();
        if (result) return result;
    }
    return null;
}

function showTriviaQuestion() {
    const question = generateTriviaQuestion(state.currentEquipment);
    if (!question) {
        // No viable question — skip straight to equipment profile
        if (state.currentRoundResult) {
            state.roundResults.push({ ...state.currentRoundResult });
            saveRankedRound(state.currentRoundResult, { done: true });
            state.currentRoundResult = null;
        }
        showEquipmentSummary();
        return;
    }

    state.currentTriviaQuestion = question;
    state.triviaSubmitted = false;

    // Populate question text
    dom.trivia.questionText.textContent = question.questionText;

    // Build choice buttons
    dom.trivia.choices.innerHTML = '';
    question.choices.forEach(choice => {
        const btn = document.createElement('button');
        btn.className = 'bonus-choice-btn';
        btn.textContent = choice;
        btn.addEventListener('click', () => handleTriviaChoice(btn, choice, question.correctAnswer));
        dom.trivia.choices.appendChild(btn);
    });

    dom.trivia.result.textContent = '';
    dom.trivia.result.className = 'bonus-result';

    // Reveal the trivia section
    dom.trivia.section.classList.remove('hidden');
    dom.trivia.section.classList.remove('disabled');
    scrollResultTo(dom.trivia.section);
}

// The result panel leaves room for the map, so bring each new section into view
function scrollResultTo(section) {
    const panel = screens.result.querySelector('.result-panel');
    const top = section.getBoundingClientRect().top - panel.getBoundingClientRect().top + panel.scrollTop - 12;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    panel.scrollTo({ top, behavior: still ? 'auto' : 'smooth' });
}

function handleTriviaChoice(clickedBtn, selectedAnswer, correctAnswer) {
    if (state.triviaSubmitted) return;

    state.triviaSubmitted = true;
    dom.trivia.section.classList.add('disabled');

    const isCorrect = selectedAnswer === correctAnswer;

    // Highlight correct / incorrect buttons
    const allBtns = dom.trivia.choices.querySelectorAll('.bonus-choice-btn');
    allBtns.forEach(btn => {
        if (btn.textContent === correctAnswer) {
            btn.classList.add('correct');
        } else if (btn === clickedBtn && !isCorrect) {
            btn.classList.add('incorrect');
        }
    });

    if (isCorrect) {
        playBonusCorrectSound();
        const triviaPoints = 2500;
        state.score += triviaPoints;
        dom.score.textContent = state.score;
        dom.trivia.result.textContent = `CORRECT! +${triviaPoints} bonus points!`;
        dom.trivia.result.className = 'bonus-result correct';

        if (state.currentRoundResult) {
            state.currentRoundResult.triviaCorrect = true;
            state.currentRoundResult.triviaPoints = triviaPoints;
            state.currentRoundResult.totalPoints += triviaPoints;
        }
    } else {
        playBonusIncorrectSound();
        dom.trivia.result.textContent = `INCORRECT! Answer: ${correctAnswer}`;
        dom.trivia.result.className = 'bonus-result incorrect';
    }

    // Now save the round result and show the equipment profile
    if (state.currentRoundResult) {
        state.roundResults.push({ ...state.currentRoundResult });
        saveRankedRound(state.currentRoundResult, { done: true });
        state.currentRoundResult = null;
    }
    showEquipmentSummary();
}

function showEquipmentSummary() {
    const equipment = state.currentEquipment;

    // Populate fact (if available)
    const factElement = document.getElementById('fact-text');
    const factContainer = document.getElementById('equipment-fact');
    if (equipment.fact) {
        factElement.textContent = equipment.fact;
        factContainer.style.display = 'flex';
    } else {
        factContainer.style.display = 'none';
    }

    // Populate summary fields - query elements fresh each time to avoid stale references
    // (setupResultPageNavigation uses cloneNode which disconnects cached element references)
    const summaryYear = document.getElementById('summary-year');
    const summaryStatus = document.getElementById('summary-status');
    const summaryUsers = document.getElementById('summary-users');
    if (summaryYear) summaryYear.textContent = serviceText(equipment);
    if (summaryStatus) summaryStatus.textContent = equipment.status;
    renderOperators(summaryUsers, equipment.users);

    // Populate detailed specs
    document.getElementById('summary-speed').textContent = equipment.specs.speed || '-';
    document.getElementById('summary-armament').textContent = equipment.specs.armament || '-';

    // Get range info with appropriate label
    const rangeInfo = getRangeInfo(equipment.specs);
    document.getElementById('summary-range').textContent = rangeInfo.value;
    document.getElementById('summary-range-label').textContent = rangeInfo.label + ':';

    // Populate image credit if available (support both imageCredits array and imageCredit singular)
    const creditElement = document.getElementById('summary-image-credit');
    let creditData = null;
    if (equipment.imageCredits && Array.isArray(equipment.imageCredits)) {
        creditData = equipment.imageCredits[state.currentImageIndex || 0] || null;
    } else if (equipment.imageCredit) {
        creditData = equipment.imageCredit;
    }

    if (creditData) {
        if (typeof creditData === 'string') {
            creditElement.textContent = creditData;
        } else {
            // Handle object format: { author, source, license, url }
            const creditText = `Photo: ${creditData.author} / ${creditData.source} / ${creditData.license}${creditData.modified ? ' — ' + creditData.modified : ''}`;
            if (creditData.url) {
                creditElement.innerHTML = `<a href="${creditData.url}" target="_blank" rel="noopener">${creditText}</a>`;
            } else {
                creditElement.textContent = creditText;
            }
        }
    } else {
        creditElement.textContent = '';
    }

    // Populate recognition features and set up navigation
    populateResultRecognitionFeatures(equipment);
    setupResultPageNavigation();

    // Show the summary section with a slight delay for effect
    setTimeout(() => {
        dom.summary.section.classList.remove('hidden');
        // Update container height AFTER section is visible (offsetHeight is 0 when hidden)
        setTimeout(() => updateResultHeight(0), 50);

        // Leave time to read whether the answer was right, then move on to the
        // profile, unless the player has already scrolled or gone to the next round
        const panel = screens.result.querySelector('.result-panel');
        const scrolled = panel.scrollTop;
        setTimeout(() => {
            if (state.currentEquipment === equipment && panel.scrollTop === scrolled
                && !screens.result.classList.contains('hidden')) scrollResultTo(dom.summary.section);
        }, 1200);
    }, 300);
}

// Result Screen Page Navigation State
let currentResultPage = 0;

// Populate recognition features in result screen
function populateResultRecognitionFeatures(equipment) {
    const pageNav = document.getElementById('result-page-nav');
    const recognitionPage = document.getElementById('result-page-recognition');

    if (equipment.recognitionFeatures) {
        // Determine if using WHAT (Tanks), WEFT (Aircraft), or REFT (Helicopters)
        const features = equipment.recognitionFeatures;
        let labels = [];
        let values = [];

        if (features.rotors) {
            // REFT Format (Helicopters)
            labels = ["R - ROTORS:", "E - ENGINE:", "F - FUSELAGE:", "T - TAIL:"];
            values = [features.rotors, features.engine, features.fuselage, features.tail];
        } else if (features.seeker || features.propulsion) {
            // Missile Format — MUST precede WEFT because missiles also carry a 'wings' key
            labels = ["B - BODY/AIRFRAME:", "W - WINGS/FINS:", "S - SEEKER:", "P - PROPULSION:"];
            values = [features.body, features.wings, features.seeker, features.propulsion];
        } else if (features.configuration || features.handguard) {
            // Small Arms Format (rifles, SMGs, etc.)
            labels = ["C - CONFIGURATION:", "H - HANDGUARD:", "O - OPTICS:", "M - MAGAZINE:"];
            values = [features.configuration, features.handguard, features.optics, features.magazine];
        } else if (features.wings) {
            // WEFT Format (Fixed-Wing Aircraft)
            labels = ["W - WINGS:", "E - ENGINE:", "F - FUSELAGE:", "T - TAIL:"];
            values = [features.wings, features.engine, features.fuselage, features.tail];
        } else if (features.size || features.masts) {
            // SMASH Format (Naval Vessels)
            labels = ["S - SIZE/SHAPE:", "M - MASTS:", "A - ARMAMENT:", "S - SUPERSTRUCTURE:", "H - HULL:"];
            values = [features.size, features.masts, features.armament, features.superstructure, features.hull];
        } else if (features.design || features.tube) {
            // MANPADS Format (shoulder-fired air-defence missiles)
            labels = ["D - DESIGN:", "T - TUBE:", "S - SIGHT:"];
            values = [features.design, features.tube, features.sight];
        } else {
            // WHAT Format (Tanks/Vehicles) - Default
            labels = ["W - WHEELS:", "H - HULL:", "A - ARMAMENT:", "T - TURRET:"];
            values = [features.wheels, features.hull, features.armament, features.turret];
        }

        // Set the recognition-panel heading to match the equipment class
        let recogTitle = 'VEHICLE RECOGNITION FEATURES';
        if (features.configuration || features.handguard) {
            recogTitle = 'WEAPON RECOGNITION FEATURES';
        } else if (features.seeker || features.propulsion) {
            recogTitle = 'MISSILE RECOGNITION FEATURES';
        } else if (features.design || features.tube) {
            recogTitle = 'WEAPON RECOGNITION FEATURES';
        }
        const resultTitleEl = document.getElementById('result-recognition-title');
        if (resultTitleEl) resultTitleEl.textContent = recogTitle;

        // Populate fields dynamically (SMASH has 5, MANPADS has 3, others have 4)
        const item4 = document.getElementById('result-recognition-item-4');
        const item5 = document.getElementById('result-recognition-item-5');
        for (let i = 0; i < labels.length; i++) {
            const labelElement = document.getElementById(`result-recognition-label-${i + 1}`);
            const valueElement = document.getElementById(`result-recognition-value-${i + 1}`);
            if (labelElement && valueElement) {
                labelElement.textContent = labels[i];
                valueElement.textContent = values[i] || '-';
            }
        }
        // Show/hide the 4th and 5th slots based on how many fields this format has
        if (item4) item4.style.display = labels.length >= 4 ? 'flex' : 'none';
        if (item5) item5.style.display = labels.length >= 5 ? 'flex' : 'none';

        // Show navigation and recognition page
        if (pageNav) pageNav.classList.add('visible');
        if (recognitionPage) recognitionPage.style.display = 'block';
    } else {
        // Hide navigation and recognition page
        if (pageNav) pageNav.classList.remove('visible');
        if (recognitionPage) recognitionPage.style.display = 'none';
    }

    // Reset to first page
    currentResultPage = 0;
    const pagesContainer = document.getElementById('result-pages-container');
    if (pagesContainer) {
        pagesContainer.scrollTo({ left: 0, behavior: 'auto' });
    }
    updateResultPageIndicators();

    // Note: height update is deferred to showEquipmentSummary after section is visible
}

// Setup navigation for result screen pages
function setupResultPageNavigation() {
    const prevBtn = document.getElementById('result-page-nav-prev');
    const nextBtn = document.getElementById('result-page-nav-next');
    const pagesContainer = document.getElementById('result-pages-container');

    // Remove any existing listeners by cloning and replacing
    if (prevBtn) {
        const newPrevBtn = prevBtn.cloneNode(true);
        prevBtn.parentNode.replaceChild(newPrevBtn, prevBtn);
        newPrevBtn.addEventListener('click', () => navigateResultPage(-1));
    }

    if (nextBtn) {
        const newNextBtn = nextBtn.cloneNode(true);
        nextBtn.parentNode.replaceChild(newNextBtn, nextBtn);
        newNextBtn.addEventListener('click', () => navigateResultPage(1));
    }

    // Dot click navigation
    const dots = document.querySelectorAll('#result-page-nav .page-dot');
    dots.forEach((dot, index) => {
        const newDot = dot.cloneNode(true);
        dot.parentNode.replaceChild(newDot, dot);
        newDot.addEventListener('click', () => goToResultPage(index));
    });

    // Swipe detection on pages container. Attached once: the panel is kept,
    // not cloned each round, so its size watcher stays attached
    if (pagesContainer && !pagesContainer.dataset.swipeBound) {
        pagesContainer.dataset.swipeBound = '1';
        pagesContainer.addEventListener('scroll', handleResultPageScroll);
    }

    // Initialize indicators
    updateResultPageIndicators();
}

function navigateResultPage(direction) {
    const newPage = currentResultPage + direction;
    if (newPage >= 0 && newPage <= 1) {
        goToResultPage(newPage);
    }
}

function goToResultPage(pageIndex) {
    const pagesContainer = document.getElementById('result-pages-container');
    if (pagesContainer) {
        const pageWidth = pagesContainer.offsetWidth;
        pagesContainer.scrollTo({
            left: pageWidth * pageIndex,
            behavior: 'smooth'
        });
        currentResultPage = pageIndex;
        updateResultPageIndicators();
        updateResultHeight(pageIndex);
    }
}

// The swipeable panels (equipment profile in-game and in the Practice Hub)
// are as tall as the page on show. A one-off measurement went stale whenever
// the text reflowed after it (web font arriving, panel still settling, photo
// credit or "show more" changing), leaving a big empty gap or clipping. So
// each page is watched, and the panel follows the page on show.
function fitPagedPanel(container, pageSelector, pageIndex) {
    if (!container) return;
    const pages = container.querySelectorAll(pageSelector);
    const page = pages[pageIndex] || pages[0];
    if (!page) return;
    const height = page.offsetHeight; // 0 while the panel is hidden: keep the last value
    if (height > 0) container.style.height = height + 'px';
}

function watchPagedPanel(containerId, pageSelector, getPage) {
    const container = document.getElementById(containerId);
    if (!container || typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(() => fitPagedPanel(container, pageSelector, getPage()));
    container.querySelectorAll(pageSelector).forEach(page => observer.observe(page));
}

function updateResultHeight(pageIndex) {
    fitPagedPanel(document.getElementById('result-pages-container'), '.result-page', pageIndex);
}

function handleResultPageScroll() {
    const pagesContainer = document.getElementById('result-pages-container');
    if (pagesContainer) {
        const pageWidth = pagesContainer.offsetWidth;
        const scrollPosition = pagesContainer.scrollLeft;
        const newPage = Math.round(scrollPosition / pageWidth);
        if (newPage !== currentResultPage) {
            currentResultPage = newPage;
            updateResultPageIndicators();
            updateResultHeight(newPage);
        }
    }
}

function updateResultPageIndicators() {
    const dots = document.querySelectorAll('#result-page-nav .page-dot');
    const prevBtn = document.getElementById('result-page-nav-prev');
    const nextBtn = document.getElementById('result-page-nav-next');

    dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentResultPage);
    });

    if (prevBtn) prevBtn.disabled = currentResultPage === 0;
    if (nextBtn) nextBtn.disabled = currentResultPage === 1;
}


function nextRound() {
    clearTimeout(state.roundTimeout);
    // The ID question can be skipped: the round still counts, as a missed ID
    if (state.currentRoundResult) {
        state.roundResults.push({ ...state.currentRoundResult });
        saveRankedRound(state.currentRoundResult, { done: true });
        state.currentRoundResult = null;
    }

    if (state.isLastStand ? state.lives <= 0 : state.round >= state.maxRounds) {
        endGame();
    } else {
        state.round++;
        switchScreen('game');
        loadRound();

        requestAnimationFrame(() => {
            state.map.invalidateSize();
        });
    }
}

// Performance Rating Quotes - each rating can have multiple quotes for variety
const PERFORMANCE_QUOTES = {
    OUTSTANDING: [
        { text: '"Veni, Vidi, Vici." (I came, I saw, I conquered.)', author: 'Julius Caesar' },
        { text: '"Victory belongs to the most persevering."', author: 'Napoleon Bonaparte' },
        { text: '"There is no substitute for victory."', author: 'General Douglas MacArthur' },
        { text: '"It\'s hard to be humble when you\'re as great as I am."', author: 'Muhammad Ali' },
        { text: '"Success is a science; if you have the conditions, you get the result."', author: 'Oscar Wilde' },
        { text: '"I have nothing to declare except my genius."', author: 'Oscar Wilde' },
        { text: '"Far better it is to dare mighty things, to win glorious triumphs… than to rank with those poor spirits who neither enjoy nor suffer much."', author: 'Theodore Roosevelt' },
        { text: '"Victorious warriors win first and then go to war."', author: 'Sun Tzu' },
        { text: '"Excellence is never an accident."', author: 'Aristotle' },
        { text: '"To improve is to change; to be perfect is to change often."', author: 'Winston Churchill' },
        { text: '"The superior man is modest in his speech, but exceeds in his actions."', author: 'Confucius' },
        { text: '"The general who wins a battle makes many calculations in his temple before the battle is fought."', author: 'Sun Tzu, The Art of War, Ch. 1 (trans. Lionel Giles, 1910)' },
        { text: '"The nation that will insist on drawing a broad line of demarcation between the fighting man and the thinking man is liable to find its fighting done by fools and its thinking done by cowards."', author: 'Sir William Francis Butler (Charles George Gordon, 1889)' },
        { text: '"The courage of a soldier is heightened by his knowledge of his profession."', author: 'Vegetius, De Re Militari, Book I' },
        { text: '"Victory in war does not depend entirely upon numbers or mere courage; only skill and discipline will insure it."', author: 'Vegetius, De Re Militari, Book I, Ch. 1' },
        { text: '"Experience is the teacher of all things."', author: 'Julius Caesar, De Bello Civili, Book II, Ch. 8' },
        { text: '"Know ye not that the end and object of conquest is to avoid doing the same thing as the conquered?"', author: 'Alexander the Great, as recorded by Plutarch (Life of Alexander, Ch. 40.2)' }
    ],
    COMMENDABLE: [
        { text: '"Therefore, he who desires peace, let him prepare for war."', author: 'Vegetius (Epitoma Rei Militaris, Book 3)' },
        { text: '"Never in the field of human conflict was so much owed by so many to so few."', author: 'Winston Churchill (House of Commons, 20 August 1940)' },
        { text: '"Duty, Honour, Country: Those three hallowed words reverently dictate what you ought to be, what you can be, what you will be."', author: 'General Douglas MacArthur (Address to West Point, 12 May 1962)' },
        { text: '"All the business of war, and indeed all the business of life, is to endeavour to find out what you don\'t know by what you do; that\'s what I called \'guessing what was at the other side of the hill\'."', author: 'Duke of Wellington (The Croker Papers, 1885)' },
        { text: '"But life is warfare, and a sojourn in a foreign land; and after-fame is oblivion."', author: 'Marcus Aurelius (Meditations, 2.17)' },
        { text: '"We rely, not on secret weapons, but on our own real courage and loyalty."', author: 'Pericles (Funeral Oration, via Thucydides, Book 2)' },
        { text: '"War is not an affair of chance; a great deal of knowledge, study, and meditation is necessary to conduct it well."', author: 'Frederick the Great (Instructions for his Generals, 1747)' },
        { text: '"Waste no more time arguing what a good man should be. Be one."', author: 'Marcus Aurelius (Meditations, 10.16)' },
        { text: '"No captain can do very wrong if he places his ship alongside that of the enemy."', author: 'Admiral Lord Nelson (Dispatches and Letters of Lord Nelson)' },
        { text: '"War is cruelty, and you cannot refine it."', author: 'General William T. Sherman (Letter to the Mayor of Atlanta, September 1864)' },
        { text: '"In war there is but one favorable moment; the great art is to seize it."', author: 'Attributed to Napoleon Bonaparte (Napoleon\'s Maxims)' },
        { text: '"Both are equally deserters from their post: the man who runs from fear, and the one who yields to anger."', author: 'Marcus Aurelius (Meditations, 11.9)' },
        { text: '"The strong do what they can and the weak suffer what they must."', author: 'Thucydides, History of the Peloponnesian War (Melian Dialogue, Book 5)' },
        { text: '"I came through and I shall return."', author: 'General Douglas MacArthur (Adelaide, Australia, 20 March 1942)' },
        { text: '"Among the Americans serving on Iwo island, uncommon valor was a common virtue."', author: 'Fleet Admiral Chester W. Nimitz (1945)' },
        { text: '"In a man-to-man fight, the winner is he who has one more round in his magazine."', author: 'Field Marshal Erwin Rommel (Infantry Attacks, 1937)' },
        { text: '"My centre is giving way, my right is retreating, situation excellent, I am attacking."', author: 'Attributed to Marshal Ferdinand Foch (First Battle of the Marne, 1914)' },
        { text: '"Boldness becomes rarer the higher the rank."', author: 'Carl von Clausewitz (On War, Book 3, Ch. 6)' }
    ],
    SATISFACTORY: [
        { text: '"The art of war is simple enough. Find out where your enemy is. Get at him as soon as you can. Strike him as hard as you can, and keep moving on."', author: 'Ulysses S. Grant (Personal Memoirs of John H. Brinton, 1914)' },
        { text: '"England expects that every man will do his duty."', author: 'Admiral Lord Nelson, Battle of Trafalgar (1805)' },
        { text: '"In case of doubt, attack."', author: 'General George S. Patton (Tactical & Technical Trends, U.S. Army, 1943)' },
        { text: '"Audacity, and again audacity, and always audacity!"', author: 'Georges Danton (Speech to the Legislative Assembly, 1792)' },
        { text: '"The supreme art of war is to subdue the enemy without fighting."', author: 'Sun Tzu, The Art of War' },
        { text: '"Mortal danger is an effective antidote for fixed ideas."', author: 'Field Marshal Erwin Rommel (The Rommel Papers, Ch. 11)' },
        { text: '"If you know the enemy and know yourself, you need not fear the result of a hundred battles."', author: 'Sun Tzu, The Art of War' },
        { text: '"No plan of operations extends with any certainty beyond the first contact with the main hostile force."', author: 'Field Marshal Helmuth von Moltke the Elder (Über Strategie, 1871)' },
        { text: '"Hard pounding this, gentlemen; let\'s see who will pound longest."', author: 'Duke of Wellington, Battle of Waterloo (1815)' },
        { text: '"A good plan, violently executed now, is better than a perfect plan next week."', author: 'Attributed to General George S. Patton' },
        { text: '"Plans are worthless, but planning is everything."', author: 'Dwight D. Eisenhower (National Defense Executive Reserve Conference, 1957)' },
        { text: '"War is merely the continuation of political intercourse with the addition of other means."', author: 'Carl von Clausewitz, On War' },
        { text: '"The backbone of the Army is the Non-commissioned Man."', author: 'Rudyard Kipling, The \'Eathen (1896)' },
        { text: '"Soldiers generally win battles; generals get credit for them."', author: 'Attributed to Napoleon Bonaparte' },
        { text: '"The more you sweat in peace, the less you bleed in war."', author: 'Military maxim' },
        { text: '"Victorious warriors win first and then go to war, while defeated warriors go to war first and then seek to win."', author: 'Sun Tzu, The Art of War' },
        { text: '"Wars may be fought with weapons, but they are won by men."', author: 'General George S. Patton (Cavalry Journal, 1933)' },
        { text: '"In war, the moral is to the physical as three is to one."', author: 'Napoleon Bonaparte' }
    ],
    MARGINAL: [
        { text: '"It does not matter how slowly you go as long as you do not stop."', author: 'Chinese proverb' },
        { text: '"Success is not final, failure is not fatal: it is the courage to continue that counts."', author: '' },
        { text: '"Genius is one percent inspiration and ninety-nine percent perspiration."', author: 'Thomas Edison' },
        { text: '"I am not afraid of an army of lions led by a sheep; I am afraid of an army of sheep led by a lion."', author: 'Attributed to Charles de Talleyrand' },
        { text: '"To be prepared for war is one of the most effective means of preserving peace."', author: 'George Washington (First Annual Message to Congress, 1790)' },
        { text: '"The soldier is the Army. No army is better than its soldiers."', author: 'General George S. Patton' },
        { text: '"The secret of getting ahead is getting started."', author: '' },
        { text: '"In war there is no prize for the runner-up."', author: 'Attributed to General Omar Bradley' },
        { text: '"You can\'t build a reputation on what you\'re going to do."', author: 'Attributed to Henry Ford' },
        { text: '"The first quality that is needed is audacity."', author: 'Winston Churchill (Painting as a Pastime, 1932)' },
        { text: '"Well begun is half done."', author: 'Aristotle' },
        { text: '"I don\'t know what effect these men will have upon the enemy, but, by God, they frighten me."', author: 'Attributed to Duke of Wellington' },
        { text: '"There are no bad soldiers, only bad officers."', author: 'Attributed to Napoleon Bonaparte' },
        { text: '"The beatings will continue until morale improves."', author: 'Attributed to various naval commanders' },
        { text: '"A leader is best when people barely know he exists."', author: 'Lao Tzu, Tao Te Ching' },
        { text: '"Even the longest march begins with a single step. You appear to have managed the one step."', author: 'Defence Guesser' },
        { text: '"If everyone is thinking alike, then somebody isn\'t thinking."', author: '' }
    ],
    FAILED: [
        { text: '"He is a modest man, with much to be modest about."', author: 'Winston Churchill' },
        { text: '"It is better to keep your mouth closed and let people think you are a fool than to open it and remove all doubt."', author: 'Mark Twain' },
        { text: '"I sometimes think that God, in creating man, somewhat overestimated his ability."', author: 'Oscar Wilde' },
        { text: '"Have no fear of perfection—you\'ll never reach it."', author: 'Salvador Dalí' },
        { text: '"Whatever you do, always give 100%. Unless you\'re donating blood."', author: 'Bill Murray' }
    ]
};

function getRandomQuote(rating) {
    const quotes = PERFORMANCE_QUOTES[rating];
    if (!quotes || quotes.length === 0) return null;
    return quotes[Math.floor(Math.random() * quotes.length)];
}

function endGame() {
    playGameOverSound();
    // The share link holds the targets and score, which a ranked opponent mustn't see
    document.getElementById('share-bar').classList.toggle('hidden', !!state.ranked);
    if (state.isBattleMode) return endBattleGame();
    screens.gameOver.classList.remove('battle-debrief');
    document.querySelector('#game-over-screen .debrief-subtitle').textContent = 'Intelligence Assessment Complete';
    document.getElementById('label-correct-locations').textContent = 'Correct Locations';
    document.getElementById('label-correct-ids').textContent = 'Correct IDs';
    // Last Stand: scored like a Standard game of however many rounds were played
    if (state.isLastStand) state.maxRounds = Math.max(1, state.roundResults.length);

    renderDebriefMistakes();
    renderChallengeResult();
    if (state.isLastStand) renderLastStandResult();
    if (state.duelIncoming) document.getElementById('share-label').textContent = 'CHALLENGE A FRIEND';
    handleDuelEnd();
    if (state.isReviewMode) {
        // Practice only: nothing is recorded beyond the mistakes list itself
        const ids = state.roundResults.filter(r => r.bonusCorrect).length;
        const locs = state.roundResults.filter(r => r.locationCorrect).length;
        document.getElementById('stat-correct-locations').textContent = `${locs}/${state.maxRounds}`;
        document.getElementById('stat-correct-ids').textContent = `${ids}/${state.maxRounds}`;
        document.getElementById('label-correct-ids').textContent = 'Correct IDs';
        document.getElementById('stat-accuracy').textContent = `${Math.round((locs + ids) / (state.maxRounds * 2) * 100)}%`;
        ['archetype-section', 'daily-summary-bar', 'inline-callsign-panel', 'view-daily-stats-btn', 'view-daily-leaderboard-btn']
            .forEach(id => document.getElementById(id)?.classList.add('hidden'));
        switchScreen('gameOver');
        return;
    }

    // Career XP is measured around the stat recording, so medal XP unlocked by
    // this mission shows up in the debrief breakdown.
    ensureXpBackfill();
    const profileBefore = getProfile();

    // Record results at the end of every run.
    if (state.challengeReplay) {
        // Knowing the answers already, so nothing is recorded
    } else if (!state.isDailyMode) {
        try { recordStandardGameStats(); } catch (e) { console.error('Achievements:', e); }
    } else {
        // Lock today's daily score locally (works without a leaderboard callsign)
        try { recordDailyResultLocal(); } catch (e) { console.error('Daily record:', e); }
    }

    let xpAward = null;
    if (!state.challengeReplay) {
        try { xpAward = awardMissionXp(profileBefore); } catch (e) { console.error('XP:', e); }
    }

    document.getElementById('final-score').textContent = state.score.toLocaleString();

    // Mission assessment: a grade for this mission only (career rank comes from XP)
    const grade = getMissionGrade();
    const scoreRatingEl = document.getElementById('score-rating');
    const quoteContainer = document.getElementById('rating-quote');

    document.getElementById('score-headline').classList.toggle('score-headline-row', !!state.isDailyMode);
    document.getElementById('rating-value').textContent = grade.id;
    scoreRatingEl.classList.remove('rating-red', 'rating-amber', 'rating-green', 'rating-gold');
    scoreRatingEl.classList.add(grade.colour);

    const trophyImg = document.getElementById('performance-trophy');
    if (trophyImg) {
        if (grade.img) trophyImg.src = `PerformanceSymbols/${grade.img}`;
        trophyImg.classList.toggle('hidden', !grade.img);
    }

    // Quote: standard missions only (the daily debrief already carries the archetype card)
    const quote = state.isDailyMode ? null : getRandomQuote(grade.id);
    if (quote) {
        document.getElementById('quote-text').textContent = quote.text;
        document.getElementById('quote-author').textContent = quote.author ? `— ${quote.author}` : '';
        quoteContainer.classList.remove('hidden');
    } else {
        quoteContainer.classList.add('hidden');
    }

    renderXpPanel(xpAward);

    // Calculate stats
    if (state.isDailyMode) {
        const correctLocs = state.speedrunResults.filter(r => r.correct).length;
        const accuracy = state.speedrunResults.length > 0 ? Math.round((correctLocs / state.speedrunResults.length) * 100) : 0;
        document.getElementById('stat-correct-locations').textContent = `${correctLocs}/${state.speedrunResults.length}`;
        document.getElementById('stat-correct-ids').textContent = `${state.bestCombo}x`;
        const labelCorrectIds = document.getElementById('label-correct-ids');
        if (labelCorrectIds) labelCorrectIds.textContent = 'Best Combo';
        document.getElementById('stat-accuracy').textContent = `${accuracy}%`;

        // Archetype card reveal
        const archetype = detectSpeedrunArchetype();
        showArchetypeCard(archetype);
    } else {
        const correctLocations = state.roundResults.filter(r => r.locationCorrect).length;
        const correctIds = state.roundResults.filter(r => r.bonusCorrect).length;
        const maxPossible = state.maxRounds * 10000;
        const accuracy = Math.round((state.score / maxPossible) * 100);
        document.getElementById('stat-correct-locations').textContent = `${correctLocations}/${state.maxRounds}`;
        document.getElementById('stat-correct-ids').textContent = `${correctIds}/${state.maxRounds}`;
        const labelCorrectIds = document.getElementById('label-correct-ids');
        if (labelCorrectIds) labelCorrectIds.textContent = 'Correct IDs';
        document.getElementById('stat-accuracy').textContent = `${accuracy}%`;

        // Hide archetype section for non-daily games
        document.getElementById('archetype-section')?.classList.add('hidden');
    }

    // RE-DEPLOY button: hide for daily (can't replay), show for normal
    const restartBtn = document.getElementById('restart-btn');
    if (restartBtn) restartBtn.classList.toggle('hidden', !!state.isDailyMode);

    // Handle daily summary display, stats button, and inline callsign panel (Option 1)
    const dailySummaryBar = document.getElementById('daily-summary-bar');
    const viewDailyStatsBtn = document.getElementById('view-daily-stats-btn');
    const viewDailyLeaderboardBtn = document.getElementById('view-daily-leaderboard-btn');
    const inlineCallsignPanel = document.getElementById('inline-callsign-panel');

    if (state.isDailyMode) {
        if (viewDailyStatsBtn) {
            viewDailyStatsBtn.classList.remove('hidden');
            viewDailyStatsBtn.classList.remove('btn-pulse-cta'); // clear old animations
        }
        if (viewDailyLeaderboardBtn) {
            viewDailyLeaderboardBtn.classList.remove('hidden');
        }

        const todayKey = getTodaysSeed().toString();
        const data = getDailyData();
        const alreadySubmitted = hasSubmittedDailyScoreToday();

        // Callsign submission is now triggered from the LEADERBOARD button, not shown inline
        if (inlineCallsignPanel) inlineCallsignPanel.classList.add('hidden');

        if (alreadySubmitted) {
            const stats = data.stats;
            const summaryContent = document.getElementById('daily-summary-content');
            if (summaryContent && dailySummaryBar) {
                let html = '';
                if (stats && stats.currentStreak > 0) html += `<span class="summary-streak">🔥 ${stats.currentStreak} Day Streak</span>`;
                summaryContent.innerHTML = html;
                if (html) dailySummaryBar.classList.remove('hidden');
                else dailySummaryBar.classList.add('hidden');
            }
        } else {
            if (dailySummaryBar) dailySummaryBar.classList.add('hidden');
            // Highlight LEADERBOARD button to draw attention to score submission
            if (viewDailyLeaderboardBtn) viewDailyLeaderboardBtn.classList.add('btn-pulse-cta');
        }
    } else {
        if (inlineCallsignPanel) inlineCallsignPanel.classList.add('hidden');
        if (dailySummaryBar) dailySummaryBar.classList.add('hidden');
        if (viewDailyStatsBtn) viewDailyStatsBtn.classList.add('hidden');
        if (viewDailyLeaderboardBtn) viewDailyLeaderboardBtn.classList.add('hidden');
    }

    switchScreen('gameOver');
}


// Helpers
function switchScreen(screenName) {
    if (screenName === 'start') updateSpecialOpsStatus(); // daily may have just been played
    // Remove both 'hidden' and 'active' classes first, then add appropriate classes
    // This fixes bug where 'active' class (display:flex !important) overrides 'hidden' class
    Object.values(screens).forEach(el => {
        el.classList.add('hidden');
        el.classList.remove('active');
    });

    if (screenName === 'result') {
        screens.game.classList.remove('hidden');
        screens.game.classList.add('active');
        screens.result.classList.remove('hidden');
        screens.result.classList.add('active');
        // Hide the equipment popup when showing results (user can reopen via preview)
        hideEquipmentPopup();
        dom.equipmentThumbnail.classList.add('hidden');
    } else {
        screens[screenName].classList.remove('hidden');
        screens[screenName].classList.add('active');
    }

    updateMistakeCounts();
    if (screenName === 'start') {
        flushRankOverlay(); // rank notice held back during a mission
        showPendingChallenge(); // likewise a challenge link opened mid-game
    }
}

function resetMapVisuals() {
    if (state.reveal) state.reveal.cancel();
    screens.game.classList.remove('revealing');

    [state.marker, state.actualMarker, state.revealLayers].forEach(layer => {
        if (layer) state.map.removeLayer(layer);
    });
    state.marker = null;
    state.actualMarker = null;
    state.revealLayers = null;
    state.battleAreaLayer = null;
    state.battleZoneLayer = null;
    hideRevealLegend();
    if (state.geoJsonLayer) state.geoJsonLayer.resetStyle();

    // Back to the opening view, with the limits the reveal lifted
    state.map.stop();
    state.map.options.zoomSnap = 1;
    state.map.options.minZoom = MAP_MIN_ZOOM;
    state.map.setView([20, 0], MAP_MIN_ZOOM, { animate: false });
    state.map.setMaxBounds(MAP_BOUNDS);
}

function calculateDistance(lat1, lon1, lat2, lon2) {
    const R = 6371;
    const dLat = deg2rad(lat2 - lat1);
    const dLon = deg2rad(lon2 - lon1);
    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) *
        Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
}

function calculateScore(distance) {
    const maxDist = 8000; // Increased to accommodate large countries like Russia
    if (distance > maxDist) return 0;
    // More gradual decay: full points at 0km, ~2500pts at 2000km, ~600pts at 4000km, ~140pts at 6000km
    const score = 5000 * Math.exp(-distance / 3000);
    return Math.round(score);
}

function deg2rad(deg) {
    return deg * (Math.PI / 180);
}

// Operators line: long lists (some weapons have 100+ users) show the first few
// names with a toggle, so the panel doesn't fill up with country names.
// The toggle uses one delegated click handler because the result screen clones
// its panels (setupResultPageNavigation), which drops per-element listeners.
const OPERATORS_PREVIEW_COUNT = 8;
function renderOperators(el, users) {
    if (!el) return;
    el.textContent = '';
    const list = Array.isArray(users) ? users : [];
    if (list.length <= OPERATORS_PREVIEW_COUNT + 2) {
        el.textContent = list.join(', ');
        return;
    }
    const text = document.createElement('span');
    text.className = 'operators-text';
    text.dataset.full = list.join(', ') + ' ';
    text.dataset.short = list.slice(0, OPERATORS_PREVIEW_COUNT).join(', ') + '… ';
    text.textContent = text.dataset.short;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'operators-toggle';
    btn.dataset.more = '+' + (list.length - OPERATORS_PREVIEW_COUNT) + ' more';
    btn.textContent = btn.dataset.more;
    btn.setAttribute('aria-expanded', 'false');
    el.append(text, btn);
}
document.addEventListener('click', e => {
    const btn = e.target.closest && e.target.closest('.operators-toggle');
    if (!btn) return;
    e.stopPropagation();
    const text = btn.previousElementSibling;
    const expanded = btn.getAttribute('aria-expanded') !== 'true';
    btn.setAttribute('aria-expanded', String(expanded));
    btn.textContent = expanded ? 'Show less' : btn.dataset.more;
    if (text) text.textContent = expanded ? text.dataset.full : text.dataset.short;
    // The paged panels have a fixed height measured on open; re-measure so the
    // longer list isn't clipped (or the panel left too tall after collapsing).
    if (btn.closest('#modal-pages-container') && typeof updateModalHeight === 'function') {
        updateModalHeight(currentModalPage);
    } else if (btn.closest('#result-pages-container') && typeof updateResultHeight === 'function') {
        updateResultHeight(currentResultPage);
    }
    btn.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
}, true);

// Helper function to get appropriate range field and label based on equipment specs
function getRangeInfo(specs) {
    // Define the range field types in order of priority
    const rangeFields = [
        { field: 'effectiveRange', label: 'EFFECTIVE RANGE' },
        { field: 'maximumRange', label: 'MAXIMUM RANGE' },
        { field: 'combatRadius', label: 'COMBAT RADIUS' },
        { field: 'ferryRange', label: 'FERRY RANGE' },
        { field: 'operationalRange', label: 'OPERATIONAL RANGE' },
        { field: 'endurance', label: 'ENDURANCE' },
        { field: 'engagementRange', label: 'ENGAGEMENT RANGE' },
        { field: 'range', label: 'RANGE' }  // Fallback for backward compatibility
    ];

    for (const rangeType of rangeFields) {
        if (specs[rangeType.field]) {
            return { value: specs[rangeType.field], label: rangeType.label };
        }
    }

    return { value: '-', label: 'RANGE' };
}



// ====== PRACTICE HUB FUNCTIONS ======

const practiceDom = {
    practiceBtn: document.getElementById('practice-btn'),
    backBtn: document.getElementById('practice-back-btn'),
    categoryBtns: null, // Will be populated later
    equipmentGrid: document.getElementById('equipment-grid'),
    modal: document.getElementById('practice-detail-modal'),
    closeModalBtn: document.getElementById('close-practice-modal'),
    originFilter: document.getElementById('origin-filter'),
    operatorFilter: document.getElementById('operator-filter'),
    modalImage: document.getElementById('practice-modal-image'),
    modalName: document.getElementById('practice-modal-name'),
    modalOrigin: document.getElementById('practice-modal-origin'),
    modalType: document.getElementById('practice-modal-type'),
    modalSpeed: document.getElementById('practice-modal-speed'),
    modalArmament: document.getElementById('practice-modal-armament'),
    modalRange: document.getElementById('practice-modal-range'),
    modalService: document.getElementById('practice-modal-service'),
    modalStatus: document.getElementById('practice-modal-status'),
    modalUsers: document.getElementById('practice-modal-users')
};

const practiceState = {
    currentCategory: 'all',
    selectedEquipment: null,
    originCountry: 'all',
    operatorCountry: 'all',
    search: ''
};

// Lower case with accents stripped, so plain typing matches accented names
function normaliseSearch(text) {
    return String(text || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}

// Every word typed must appear in the name, type or origin (any order)
function equipmentMatchesSearch(eq, query) {
    const words = normaliseSearch(query).split(/\s+/).filter(Boolean);
    if (!words.length) return true;
    // Soviet-era kit also answers to the modern name ("russia") and "USSR"
    const modern = Object.keys(HISTORICAL_ORIGINS).filter(k => HISTORICAL_ORIGINS[k].some(h => String(eq.origin).includes(h)));
    if (String(eq.origin).includes('Soviet Union')) modern.push('USSR');
    const hay = normaliseSearch([eq.name, eq.type, eq.origin, ...modern].join(' '));
    // Ignore dashes, dots and spaces too, so "t72" finds T-72 and "f 35" finds F-35
    const compact = t => t.replace(/[^a-z0-9]/g, '');
    const hayCompact = compact(hay);
    return words.every(w => hay.includes(w) || (compact(w) && hayCompact.includes(compact(w))));
}

function setupPracticeSearch() {
    const wrap = document.getElementById('practice-search');
    const toggle = document.getElementById('practice-search-toggle');
    const input = document.getElementById('practice-search-input');
    const clear = document.getElementById('practice-search-clear');
    if (!wrap || !toggle || !input || !clear) return;

    const setOpen = open => {
        wrap.classList.toggle('open', open);
        toggle.setAttribute('aria-expanded', String(open));
        input.tabIndex = open ? 0 : -1;
        clear.tabIndex = open ? 0 : -1;
        if (open) input.focus();
    };
    const apply = () => {
        practiceState.search = input.value;
        wrap.classList.toggle('has-text', input.value.length > 0);
        renderEquipmentGrid();
    };

    toggle.addEventListener('click', () => {
        // Icon opens the box; on an open, empty box it closes it again
        if (!wrap.classList.contains('open')) setOpen(true);
        else if (!input.value) setOpen(false);
        else input.focus();
    });
    input.addEventListener('input', apply);
    input.addEventListener('keydown', e => {
        if (e.key === 'Escape') {
            e.stopPropagation();
            input.value = '';
            apply();
            setOpen(false);
            toggle.focus();
        } else if (e.key === 'Enter') {
            input.blur(); // hides the phone keyboard so the results show
        }
    });
    clear.addEventListener('click', () => {
        input.value = '';
        apply();
        input.focus();
    });
    // Tapping away from an empty box folds it back to the icon
    input.addEventListener('blur', () => {
        setTimeout(() => {
            if (!input.value && !wrap.contains(document.activeElement)) setOpen(false);
        }, 150);
    });

    practiceState.resetSearch = () => {
        input.value = '';
        practiceState.search = '';
        wrap.classList.remove('has-text');
        setOpen(false);
    };
}

function setupPracticeHub() {
    // Move detail modal out of #practice-screen so it can be opened from any context
    // (e.g. the daily replay reel) without being hidden by the parent screen's display:none
    if (practiceDom.modal && practiceDom.modal.parentElement && practiceDom.modal.parentElement.id === 'practice-screen') {
        document.body.appendChild(practiceDom.modal);
    }

    // Practice button click
    practiceDom.practiceBtn.addEventListener('click', openPracticeHub);

    // Back button click
    practiceDom.backBtn.addEventListener('click', closePracticeHub);

    // Awards (Service Record) screen navigation
    const awardsBtn = document.getElementById('awards-btn');
    if (awardsBtn) awardsBtn.addEventListener('click', () => openServiceRecord('medals', 'start'));
    const awardsBackBtn = document.getElementById('awards-back-btn');
    if (awardsBackBtn) awardsBackBtn.addEventListener('click', () => {
        closeAwardDetail();
        switchScreen(serviceRecordState.returnTo || 'start');
    });
    setupServiceRecordTabs();
    setupSquad();
    setupDuel();
    setupBattleGuesser();

    // Tap a medal tile → open its detail bottom-sheet (delegated; survives re-render)
    const awardsGrid = document.getElementById('awards-grid');
    if (awardsGrid) {
        awardsGrid.addEventListener('click', (e) => {
            const card = e.target.closest('.award-card');
            if (card && card.dataset.medalId) openAwardDetail(card.dataset.medalId);
        });
        awardsGrid.addEventListener('keydown', (e) => {
            if (e.key !== 'Enter' && e.key !== ' ') return;
            const card = e.target.closest('.award-card');
            if (card && card.dataset.medalId) { e.preventDefault(); openAwardDetail(card.dataset.medalId); }
        });
    }

    // Detail sheet: close on backdrop / close-button / Escape
    const awardSheet = document.getElementById('award-detail-sheet');
    if (awardSheet) {
        awardSheet.addEventListener('click', (e) => {
            if (e.target.classList.contains('award-sheet-backdrop') || e.target.closest('.award-sheet-close')) {
                closeAwardDetail();
            }
        });
    }
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeAwardDetail(); });

    // Get category buttons
    practiceDom.categoryBtns = document.querySelectorAll('.category-btn');

    // Category filter buttons
    practiceDom.categoryBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const category = btn.dataset.category;
            setActiveCategory(btn, category);
        });
    });

    // Country filter change events
    practiceDom.originFilter.addEventListener('change', (e) => {
        practiceState.originCountry = e.target.value;
        renderEquipmentGrid();
    });

    practiceDom.operatorFilter.addEventListener('change', (e) => {
        practiceState.operatorCountry = e.target.value;
        renderEquipmentGrid();
    });

    // Close modal button
    practiceDom.closeModalBtn.addEventListener('click', closePracticeModal);

    // Close modal on background click
    practiceDom.modal.addEventListener('click', (e) => {
        if (e.target === practiceDom.modal) {
            closePracticeModal();
        }
    });

    // Setup modal page navigation for recognition features
    setupModalPageNavigation();
    // Both swipeable profile panels follow the size of the page on show
    watchPagedPanel('modal-pages-container', '.modal-page', () => currentModalPage);
    watchPagedPanel('result-pages-container', '.result-page', () => currentResultPage);

    setupPracticeSearch();
}

function openPracticeHub() {
    switchScreen('practice');

    // Populate country filters
    populateCountryFilters();

    // Reset filters
    practiceState.currentCategory = 'all';
    practiceState.originCountry = 'all';
    practiceState.operatorCountry = 'all';
    if (practiceState.resetSearch) practiceState.resetSearch();

    // Reset UI
    practiceDom.categoryBtns.forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.category === 'all') {
            btn.classList.add('active');
        }
    });
    practiceDom.originFilter.value = 'all';
    practiceDom.operatorFilter.value = 'all';

    renderEquipmentGrid();
}

function closePracticeHub() {
    switchScreen('start');
}

function populateCountryFilters() {
    // Get all unique origin countries and split dual-origin entries
    const originsSet = new Set();
    equipmentData.forEach(eq => {
        // Split dual-origin entries (e.g., "United Kingdom / France" becomes ["United Kingdom", "France"])
        if (eq.origin.includes(' / ')) {
            eq.origin.split(' / ').forEach(country => originsSet.add(country.trim()));
        } else {
            originsSet.add(eq.origin);
        }
    });
    const origins = [...originsSet].sort();

    // Get all unique operator countries
    const operators = new Set();
    equipmentData.forEach(eq => {
        eq.users.forEach(user => operators.add(user));
    });

    // Filter out messy grouped entries (e.g., "20+ countries", "NATO allies", "UK")
    const filterOutMessyEntries = (country) => {
        // Exclude entries with "+" (grouped countries like "20+", "40+", etc.)
        if (country.includes('+')) return false;
        // Exclude entries with "worldwide"
        if (country.toLowerCase().includes('worldwide')) return false;
        // Exclude "NATO allies"
        if (country.toLowerCase().includes('allies')) return false;
        // Exclude "UK" (keep "United Kingdom" only)
        if (country === 'UK') return false;
        return true;
    };

    const operatorsSorted = [...operators].filter(filterOutMessyEntries).sort();

    // Populate origin filter
    practiceDom.originFilter.innerHTML = '<option value="all">All Countries</option>';
    origins.forEach(country => {
        const option = document.createElement('option');
        option.value = country;
        option.textContent = country;
        practiceDom.originFilter.appendChild(option);
    });

    // Populate operator filter
    practiceDom.operatorFilter.innerHTML = '<option value="all">All Countries</option>';
    operatorsSorted.forEach(country => {
        const option = document.createElement('option');
        option.value = country;
        option.textContent = country;
        practiceDom.operatorFilter.appendChild(option);
    });
}

function setActiveCategory(activeBtn, category) {
    practiceState.currentCategory = category;

    // Update button states
    practiceDom.categoryBtns.forEach(btn => {
        btn.classList.remove('active');
    });
    activeBtn.classList.add('active');

    renderEquipmentGrid();
}

function renderEquipmentGrid() {
    let filteredEquipment = equipmentData;

    // Filter by category (shared logic with the game-options chips)
    if (practiceState.currentCategory !== 'all') {
        filteredEquipment = filteredEquipment.filter(eq =>
            equipmentMatchesCategory(eq, practiceState.currentCategory)
        );
    }

    // Filter by origin country (handle dual-origin equipment)
    if (practiceState.originCountry !== 'all') {
        // A modern country also covers its historical names (Russia includes Soviet Union)
        const wanted = [practiceState.originCountry, ...(HISTORICAL_ORIGINS[practiceState.originCountry] || [])];
        filteredEquipment = filteredEquipment.filter(eq => {
            // Check if equipment origin matches exactly or is part of a dual-origin string
            if (wanted.includes(eq.origin)) return true;
            // Check if selected country is in a dual-origin entry (e.g., "United Kingdom" matches "United Kingdom / France")
            if (eq.origin.includes(' / ')) {
                const countries = eq.origin.split(' / ').map(c => c.trim());
                return countries.some(c => wanted.includes(c));
            }
            return false;
        });
    }

    // Filter by operator country
    if (practiceState.operatorCountry !== 'all') {
        filteredEquipment = filteredEquipment.filter(eq => eq.users.includes(practiceState.operatorCountry));
    }

    // Filter by search text (combines with the filters above)
    if (practiceState.search.trim()) {
        filteredEquipment = filteredEquipment.filter(eq => equipmentMatchesSearch(eq, practiceState.search));
    }

    // Sort alphabetically by name (on a copy, never the shared data list)
    filteredEquipment = filteredEquipment.slice();
    filteredEquipment.sort((a, b) => a.name.localeCompare(b.name));

    practiceDom.equipmentGrid.innerHTML = '';

    if (filteredEquipment.length === 0) {
        practiceDom.equipmentGrid.innerHTML = practiceState.search.trim()
            ? '<p style="text-align: center; color: var(--text-secondary); padding: 2rem;">No equipment matches your search' + (practiceState.currentCategory !== 'all' || practiceState.originCountry !== 'all' || practiceState.operatorCountry !== 'all' ? ' with the selected filters' : '') + '.</p>'
            : '<p style="text-align: center; color: var(--text-secondary); padding: 2rem;">No equipment found with selected filters.</p>';
        return;
    }

    filteredEquipment.forEach(equipment => {
        const card = createEquipmentCard(equipment);
        practiceDom.equipmentGrid.appendChild(card);
    });
}

function createEquipmentCard(equipment) {
    const card = document.createElement('div');
    card.className = 'equipment-card';

    // Get first image (support both old 'image' and new 'images' format)
    const imageSrc = equipment.images ? equipment.images[0] : equipment.image;

    card.innerHTML = `
        <img class="equipment-card-image" src="${imageSrc}" alt="${equipment.name}" loading="lazy" onerror="this.src='https://placehold.co/200x220/1a1a1a/00ff88?text=${encodeURIComponent(equipment.name)}'">
        <div class="equipment-card-info">
            <div class="equipment-card-name">${equipment.name}</div>
            <div class="equipment-card-origin">${equipment.origin}</div>
            <div class="equipment-card-type">${equipment.type}</div>
        </div>
    `;

    card.addEventListener('click', () => openPracticeModal(equipment));

    return card;
}

function openPracticeModal(equipment) {
    practiceState.selectedEquipment = equipment;

    // Get images array (support both old 'image' and new 'images' format)
    const images = equipment.images || (equipment.image ? [equipment.image] : []);
    const mainImage = images[0] || '';

    // Track current image index
    let currentImageIndex = 0;

    // Function to update the displayed image and credit
    const updateDisplayedImage = (index) => {
        currentImageIndex = index;
        const imgSrc = images[index];

        // Update main image
        practiceDom.modalImage.src = imgSrc;

        // Update image credit based on current image
        updateImageCredit(equipment, index);
    };

    // Populate modal with equipment details
    practiceDom.modalImage.src = mainImage;
    practiceDom.modalImage.onerror = function () {
        this.src = `https://placehold.co/800x350/1a1a1a/00ff88?text=${encodeURIComponent(equipment.name)}`;
        this.onerror = null;
    };

    // Handle image gallery if equipment has multiple images
    const gallery = document.getElementById('practice-image-gallery');
    if (images.length > 1) {
        gallery.innerHTML = '';
        images.forEach((imgSrc, index) => {
            const thumbnail = document.createElement('img');
            thumbnail.src = imgSrc;
            thumbnail.classList.add('practice-image-thumbnail');
            if (index === 0) thumbnail.classList.add('active');
            thumbnail.alt = `${equipment.name} - Image ${index + 1}`;

            thumbnail.addEventListener('click', () => {
                // Update displayed image and credit
                updateDisplayedImage(index);

                // Update active thumbnail
                gallery.querySelectorAll('.practice-image-thumbnail').forEach(t => t.classList.remove('active'));
                thumbnail.classList.add('active');
            });

            gallery.appendChild(thumbnail);
        });
        gallery.classList.remove('hidden');
    } else {
        gallery.classList.add('hidden');
        gallery.innerHTML = '';
    }

    practiceDom.modalName.textContent = equipment.name;
    practiceDom.modalOrigin.textContent = equipment.origin;
    practiceDom.modalType.textContent = equipment.type;
    practiceDom.modalSpeed.textContent = equipment.specs.speed;
    practiceDom.modalArmament.textContent = equipment.specs.armament;

    // Get range info with appropriate label
    const rangeInfo = getRangeInfo(equipment.specs);
    practiceDom.modalRange.textContent = rangeInfo.value;
    document.getElementById('practice-modal-range-label').textContent = rangeInfo.label + ':';
    practiceDom.modalService.textContent = serviceText(equipment);
    practiceDom.modalStatus.textContent = equipment.status;
    renderOperators(practiceDom.modalUsers, equipment.users);

    // Set initial image credit
    updateImageCredit(equipment, 0);

    // Populate recognition features if available
    populateRecognitionFeatures(equipment);

    // Show modal
    practiceDom.modal.classList.remove('hidden');

    // Reset to first page and update height AFTER showing modal so dimensions are correct
    resetModalPages();
}

function closePracticeModal() {
    practiceDom.modal.classList.add('hidden');
    practiceState.selectedEquipment = null;
    // Reset to page 1 when closing
    resetModalPages();
}

// Modal page navigation state
let currentModalPage = 0;

function resetModalPages() {
    currentModalPage = 0;
    const pagesContainer = document.getElementById('modal-pages-container');
    if (pagesContainer) {
        pagesContainer.scrollTo({ left: 0, behavior: 'instant' });
    }
    updatePageIndicators();

    // Reset height to first page
    setTimeout(() => updateModalHeight(0), 50);
}

function setupModalPageNavigation() {
    const pagesContainer = document.getElementById('modal-pages-container');
    const prevBtn = document.getElementById('page-nav-prev');
    const nextBtn = document.getElementById('page-nav-next');
    const pageNav = document.getElementById('modal-page-nav');

    // Click navigation
    if (prevBtn) {
        prevBtn.addEventListener('click', () => navigateModalPage(-1));
    }
    if (nextBtn) {
        nextBtn.addEventListener('click', () => navigateModalPage(1));
    }

    // Dot click navigation — scope to THIS modal's nav only, otherwise the
    // results-screen .page-dot elements also get wired to goToModalPage() and
    // their global indices (2/3) corrupt currentModalPage.
    const dots = document.querySelectorAll('#modal-page-nav .page-dot');
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => goToModalPage(index));
    });

    // Swipe detection on pages container
    if (pagesContainer) {
        pagesContainer.addEventListener('scroll', handleModalPageScroll);
    }
}

function navigateModalPage(direction) {
    const newPage = currentModalPage + direction;
    if (newPage >= 0 && newPage <= 1) {
        goToModalPage(newPage);
    }
}

function goToModalPage(pageIndex) {
    const pagesContainer = document.getElementById('modal-pages-container');
    if (pagesContainer) {
        const pageWidth = pagesContainer.offsetWidth;
        pagesContainer.scrollTo({
            left: pageWidth * pageIndex,
            behavior: 'smooth'
        });
        currentModalPage = pageIndex;
        updatePageIndicators();
        updateModalHeight(pageIndex);
    }
}

function updateModalHeight(pageIndex) {
    fitPagedPanel(document.getElementById('modal-pages-container'), '.modal-page', pageIndex);
}

function handleModalPageScroll() {
    const pagesContainer = document.getElementById('modal-pages-container');
    if (pagesContainer) {
        const pageWidth = pagesContainer.offsetWidth;
        if (!pageWidth) return; // modal hidden/not laid out → avoid NaN page index
        const scrollPosition = pagesContainer.scrollLeft;
        const newPage = Math.round(scrollPosition / pageWidth);
        if (newPage !== currentModalPage) {
            currentModalPage = newPage;
            updatePageIndicators();
            updateModalHeight(newPage);
        }
    }
}

function updatePageIndicators() {
    // Scope to the modal's own nav so the results-screen dots aren't toggled,
    // and so the active dot always matches currentModalPage (0/1) by local index.
    const dots = document.querySelectorAll('#modal-page-nav .page-dot');
    const prevBtn = document.getElementById('page-nav-prev');
    const nextBtn = document.getElementById('page-nav-next');

    dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentModalPage);
    });

    if (prevBtn) prevBtn.disabled = currentModalPage === 0;
    if (nextBtn) nextBtn.disabled = currentModalPage === 1;
}

function populateRecognitionFeatures(equipment) {
    const pageNav = document.getElementById('modal-page-nav');
    const recognitionPage = document.getElementById('modal-page-recognition');

    if (equipment.recognitionFeatures) {
        // Determine if using WHAT (Tanks) or WEFT (Aircraft)
        const features = equipment.recognitionFeatures;
        let labels = [];
        let values = [];

        if (features.rotors) {
            // REFT Format (Helicopters)
            labels = ["R - ROTORS:", "E - ENGINE:", "F - FUSELAGE:", "T - TAIL:"];
            values = [features.rotors, features.engine, features.fuselage, features.tail];
        } else if (features.seeker || features.propulsion) {
            // Missile Format — MUST precede WEFT because missiles also carry a 'wings' key
            labels = ["B - BODY/AIRFRAME:", "W - WINGS/FINS:", "S - SEEKER:", "P - PROPULSION:"];
            values = [features.body, features.wings, features.seeker, features.propulsion];
        } else if (features.configuration || features.handguard) {
            // Small Arms Format (rifles, SMGs, etc.)
            labels = ["C - CONFIGURATION:", "H - HANDGUARD:", "O - OPTICS:", "M - MAGAZINE:"];
            values = [features.configuration, features.handguard, features.optics, features.magazine];
        } else if (features.wings) {
            // WEFT Format (Fixed-Wing Aircraft)
            labels = ["W - WINGS:", "E - ENGINE:", "F - FUSELAGE:", "T - TAIL:"];
            values = [features.wings, features.engine, features.fuselage, features.tail];
        } else if (features.size || features.masts) {
            // SMASH Format (Naval Vessels)
            labels = ["S - SIZE/SHAPE:", "M - MASTS:", "A - ARMAMENT:", "S - SUPERSTRUCTURE:", "H - HULL:"];
            values = [features.size, features.masts, features.armament, features.superstructure, features.hull];
        } else if (features.design || features.tube) {
            // MANPADS Format (shoulder-fired air-defence missiles)
            labels = ["D - DESIGN:", "T - TUBE:", "S - SIGHT:"];
            values = [features.design, features.tube, features.sight];
        } else {
            // WHAT Format (Tanks/Vehicles) - Default
            labels = ["W - WHEELS:", "H - HULL:", "A - ARMAMENT:", "T - TURRET:"];
            values = [features.wheels, features.hull, features.armament, features.turret];
        }

        // Set the recognition-panel heading to match the equipment class
        let recogTitle = 'VEHICLE RECOGNITION FEATURES';
        if (features.configuration || features.handguard) {
            recogTitle = 'WEAPON RECOGNITION FEATURES';
        } else if (features.seeker || features.propulsion) {
            recogTitle = 'MISSILE RECOGNITION FEATURES';
        } else if (features.design || features.tube) {
            recogTitle = 'WEAPON RECOGNITION FEATURES';
        }
        const modalTitleEl = document.getElementById('modal-recognition-title');
        if (modalTitleEl) modalTitleEl.textContent = recogTitle;

        // Populate fields dynamically (SMASH has 5, MANPADS has 3, others have 4)
        const item4 = document.getElementById('recognition-item-4');
        const item5 = document.getElementById('recognition-item-5');
        for (let i = 0; i < labels.length; i++) {
            document.getElementById(`recognition-label-${i + 1}`).textContent = labels[i];
            document.getElementById(`recognition-value-${i + 1}`).textContent = values[i] || '-';
        }
        // Show/hide the 4th and 5th slots based on how many fields this format has
        if (item4) item4.style.display = labels.length >= 4 ? 'flex' : 'none';
        if (item5) item5.style.display = labels.length >= 5 ? 'flex' : 'none';

        // Show navigation and recognition page
        if (pageNav) pageNav.classList.add('visible');
        if (recognitionPage) recognitionPage.style.display = 'block';
    } else {
        // Hide navigation and recognition page
        if (pageNav) pageNav.classList.remove('visible');
        if (recognitionPage) recognitionPage.style.display = 'none';
    }

    // Reset to first page and update height
    // resetModalPages(); // Moved to openPracticeModal to ensure visibility first

    // Force height update after a microtask to ensure DOM is ready
    setTimeout(() => updateModalHeight(0), 0);
}

// Helper function to update image credit display
function updateImageCredit(equipment, imageIndex) {
    const modalCredit = document.getElementById('practice-modal-credit');

    // Get the appropriate credit for the current image
    let creditText = '';

    if (equipment.imageCredits && Array.isArray(equipment.imageCredits)) {
        // Use imageCredits array - get credit for specific image
        creditText = equipment.imageCredits[imageIndex] || '';
    } else if (equipment.imageCredit) {
        // Fallback to single imageCredit for backward compatibility
        creditText = equipment.imageCredit;
    }

    if (creditText) {
        if (typeof creditText === 'string') {
            modalCredit.textContent = creditText;
        } else {
            // Handle object format: { author, source, license, url }
            const credit = creditText;
            const text = `Photo: ${credit.author} / ${credit.source} / ${credit.license}${credit.modified ? ' — ' + credit.modified : ''}`;
            if (credit.url) {
                modalCredit.innerHTML = `<a href="${credit.url}" target="_blank" rel="noopener">${text}</a>`;
            } else {
                modalCredit.textContent = text;
            }
        }
    } else {
        modalCredit.textContent = '';
    }
}

// ====== HELP SYSTEM (TERMS & CONDITIONS + HOW TO PLAY) ======

function setupHelpSystem() {
    const termsIcon = document.getElementById('terms-icon');

    // Help Menu elements
    const helpMenuModal = document.getElementById('help-menu-modal');
    const helpMenuCloseBtn = document.getElementById('help-menu-close-btn');
    const helpHowToPlayBtn = document.getElementById('help-how-to-play-btn');
    const helpTermsBtn = document.getElementById('help-terms-btn');

    // How to Play elements
    const howToPlayModal = document.getElementById('how-to-play-modal');
    const howToPlayCloseBtn = document.getElementById('how-to-play-close-btn');
    const howToPlayOkBtn = document.getElementById('how-to-play-ok-btn');

    // Terms & Conditions elements
    const termsModal = document.getElementById('terms-modal');
    const termsCloseBtn = document.getElementById('terms-close-btn');
    const termsOkBtn = document.getElementById('terms-ok-btn');

    // === QUESTION MARK ICON - Opens Help Menu ===
    termsIcon.addEventListener('click', () => {
        helpMenuModal.classList.remove('hidden');
    });

    // === HELP MENU HANDLERS ===

    // Close help menu
    helpMenuCloseBtn.addEventListener('click', () => {
        helpMenuModal.classList.add('hidden');
    });

    // Help Menu -> How to Play
    helpHowToPlayBtn.addEventListener('click', () => {
        helpMenuModal.classList.add('hidden');
        howToPlayModal.classList.remove('hidden');
        // Scroll to top of content
        const howToPlayContent = howToPlayModal.querySelector('.terms-content');
        if (howToPlayContent) {
            howToPlayContent.scrollTop = 0;
        }
    });

    // Help Menu -> Terms & Conditions
    helpTermsBtn.addEventListener('click', () => {
        helpMenuModal.classList.add('hidden');
        termsModal.classList.remove('hidden');
        // Scroll to top of content
        const termsContent = termsModal.querySelector('.terms-content');
        if (termsContent) {
            termsContent.scrollTop = 0;
        }
    });

    // Close help menu on backdrop click
    helpMenuModal.addEventListener('click', (e) => {
        if (e.target === helpMenuModal) {
            helpMenuModal.classList.add('hidden');
        }
    });

    // === HOW TO PLAY HANDLERS ===

    // Close via close button (X)
    howToPlayCloseBtn.addEventListener('click', () => {
        howToPlayModal.classList.add('hidden');
    });

    // Close via OK button
    howToPlayOkBtn.addEventListener('click', () => {
        howToPlayModal.classList.add('hidden');
    });

    // Close on backdrop click
    howToPlayModal.addEventListener('click', (e) => {
        if (e.target === howToPlayModal) {
            howToPlayModal.classList.add('hidden');
        }
    });

    // === TERMS & CONDITIONS HANDLERS ===

    // Close via close button (X)
    termsCloseBtn.addEventListener('click', () => {
        termsModal.classList.add('hidden');
    });

    // Close via OK button
    termsOkBtn.addEventListener('click', () => {
        termsModal.classList.add('hidden');
    });

    // Close on backdrop click
    termsModal.addEventListener('click', (e) => {
        if (e.target === termsModal) {
            termsModal.classList.add('hidden');
        }
    });

    // === ESC KEY HANDLER for all modals ===
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (!helpMenuModal.classList.contains('hidden')) {
                helpMenuModal.classList.add('hidden');
            } else if (!howToPlayModal.classList.contains('hidden')) {
                howToPlayModal.classList.add('hidden');
            } else if (!termsModal.classList.contains('hidden')) {
                termsModal.classList.add('hidden');
            }
        }
    });
}


// ====== DAILY CHALLENGE FUNCTIONS ======

const DAILY_STORAGE_KEY = 'defenceGuesserDaily';

function setupDailyChallenge() {
    const dailyBtn = document.getElementById('daily-btn');
    const optionsModal = document.getElementById('daily-options-modal');
    const dailyModal = document.getElementById('daily-name-modal');
    const leaderboardModal = document.getElementById('daily-leaderboard-modal');
    const nameInput = document.getElementById('player-name-input');
    const startBtn = document.getElementById('daily-start-btn');
    const cancelBtn = document.getElementById('daily-cancel-btn');
    const playBtn = document.getElementById('daily-play-btn');
    const optionsCancelBtn = document.getElementById('daily-options-cancel-btn');
    const leaderboardCloseBtn = document.getElementById('leaderboard-close-btn');

    // SPECIAL OPS button opens the menu (Daily Challenge first)
    dailyBtn.addEventListener('click', (e) => {
        e.preventDefault();
        updateSpecialOpsStatus();
        document.getElementById('ops-duel-lb-btn').classList.toggle('hidden', !RANKED_ENABLED);
        optionsModal.classList.remove('hidden');
    });

    // Options modal - Cancel/Back button
    optionsCancelBtn.addEventListener('click', () => {
        optionsModal.classList.add('hidden');
    });

    // Options modal - Play button
    playBtn.addEventListener('click', () => {
        // Already played today — block replay with a message (keeps the daily fair)
        if (hasPlayedToday()) {
            alert("You have already played today's game. Return tomorrow for another challenge!");
            return;
        }
        optionsModal.classList.add('hidden');
        // Start daily game directly (no callsign needed)
        state.playerName = 'Player';
        startGame(true); // Start in daily mode
    });

    // Options modal - Global Leaderboard button
    const viewGlobalLeaderboardBtn = document.getElementById('daily-global-leaderboard-btn');
    if (viewGlobalLeaderboardBtn) {
        viewGlobalLeaderboardBtn.addEventListener('click', () => {
            optionsModal.classList.add('hidden');
            lbSwitchToTab('global');
            const period = document.querySelector('.lb-period-tab.active')?.dataset.period || 'daily';
            loadGlobalLeaderboard(period);
            leaderboardModal.classList.remove('hidden');
        });
    }

    // Leaderboard modal - Close button (top X)
    leaderboardCloseBtn.addEventListener('click', () => {
        leaderboardModal.classList.add('hidden');
        const gameOverScreen = document.getElementById('game-over-screen');
        if (gameOverScreen && gameOverScreen.classList.contains('hidden')) {
            optionsModal.classList.remove('hidden');
        }
        // If a daily-PB submission queued a review prompt, show it now
        maybeShowReviewPrompt();
    });

    // Leaderboard modal - Close button (bottom)
    const leaderboardCloseBottomBtn = document.getElementById('leaderboard-close-btn-bottom');
    if (leaderboardCloseBottomBtn) {
        leaderboardCloseBottomBtn.addEventListener('click', () => {
            leaderboardModal.classList.add('hidden');
            const gameOverScreen = document.getElementById('game-over-screen');
            if (gameOverScreen && gameOverScreen.classList.contains('hidden')) {
                optionsModal.classList.remove('hidden');
            }
            maybeShowReviewPrompt();
        });
    }
}

function formatDateKey(dateKey) {
    const str = dateKey.toString();
    const year = str.substring(0, 4);
    const month = str.substring(4, 6);
    const day = str.substring(6, 8);
    const date = new Date(year, month - 1, day);

    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return `${months[date.getMonth()]} ${date.getDate()}`;
}

function formatDateKeyShort(dateKey) {
    const str = dateKey.toString();
    const month = str.substring(4, 6);
    const day = str.substring(6, 8);
    return `${parseInt(month)}/${parseInt(day)}`;
}

// Proper Fisher-Yates shuffle (unbiased)
function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

// Shuffler for a round's answer choices and trivia. When the same targets can be
// played by someone else (duels and challenge links), the order comes from the targets
// and round, so both players get identical questions. Each item is ranked by its own
// hash, so adding equipment between the two games rarely changes a question.
function questionShuffler(kind) {
    if (state.isDailyMode || state.isReviewMode || state.isLastStand || state.isBattleMode) return shuffleArray;
    const seed = `${state.gameData.map(eq => equipmentCode(eq.name)).join('')}.${state.round}.${kind}`;
    let use = 0; // a fresh order each time, or the right answer's position would follow from how the wrong ones were picked
    return (array, keyOf = item => item.name || item) => {
        const salt = `${seed}.${use++}.`;
        return array
            .map((item, i) => ({ item, rank: hashText(salt + keyOf(item, i)) }))
            .sort((a, b) => a.rank - b.rank)
            .map(entry => entry.item);
    };
}

// FNV-1a with a final mix, so keys that differ only at the end still spread out
function hashText(text) {
    let hash = 2166136261;
    for (let i = 0; i < text.length; i++) {
        hash = Math.imul(hash ^ text.charCodeAt(i), 16777619);
    }
    hash = Math.imul(hash ^ (hash >>> 16), 0x85ebca6b);
    hash = Math.imul(hash ^ (hash >>> 13), 0xc2b2ae35);
    return (hash ^ (hash >>> 16)) >>> 0;
}

// Seeded random number generator for consistent daily equipment
function seededRandom(seed) {
    const x = Math.sin(seed) * 10000;
    return x - Math.floor(x);
}

// Daily/weekly/monthly periods roll over at a single GLOBAL instant: 07:00 UTC.
// That lands overnight across North America and early-morning in the UK, avoiding
// everyone's prime-time evening, and gives one worldwide winner per period.
const RESET_HOUR_UTC = 7;

// The "game day": shift real time back by the reset hour so the UTC calendar date
// of the shifted instant identifies the current game day / week / month for ALL
// players simultaneously, regardless of their local timezone.
function getGameDayDate() {
    return new Date(Date.now() - RESET_HOUR_UTC * 3600 * 1000);
}

// Period-key builders for an arbitrary game-day Date (UTC). The current-period
// getters delegate here, and the winner-detection uses them for past periods —
// so the keys always match exactly what was written to the leaderboard.
function seedFromDate(d) {
    return d.getUTCFullYear() * 10000 + (d.getUTCMonth() + 1) * 100 + d.getUTCDate();
}
function weekKeyFromDate(d) {
    // Key the week by the UTC date of its Monday (e.g. "W20260706"). Time-of-day
    // is truncated before the weekday math so the key flips exactly when the
    // game-day enters Monday (Monday 07:00 UTC real time) — the same instant
    // getNextPeriodReset('weekly') counts down to — and a year boundary falling
    // mid-week doesn't split the week into two keys.
    const monday = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()));
    monday.setUTCDate(monday.getUTCDate() - (monday.getUTCDay() + 6) % 7); // back to Monday
    return `W${seedFromDate(monday)}`;
}
function monthKeyFromDate(d) {
    return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, '0')}`;
}

function getTodaysSeed() {
    return seedFromDate(getGameDayDate());
}

// Seeds are YYYYMMDD integers, so plain arithmetic on them breaks at month
// boundaries (20260701 - 20260630 = 71, not 1). Always step through a real
// Date to get the previous day's key.
function dateFromSeed(seed) {
    const k = parseInt(seed);
    return new Date(Date.UTC(Math.floor(k / 10000), Math.floor(k / 100) % 100 - 1, k % 100));
}
function prevDayKey(seed) {
    const d = dateFromSeed(seed);
    d.setUTCDate(d.getUTCDate() - 1);
    return seedFromDate(d);
}

function getDailyEquipment() {
    const seed = getTodaysSeed();
    const subSeed = seed * 31 + 37; // Different seed for ordering — varies the sequence each day
    const shuffled = [...equipmentData];

    // Step 1: determine the set of 50 items using the primary daily seed
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(seededRandom(seed + i) * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    const selectedItems = shuffled.slice(0, 50);

    // Step 2: reorder those 50 items with the sub-seed so the play order varies daily
    for (let i = selectedItems.length - 1; i > 0; i--) {
        const j = Math.floor(seededRandom(subSeed + i) * (i + 1));
        [selectedItems[i], selectedItems[j]] = [selectedItems[j], selectedItems[i]];
    }

    return selectedItems;
}

// Debrief: how far the run got, against the personal best before it
function renderLastStandResult() {
    const el = document.getElementById('challenge-result');
    const n = state.roundResults.length;
    // recordStandardGameStats() runs after this, so the old best is read here
    const p = getProfile();
    const prev = p.bestLastStandRounds || 0;
    const first = !(p.lastStandRuns > 0);
    const best = !first && n > prev;
    el.classList.remove('hidden');
    el.classList.toggle('won', best);
    el.textContent = `🛡️ Lasted ${n} target${n === 1 ? '' : 's'}` + (
        first ? ' · Your first Last Stand'
        : best ? ` · New personal best (was ${prev})`
        : ` · Your best is ${prev}`);
}

// Today's daily status in the Special Ops menu, and the dot on its button
function updateSpecialOpsStatus() {
    const played = !!hasPlayedToday();
    const dot = document.getElementById('ops-dot');
    if (dot) dot.hidden = played;
    const status = document.getElementById('ops-daily-status');
    const playBtn = document.getElementById('daily-play-btn');
    if (!status || !playBtn) return;
    const data = getDailyData();
    const today = (data.history || {})[getTodaysSeed().toString()];
    const streak = calculateDailyStats(data.history || {}).currentStreak;
    const streakText = streak ? ` · 🔥 ${streak}-day streak` : '';
    if (played) {
        status.textContent = today ? `Done today: ${Number(today.score).toLocaleString()}${streakText}` : `Played today${streakText}`;
    } else {
        status.textContent = streak ? `Keep your ${streak}-day streak` : '60-second speedrun';
    }
    playBtn.classList.toggle('done', played);

    // Duels waiting for this player
    const yourMove = squadUid() && duelState.loaded ? duelsYourMove().length : 0;
    const unseen = unseenDuelResults();
    const news = Math.round(duelsRatingGap(unseen));
    if (dot) {
        dot.hidden = played && !yourMove && !unseen.length;
        dot.setAttribute('aria-label', played && !yourMove && unseen.length ? 'New duel result' : yourMove ? `${yourMove} duel${yourMove === 1 ? '' : 's'} waiting` : "Today's daily not played yet");
    }
    const duelStatus = document.getElementById('ops-duel-status');
    if (duelStatus) duelStatus.textContent = yourMove
        ? `${yourMove} duel${yourMove === 1 ? '' : 's'} waiting for your move`
        : new Set(unseen.map(d => d.mode)).size > 1 ? 'New results · see your ratings'
        : unseen.length ? `New result · rating ${news > 0 ? '+' : news < 0 ? '−' : '±'}${Math.abs(news)}`
        : 'Challenge any player, any time';
    document.getElementById('ops-duel-btn')?.classList.toggle('has-move', !!yourMove);

    const battleStatus = document.getElementById('ops-battle-status');
    if (battleStatus) {
        const today = getBattleDaily().history[getTodaysSeed()];
        // Next battle at the 07:00 UTC game-day reset
        const next = new Date();
        next.setUTCHours(7, 0, 0, 0);
        if (next <= new Date()) next.setUTCDate(next.getUTCDate() + 1);
        const mins = Math.max(1, Math.ceil((next - new Date()) / 60000));
        const wait = mins >= 60 ? `${Math.floor(mins / 60)}h ${mins % 60}m` : `${mins}m`;
        battleStatus.textContent = !today ? "Today's battle is ready"
            : today.score != null ? `Done today: ${Number(today.score).toLocaleString()} · next in ${wait}`
            : `Played today · next in ${wait}`;
        document.getElementById('ops-battle-btn')?.classList.toggle('done', !!today);
    }

    const lsStatus = document.getElementById('ops-laststand-status');
    if (lsStatus) {
        const best = getProfile().bestLastStandRounds || 0;
        lsStatus.textContent = best
            ? `Three lives · your best is ${best} target${best === 1 ? '' : 's'}`
            : 'Three lives. How far can you go?';
    }
}

function hasPlayedToday() {
    const data = getDailyData();
    const todayKey = getTodaysSeed().toString();
    // "Played" = either an attempt was started OR a completed score was recorded.
    // This is what blocks replaying the daily for a better score.
    return (data.attempts && data.attempts[todayKey]) ||
           (data.history && data.history[todayKey] !== undefined);
}

// Lock today's daily the moment the game starts, so quitting mid-run (or skipping
// the leaderboard callsign) can't be used to replay knowing the answers.
function markDailyAttempt() {
    const data = getDailyData();
    if (!data.attempts) data.attempts = {};
    data.attempts[getTodaysSeed().toString()] = true;
    saveDailyData(data);
}

// Record the daily result locally as soon as the run ends, independent of the
// leaderboard callsign — so streak/stats work even if the player never submits.
// The first attempt's score is locked (we never overwrite an existing entry here).
function recordDailyResultLocal() {
    const data = getDailyData();
    const todayKey = getTodaysSeed().toString();
    if (!data.history) data.history = {};
    if (data.history[todayKey] !== undefined) return; // already recorded — first attempt stands

    data.history[todayKey] = {
        name: localStorage.getItem('dg_callsign') || 'You',
        score: state.score,
        timestamp: Date.now(),
        targetsCleared: state.targetsCleared,
        scoreProgression: state.speedrunScoreProgression
    };
    cleanupOldHistory(data);
    data.stats = calculateDailyStats(data.history);
    saveDailyData(data);

    try { recordDailyStats(); } catch (e) { console.error('Achievements:', e); }
}

function getDailyData() {
    try {
        const stored = localStorage.getItem(DAILY_STORAGE_KEY);
        if (!stored) {
            return { history: {}, stats: null };
        }

        const data = JSON.parse(stored);

        // Migration from old structure
        if (data.leaderboards && !data.history) {
            return migrateOldData(data);
        }

        return data;
    } catch (e) {
        return { history: {}, stats: null };
    }
}

function saveDailyData(data) {
    try {
        localStorage.setItem(DAILY_STORAGE_KEY, JSON.stringify(data));
        scheduleProfileSync(); // mirror to cloud when signed in with Google
    } catch (e) {
        console.error('Failed to save daily data:', e);
    }
}

function migrateOldData(oldData) {
    console.log('Migrating old daily challenge data to new format...');
    const newData = {
        history: {},
        stats: null
    };

    // Convert old leaderboard scores to history
    if (oldData.leaderboards) {
        Object.entries(oldData.leaderboards).forEach(([dateKey, scores]) => {
            if (scores && scores.length > 0) {
                // Take the first (best) score as the user's score for that day
                newData.history[dateKey] = {
                    name: scores[0].name,
                    score: scores[0].score,
                    timestamp: scores[0].timestamp || Date.now()
                };
            }
        });
    }

    // Calculate stats from migrated data
    newData.stats = calculateDailyStats(newData.history);

    // Save migrated data
    saveDailyData(newData);

    return newData;
}

function getTodaysLeaderboard() {
    // For backwards compatibility - returns array with user's score
    const data = getDailyData();
    const todayKey = getTodaysSeed().toString();
    const todayEntry = data.history[todayKey];

    if (todayEntry) {
        return [{
            name: todayEntry.name,
            score: todayEntry.score,
            timestamp: todayEntry.timestamp
        }];
    }

    return [];
}

function submitDailyScore(name, score) {
    const data = getDailyData();
    const todayKey = getTodaysSeed().toString();

    // Add to history
    if (!data.history) data.history = {};
    data.history[todayKey] = {
        name: name,
        score: score,
        timestamp: Date.now(),
        targetsCleared: state.targetsCleared,
        scoreProgression: state.speedrunScoreProgression  // cumulative score after each target
    };

    // Mark that the score was actually POSTED to the leaderboard (with a callsign).
    // This is distinct from the local-only record written by recordDailyResultLocal()
    // at the end of every run — otherwise finishing a run would suppress the callsign
    // prompt because a history entry already exists.
    if (!data.submitted) data.submitted = {};
    data.submitted[todayKey] = true;

    // Slim down old entries and prune stale attempt/submission flags
    cleanupOldHistory(data);

    // Recalculate stats
    data.stats = calculateDailyStats(data.history);

    saveDailyData(data);

    // Record achievement progress for the daily run
    try { recordDailyStats(); } catch (e) { console.error('Achievements:', e); }
}

function cleanupOldHistory(data) {
    // History is kept FOREVER — streak, total days, total points, best and
    // average are all derived from it, so deleting old days silently capped
    // every one of them at ~1 month. Entries older than 30 days are only
    // slimmed down (the per-target score progression is dropped) so the store
    // grows by a few dozen bytes per day rather than hundreds.
    // The cutoff must be computed via a real Date — subtracting 30 from a
    // YYYYMMDD seed lands below every key of the previous month.
    const cutoffDate = getGameDayDate();
    cutoffDate.setUTCDate(cutoffDate.getUTCDate() - 30);
    const cutoff = seedFromDate(cutoffDate);

    for (const key of Object.keys(data.history || {})) {
        const entry = data.history[key];
        if (parseInt(key) < cutoff && entry && entry.scoreProgression !== undefined) {
            delete entry.scoreProgression;
        }
    }

    // Prune old attempt locks too so the store doesn't grow unbounded
    if (data.attempts) {
        for (const key of Object.keys(data.attempts)) {
            if (parseInt(key) < cutoff) {
                delete data.attempts[key];
            }
        }
    }

    // Prune old leaderboard-submission flags as well
    if (data.submitted) {
        for (const key of Object.keys(data.submitted)) {
            if (parseInt(key) < cutoff) {
                delete data.submitted[key];
            }
        }
    }
}

function calculateDailyStats(history) {
    const entries = Object.entries(history);

    if (entries.length === 0) {
        return {
            bestScore: 0,
            bestDate: null,
            worstScore: 0,
            worstDate: null,
            averageScore: 0,
            totalDays: 0,
            currentStreak: 0,
            longestStreak: 0
        };
    }

    // Sort by date (most recent first)
    entries.sort((a, b) => parseInt(b[0]) - parseInt(a[0]));

    // Calculate best and worst
    let bestScore = -Infinity;
    let bestDate = null;
    let worstScore = Infinity;
    let worstDate = null;
    let totalScore = 0;

    entries.forEach(([dateKey, entry]) => {
        const score = entry.score;
        totalScore += score;

        if (score > bestScore) {
            bestScore = score;
            bestDate = dateKey;
        }
        if (score < worstScore) {
            worstScore = score;
            worstDate = dateKey;
        }
    });

    const averageScore = Math.round(totalScore / entries.length);

    // Calculate streaks
    const { currentStreak, longestStreak } = calculateStreaks(entries);

    return {
        bestScore,
        bestDate,
        worstScore,
        worstDate,
        averageScore,
        totalDays: entries.length,
        currentStreak,
        longestStreak
    };
}

function calculateStreaks(sortedEntries) {
    if (sortedEntries.length === 0) {
        return { currentStreak: 0, longestStreak: 0 };
    }

    const today = getTodaysSeed();
    let currentStreak = 0;
    let longestStreak = 0;
    let tempStreak = 0;
    let expectedDate = today;

    // Current streak must end today or yesterday: a streak is still alive on a
    // day you haven't played YET, and only lapses once a full game day is missed.
    if (parseInt(sortedEntries[0][0]) === prevDayKey(today)) {
        expectedDate = prevDayKey(today);
    }
    for (let i = 0; i < sortedEntries.length; i++) {
        if (parseInt(sortedEntries[i][0]) !== expectedDate) break;
        currentStreak++;
        expectedDate = prevDayKey(expectedDate);
    }

    // Calculate longest streak
    tempStreak = 1;
    longestStreak = 1;

    for (let i = 0; i < sortedEntries.length - 1; i++) {
        const curr = parseInt(sortedEntries[i][0]);
        const next = parseInt(sortedEntries[i + 1][0]);

        if (prevDayKey(curr) === next) {
            tempStreak++;
            longestStreak = Math.max(longestStreak, tempStreak);
        } else {
            tempStreak = 1;
        }
    }

    return { currentStreak, longestStreak };
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Clean up old data on init (no longer needed with new structure)
function cleanupOldLeaderboards() {
    const data = getDailyData();

    // If old structure still exists, trigger migration
    if (data.leaderboards) {
        migrateOldData(data);
    }
}

// Run cleanup on init
cleanupOldLeaderboards();

init();

// ============================================
// SETTINGS MODAL FUNCTIONALITY
// ============================================

function setupSettingsModal() {
    const settingsBtn = document.getElementById('settings-btn');
    const settingsModal = document.getElementById('settings-modal');
    const settingsClose = document.querySelector('.settings-close');
    const settingsTabs = document.querySelectorAll('.settings-tab');

    // Open settings modal
    settingsBtn.addEventListener('click', () => {
        settingsModal.classList.add('active');
    });

    // Close modal with X button
    settingsClose.addEventListener('click', () => {
        settingsModal.classList.remove('active');
    });

    // Close modal when clicking outside content
    settingsModal.addEventListener('click', (e) => {
        if (e.target === settingsModal) {
            settingsModal.classList.remove('active');
        }
    });

    // Tab switching
    settingsTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Get target section
            const targetSection = tab.dataset.tab;

            // Remove active class from all tabs and sections
            settingsTabs.forEach(t => t.classList.remove('active'));
            document.querySelectorAll('.settings-section').forEach(s => s.classList.remove('active'));

            // Add active class to clicked tab and corresponding section
            tab.classList.add('active');
            document.getElementById(targetSection).classList.add('active');
        });
    });

    // Close with Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && settingsModal.classList.contains('active')) {
            settingsModal.classList.remove('active');
        }
    });
}

// -- Share Feature -----------------------------------------------------------

function isAndroidMobile() {
    return /Android/i.test(navigator.userAgent);
}

function getShareLink() {
    return isAndroidMobile()
        ? 'https://play.google.com/store/apps/details?id=com.defenceguesser.twa&hl=en_GB'
        : 'https://www.defenceguesser.com';
}

function generateShareText() {
    const divider = '\u2501'.repeat(15);
    const score = `Score: ${state.score.toLocaleString()} pts`;

    if (state.isDailyMode) {
        // The shared game day, not the player's own calendar date
        const dateStr = getGameDayDate().toLocaleDateString('en-GB', {
            day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC'
        });
        const results = state.speedrunResults;
        const correct = results.filter(r => r.correct).length;
        return `\uD83C\uDF96\uFE0F DEFENCE GUESSER\n\uD83D\uDDD3\uFE0F Daily Challenge \u2014 ${dateStr}\n${divider}\n${score}\n\n` +
            `\uD83C\uDFAF ${correct}/${results.length} correct\n\uD83D\uDD25 ${state.bestCombo}x best combo\n\n` +
            `Can you beat me? \uD83C\uDFAF\n\uD83D\uDD17 ${getShareLink()}`;
    }

    if (state.isLastStand) {
        const n = state.roundResults.length;
        const ids = state.roundResults.filter(r => r.bonusCorrect).length;
        return `\uD83C\uDF96\uFE0F DEFENCE GUESSER\n\uD83D\uDEE1\uFE0F Last Stand\n${divider}\n` +
            `Lasted ${n} target${n === 1 ? '' : 's'}\n${score}\n\u2705 ${ids} identified\n\n` +
            `How long can you last? \uD83C\uDFAF\n\uD83D\uDD17 ${getShareLink()}`;
    }

    const modeLine = state.isHardMode ? '\uD83D\uDD12 Hard Mode' : '\uD83C\uDFAE Standard Game';
    const rounds = state.roundResults.map((r, i) => {
        const locEmoji = r.locationCorrect ? '\uD83C\uDFAF' : '\uD83D\uddFA\uFE0F';
        const idEmoji  = r.bonusCorrect    ? '\u2705'       : '\u274C';
        return `R${i + 1}: ${locEmoji}${idEmoji}  ${(r.totalPoints || 0).toLocaleString()}`;
    }).join('\n');

    return `\uD83C\uDF96\uFE0F DEFENCE GUESSER\n${modeLine}\n${divider}\n${score}\n\n${rounds}\n\n` +
        `Same targets. Can you beat me? \uD83C\uDFAF\n\uD83D\uDD17 ${getChallengeLink()}`;
}

// ── Challenge a friend ──────────────────────────────────────
// The link holds the whole challenge, so there is nothing to store on a server:
//   #c=1.<n|h>.<score>.<callsign or ->.<targets>
// Each target is a 6-character code for the equipment name (ids are not unique in
// data.js) plus the index of the photo shown. It sits in the hash so the service
// worker still serves the cached page. Renaming equipment breaks older links to it.
const CHALLENGE_ORIGIN = 'https://defenceguesser.com'; // always the site: a Play Store link would lose the challenge
const CHALLENGE_PLAYED_KEY = 'dg_challenges_played';
let pendingChallenge = null;

function equipmentCode(name) {
    let hash = 2166136261; // FNV-1a
    for (const char of name) {
        hash ^= char.codePointAt(0);
        hash = Math.imul(hash, 16777619) >>> 0;
    }
    return (hash % 36 ** 6).toString(36).padStart(6, '0');
}

function getChallengeLink() {
    const callsign = sanitiseCallsign(localStorage.getItem('dg_callsign')) || '-';
    const targets = state.gameData.map((eq, i) => equipmentCode(eq.name) + (state.imagesShown[i] || 0)).join('');
    return `${CHALLENGE_ORIGIN}/#c=1.${state.isHardMode ? 'h' : 'n'}.${state.score}.${callsign}.${targets}`;
}

// Returns { hard, score, callsign, items, images }, or null if the link is no good
function parseChallenge(code) {
    const match = /^1\.([nh])\.(\d{1,6})\.([A-Za-z0-9_-]{1,16})\.((?:[0-9a-z]{6}\d){1,5})$/.exec(code);
    if (!match) return null;
    const targets = match[4].match(/.{7}/g);
    const items = targets.map(t => equipmentData.find(eq => equipmentCode(eq.name) === t.slice(0, 6)));
    if (items.includes(undefined) || new Set(items).size !== items.length) return null;
    return {
        hard: match[1] === 'h',
        score: Number(match[2]),
        callsign: match[3] === '-' ? '' : sanitiseCallsign(match[3]),
        items,
        images: targets.map(t => Number(t[6]))
    };
}

// Replaying known answers shouldn't earn XP or medals, so remember recent target sets
function targetsKey(items) {
    return items.map(eq => equipmentCode(eq.name)).sort().join('');
}

function getPlayedTargets() {
    try {
        const played = JSON.parse(localStorage.getItem(CHALLENGE_PLAYED_KEY));
        return Array.isArray(played) ? played : [];
    } catch (e) {
        return [];
    }
}

function hasPlayedTargets(items) {
    return getPlayedTargets().includes(targetsKey(items));
}

function markTargetsPlayed(items) {
    const key = targetsKey(items);
    const played = [key, ...getPlayedTargets().filter(k => k !== key)].slice(0, 100);
    try { localStorage.setItem(CHALLENGE_PLAYED_KEY, JSON.stringify(played)); } catch (e) { /* storage blocked */ }
}

function readChallengeFromUrl() {
    if (!location.hash.startsWith('#c=')) return;
    const challenge = parseChallenge(location.hash.slice(3));
    // Clear it, so refreshing doesn't bring the challenge back
    history.replaceState(null, '', location.pathname + location.search);
    if (!challenge) {
        showAuthToast("That challenge link isn't valid or is out of date.");
        return;
    }
    pendingChallenge = challenge;
    if (screens.start.classList.contains('active')) showPendingChallenge();
}

function showPendingChallenge() {
    if (!pendingChallenge) return;
    const { callsign, score, hard, items } = pendingChallenge;
    document.getElementById('challenge-from').textContent = `${callsign || 'A friend'} scored`;
    document.getElementById('challenge-score').textContent = score.toLocaleString();
    document.getElementById('challenge-info').textContent =
        `Beat it on the same ${items.length === 1 ? 'target' : `${items.length} targets`}${hard ? ', in Hard Mode' : ''}.`;
    document.getElementById('challenge-replay-note').classList.toggle('hidden', !hasPlayedTargets(items));
    document.getElementById('challenge-modal').classList.remove('hidden');
}

function setupChallenge() {
    const close = () => document.getElementById('challenge-modal').classList.add('hidden');
    document.getElementById('challenge-accept-btn').addEventListener('click', () => {
        const challenge = pendingChallenge;
        pendingChallenge = null;
        close();
        hideGameOptionsModal();
        startGame(false, null, null, challenge);
    });
    document.getElementById('challenge-decline-btn').addEventListener('click', () => {
        pendingChallenge = null;
        close();
    });

    // Phones: the system share sheet reaches every messaging app
    const nativeBtn = document.getElementById('share-native-btn');
    if (navigator.share && window.matchMedia('(pointer: coarse)').matches) {
        nativeBtn.classList.remove('hidden');
        nativeBtn.addEventListener('click', () => {
            navigator.share({ text: generateShareText() }).catch(() => { /* closed by the player */ });
        });
    }

    window.addEventListener('hashchange', readChallengeFromUrl);
}

// Debrief: who won, and what the share bar is offering
function renderChallengeResult() {
    const el = document.getElementById('challenge-result');
    el.classList.toggle('hidden', !state.challenge);
    if (state.ranked) {
        el.textContent = 'Saving your result…'; // finishRankedGame() writes the outcome
        el.classList.remove('won');
    } else if (state.challenge) {
        const rival = state.challenge.callsign || 'your friend';
        const gap = state.score - state.challenge.score;
        const verdict = gap > 0 ? `You beat ${rival} by ${gap.toLocaleString()}`
            : gap < 0 ? `${state.challenge.callsign || 'Your friend'} wins by ${(-gap).toLocaleString()}`
            : `A draw with ${rival}`;
        el.textContent = verdict + (state.challengeReplay ? ' · Replay, so no XP' : '');
        el.classList.toggle('won', gap > 0);
    }

    // Own games count as played too, so opening your own link can't earn XP twice
    if (!state.isDailyMode && !state.isReviewMode && !state.isLastStand) markTargetsPlayed(state.gameData);

    document.getElementById('share-label').textContent = state.isDailyMode ? 'SHARE YOUR SCORE'
        : state.isLastStand ? 'SHARE YOUR RUN'
        : state.challenge ? 'SEND YOUR SCORE BACK' : 'CHALLENGE A FRIEND';
    document.getElementById('share-hint').classList.toggle('hidden', state.isDailyMode || state.isLastStand);
}

function shareToX() {
    const text = generateShareText();
    window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
}

function shareToWhatsApp() {
    const text = generateShareText();
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
}

async function copyShareText() {
    const text      = generateShareText();
    const copyBtn   = document.getElementById('share-copy-btn');
    const copyLabel = document.getElementById('share-copy-label');
    let copied = true;
    try {
        await navigator.clipboard.writeText(text);
    } catch (e) {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity  = '0';
        document.body.appendChild(ta);
        ta.focus();
        ta.select();
        copied = document.execCommand('copy');
        document.body.removeChild(ta);
    }
    copyBtn.classList.toggle('copied', copied);
    copyLabel.textContent = copied ? 'COPIED!' : 'FAILED';
    setTimeout(() => {
        copyBtn.classList.remove('copied');
        copyLabel.textContent = 'COPY';
    }, 2500);
}

// ============================================================
// GLOBAL LEADERBOARD — Firebase / Firestore integration
// ============================================================

// ── Helpers ─────────────────────────────────────────────────

/** Week key = the game-week's Monday, e.g. "W20260706" (Monday-based, UTC game-week) */
function getWeekKey() {
    return weekKeyFromDate(getGameDayDate());
}

/** Month key e.g. "2026-05" (UTC game-month) */
function getMonthKey() {
    return monthKeyFromDate(getGameDayDate());
}

/** Strip anything that is not a letter, digit, hyphen or underscore */
function sanitiseCallsign(raw) {
    return (raw || '').trim().replace(/[^A-Za-z0-9\-_]/g, '').substring(0, 16).toUpperCase();
}

/** 1→"1st", 2→"2nd", 150→"150th" */
function ordinalSuffix(n) {
    const s = ['th', 'st', 'nd', 'rd'];
    const v = n % 100;
    return n + (s[(v - 20) % 10] || s[v] || s[0]);
}

/** Minimal HTML escape so callsigns cannot inject markup */
function escapeHtml(str) {
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

// ── Firestore submission ─────────────────────────────────────

/**
 * Get (or create on first use) a stable per-installation device ID stored
 * in localStorage. This is a random UUID — NOT a hardware identifier —
 * used purely to distinguish leaderboard submissions from different devices
 * that happen to choose the same callsign.
 */
function getOrCreateDeviceId() {
    let id = localStorage.getItem('dg_device_id');
    if (!id) {
        id = (window.crypto && typeof window.crypto.randomUUID === 'function')
            ? window.crypto.randomUUID()
            : 'dg-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10);
        localStorage.setItem('dg_device_id', id);
    }
    return id;
}

// ── Authentication (Google sign-in via anonymous-account linking) ──
// Every player gets an anonymous Firebase user on load, so submissions carry a
// stable UID from day one. "Sign in with Google" LINKS the Google account onto
// that anonymous user — same UID, so nothing keyed to it is lost. If the Google
// account already owns a different UID (signed in on another device first),
// linking fails with credential-already-in-use and we switch to that account.

function initAuth() {
    if (typeof auth === 'undefined') return; // Firebase scripts not loaded

    // Arriving from an emailed sign-in link: finish that sign-in instead of
    // starting a throwaway anonymous session first.
    const arrivedViaEmailLink = auth.isSignInWithEmailLink(window.location.href);
    readSquadInviteFromUrl(); // #squad=CODE waits here until the auth state is known

    auth.onAuthStateChanged(user => {
        if (!user) {
            if (emailLinkInProgress) return; // completeEmailLinkSignIn() decides
            // First visit, or just signed out → start a fresh anonymous session
            auth.signInAnonymously().catch(e => console.warn('[Auth] Anonymous sign-in failed:', e));
            return;
        }
        console.log('[Auth]', user.isAnonymous ? 'Anonymous session' : `Signed in: ${user.displayName || user.email}`, user.uid);
        updateAuthUI(user);
        onSquadAuthChange();
        // Signed-in load (incl. returning from redirect sign-in, or switching to an
        // existing Google account): reconcile cloud and local progress.
        // The XP back-fill waits for that merge so a second device doesn't
        // repeat a back-fill the first one already did.
        if (!user.isAnonymous) syncFromCloud().then(ensureXpBackfill);
        else ensureXpBackfill();
    });

    // Completes the mobile signInWithRedirect flow after the page reloads;
    // resolves (with no user) immediately in the normal popup case.
    auth.getRedirectResult().catch(e => {
        if (e.code === 'auth/credential-already-in-use') return auth.signInWithCredential(e.credential);
        throw e;
    }).catch(e => console.warn('[Auth] Redirect sign-in failed:', e));

    if (arrivedViaEmailLink) {
        emailLinkInProgress = true;
        completeEmailLinkSignIn();
    }

    const chip = document.getElementById('account-chip');
    if (chip) chip.addEventListener('click', () => {
        const user = auth.currentUser;
        if (user && !user.isAnonymous) {
            signOutOfAccount();
        } else {
            openSignInModal();
        }
    });

    setupSignInModal();
}

async function signOutOfAccount() {
    if (!confirm('Sign out of your account?')) return;
    // Land any pending progress in the cloud before the session goes away
    await pushProfileToCloud();
    // Left in localStorage, the merged progress would be visible to the next
    // person on this machine — and merged into THEIR account if they sign in.
    const wipe = confirm(
        'Also remove your progress from this device?\n\n' +
        'OK — recommended on a shared computer. Everything stays saved in your account.\n' +
        'Cancel — keep playing here as a guest with your current progress.'
    );
    if (wipe) {
        [DAILY_STORAGE_KEY, PROFILE_STORAGE_KEY, 'dg_callsign', 'dg_device_id']
            .forEach(k => localStorage.removeItem(k));
    }
    try { await auth.signOut(); } catch (e) { console.warn('[Auth] Sign-out failed:', e); }
    // Reload after a wipe so every screen rebuilds from the blank slate
    if (wipe) location.reload();
}

// ── Sign-in modal: Google or passwordless email link ──

function openSignInModal() {
    const modal = document.getElementById('signin-modal');
    if (!modal) { signInWithGoogle(); return; }
    showEmailSentState(null);
    const input = document.getElementById('signin-email-input');
    if (input) input.value = localStorage.getItem(EMAIL_FOR_SIGNIN_KEY) || '';
    modal.classList.remove('hidden');
}

function closeSignInModal() {
    document.getElementById('signin-modal')?.classList.add('hidden');
}

// null → show the email form; an address → show the "check your inbox" panel
function showEmailSentState(address) {
    const form = document.getElementById('signin-email-form');
    const sent = document.getElementById('signin-email-sent');
    if (!form || !sent) return;
    form.classList.toggle('hidden', !!address);
    sent.classList.toggle('hidden', !address);
    if (address) document.getElementById('signin-sent-address').textContent = address;
}

function setupSignInModal() {
    const modal = document.getElementById('signin-modal');
    if (!modal) return;

    document.getElementById('signin-close-btn')?.addEventListener('click', closeSignInModal);
    modal.addEventListener('click', e => { if (e.target === modal) closeSignInModal(); });
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && !modal.classList.contains('hidden')) closeSignInModal();
    });

    document.getElementById('signin-google-btn')?.addEventListener('click', () => {
        closeSignInModal();
        signInWithGoogle();
    });

    document.getElementById('signin-email-form')?.addEventListener('submit', async e => {
        e.preventDefault();
        const input = document.getElementById('signin-email-input');
        const btn   = document.getElementById('signin-email-btn');
        const email = (input.value || '').trim();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            showAuthToast('Please enter a valid email address.');
            input.focus();
            return;
        }
        btn.disabled = true;
        const label = btn.textContent;
        btn.textContent = 'SENDING…';
        try {
            await sendEmailSignInLink(email);
            showEmailSentState(email);
        } catch (err) {
            console.error('[Auth] Email link send failed:', err);
            showAuthToast(err.code === 'auth/invalid-email'
                ? 'That email address looks invalid.'
                : err.code === 'auth/quota-exceeded' || err.code === 'auth/too-many-requests'
                    ? 'Too many sign-in emails sent — please try again later.'
                    : 'Couldn\'t send the email — please try again.');
        } finally {
            btn.disabled = false;
            btn.textContent = label;
        }
    });

    document.getElementById('signin-email-retry')?.addEventListener('click', () => {
        showEmailSentState(null);
        document.getElementById('signin-email-input')?.focus();
    });

    document.getElementById('signin-terms-link')?.addEventListener('click', e => {
        e.preventDefault();
        document.getElementById('terms-modal')?.classList.remove('hidden');
    });
}

// ── Email link (passwordless) sign-in ──
// Like Google, the email account is LINKED onto the player's anonymous user so
// the UID — and every leaderboard entry keyed to it — is kept. If the email
// already belongs to an account (signed up on another device, or the same
// address used with Google), we sign in to that account instead.

const EMAIL_FOR_SIGNIN_KEY = 'dg_email_for_signin';
let emailLinkInProgress = false;

function sendEmailSignInLink(email, { signInOnly = false } = {}) {
    // The link returns to this exact page; signInOnly marks a resend after
    // linking was refused, so the next attempt goes straight to sign-in.
    const url = new URL(window.location.origin + window.location.pathname);
    if (signInOnly) url.searchParams.set('dgSignIn', '1');
    localStorage.setItem(EMAIL_FOR_SIGNIN_KEY, email);
    return auth.sendSignInLinkToEmail(email, { url: url.toString(), handleCodeInApp: true });
}

function firstAuthState() {
    return new Promise(resolve => {
        const unsubscribe = auth.onAuthStateChanged(user => { unsubscribe(); resolve(user); });
    });
}

// Strip oobCode/apiKey/etc. so a refresh or shared URL doesn't retry the link
function clearEmailLinkFromUrl() {
    history.replaceState(null, '', window.location.origin + window.location.pathname + window.location.hash);
}

async function completeEmailLinkSignIn() {
    const link = window.location.href;
    const signInOnly = new URL(link).searchParams.get('dgSignIn') === '1';
    try {
        let email = localStorage.getItem(EMAIL_FOR_SIGNIN_KEY);
        if (!email) {
            // Link opened on a different device/browser than it was requested on
            email = (prompt('To finish signing in, please confirm the email address the link was sent to:') || '').trim();
            if (!email) {
                clearEmailLinkFromUrl();
                showAuthToast('Sign-in cancelled.');
                return;
            }
        }

        const user = await firstAuthState();
        const credential = firebase.auth.EmailAuthProvider.credentialWithLink(email, link);

        if (user && user.isAnonymous && !signInOnly) {
            try {
                await user.linkWithCredential(credential); // upgrade in place — UID preserved
                localStorage.removeItem(EMAIL_FOR_SIGNIN_KEY);
                clearEmailLinkFromUrl();
                updateAuthUI(auth.currentUser);
                syncFromCloud(); // linking doesn't re-fire onAuthStateChanged
                showAuthToast('Signed in as ' + email);
                return;
            } catch (err) {
                if (err.code !== 'auth/email-already-in-use' &&
                    err.code !== 'auth/credential-already-in-use' &&
                    err.code !== 'auth/provider-already-linked') throw err;
                // This email already has an account → fall through and sign in to it
            }
        }

        try {
            await auth.signInWithEmailLink(email, link);
        } catch (err) {
            // The refused link attempt may have used up this one-time link.
            // Send a fresh one that signs straight in.
            if (err.code === 'auth/invalid-action-code' && !signInOnly && user && user.isAnonymous) {
                await sendEmailSignInLink(email, { signInOnly: true });
                clearEmailLinkFromUrl();
                showAuthToast('This email already has an account — we\'ve sent a new link to sign in to it.');
                return;
            }
            throw err;
        }
        localStorage.removeItem(EMAIL_FOR_SIGNIN_KEY);
        clearEmailLinkFromUrl();
        showAuthToast('Signed in as ' + email);
        // onAuthStateChanged fires for the (different) signed-in user and syncs
    } catch (err) {
        console.error('[Auth] Email link sign-in failed:', err);
        clearEmailLinkFromUrl();
        showAuthToast(err.code === 'auth/invalid-action-code' || err.code === 'auth/expired-action-code'
            ? 'That sign-in link has expired or was already used — please request a new one.'
            : err.code === 'auth/invalid-email'
                ? 'That email doesn\'t match the one the link was sent to.'
                : 'Sign-in failed — please try again.');
    } finally {
        emailLinkInProgress = false;
        // Never leave the player without a session (needed for leaderboard posts)
        if (!auth.currentUser) {
            auth.signInAnonymously().catch(e => console.warn('[Auth] Anonymous sign-in failed:', e));
        }
    }
}

async function signInWithGoogle() {
    const provider = new firebase.auth.GoogleAuthProvider();
    const startedAt = Date.now();
    try {
        const user = auth.currentUser;
        if (user && user.isAnonymous) {
            await user.linkWithPopup(provider); // upgrade in place — UID preserved
        } else {
            await auth.signInWithPopup(provider);
        }
        updateAuthUI(auth.currentUser);
        // Linking doesn't re-fire onAuthStateChanged (same UID), so sync explicitly
        syncFromCloud();
    } catch (e) {
        // A popup that "closed itself" within ~3s was killed by the browser
        // (tracking prevention / embedded webview), not dismissed by the user —
        // Firebase reports both as popup-closed-by-user, so use timing to tell
        // them apart and retry via full-page redirect.
        const popupDied = e.code === 'auth/popup-blocked' ||
            (e.code === 'auth/popup-closed-by-user' && Date.now() - startedAt < 3000);

        if (e.code === 'auth/credential-already-in-use') {
            // This Google account already has its own UID from another device —
            // switch to it (the current anonymous session is abandoned).
            try {
                await auth.signInWithCredential(e.credential);
            } catch (e2) {
                console.error('[Auth] Account switch failed:', e2);
                showAuthToast('Sign-in failed — please try again.');
            }
        } else if (popupDied) {
            try {
                const u = auth.currentUser;
                if (u && u.isAnonymous) await u.linkWithRedirect(provider);
                else await auth.signInWithRedirect(provider);
            } catch (e2) {
                console.error('[Auth] Redirect fallback failed:', e2);
                showAuthToast('Sign-in failed — your browser may be blocking pop-ups.');
            }
        } else if (e.code !== 'auth/popup-closed-by-user' && e.code !== 'auth/cancelled-popup-request') {
            console.error('[Auth] Google sign-in failed:', e);
            showAuthToast('Sign-in failed: ' + (e.code || 'unknown error'));
        }
    }
}

function updateAuthUI(user) {
    const chip = document.getElementById('account-chip');
    if (!chip) return;
    const label  = document.getElementById('account-chip-label');
    const icon   = document.getElementById('account-chip-icon');
    const avatar = document.getElementById('account-chip-avatar');

    const signedIn = !!user && !user.isAnonymous;
    chip.classList.toggle('signed-in', signedIn);
    if (signedIn) {
        const fullName = user.displayName || user.email || 'Signed in';
        const shortName = fullName.slice(0, 3).toUpperCase() + '…';
        if (label) label.textContent = shortName;
        chip.title = `Signed in as ${fullName} — click to sign out`;
        if (avatar) {
            avatar.classList.toggle('hidden', !user.photoURL);
            if (user.photoURL) avatar.src = user.photoURL;
        }
        if (icon) icon.classList.toggle('hidden', !!user.photoURL);
    } else {
        if (label) label.textContent = 'SIGN IN';
        chip.title = 'Playing as guest — sign in';
        if (avatar) avatar.classList.add('hidden');
        if (icon) icon.classList.remove('hidden');
    }
}

// Small transient message near the bottom of the screen (auth feedback only)
function showAuthToast(msg) {
    let el = document.getElementById('auth-toast');
    if (!el) {
        el = document.createElement('div');
        el.id = 'auth-toast';
        document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(showAuthToast._timer);
    showAuthToast._timer = setTimeout(() => el.classList.remove('show'), 4000);
}

// ── Cloud profile sync (Google-signed-in players only) ──────
// Everything that lives in localStorage (daily history/streaks, medals profile,
// callsign) is mirrored to profiles/{uid} in Firestore. Guests stay local-only;
// signing in with Google pulls the cloud copy, merges it with local progress,
// and pushes the merged result back. Merges never inflate: cumulative counters
// take the larger side, sets union, and streak stats are recomputed from the
// merged history rather than trusted from either device.

let profileSyncTimer = null;
let profileSyncInFlight = false;

function isCloudSyncEligible() {
    return typeof auth !== 'undefined' && typeof db !== 'undefined' &&
           auth.currentUser && !auth.currentUser.isAnonymous;
}

// Debounced push — called from saveProfile()/saveDailyData() so every local
// progress change lands in the cloud shortly after, without write-spamming.
function scheduleProfileSync() {
    if (!isCloudSyncEligible()) return;
    clearTimeout(profileSyncTimer);
    profileSyncTimer = setTimeout(pushProfileToCloud, 2000);
}

async function pushProfileToCloud() {
    if (!isCloudSyncEligible()) return;
    clearTimeout(profileSyncTimer);
    try {
        // Read-merge-write in a transaction: a push can only ever ADD to the
        // cloud copy, so a stale device (game open on two machines) can't
        // clobber progress the other one already uploaded.
        const uid = auth.currentUser.uid;
        const ref = db.collection('profiles').doc(uid);
        let merged = null;
        await db.runTransaction(async t => {
            const snap  = await t.get(ref);
            const cloud = snap.exists ? (snap.data() || {}) : {};
            merged = {
                daily    : mergeDailyData(getDailyData(), cloud.daily),
                profile  : mergeProfiles(getProfile(), cloud.profile),
                callsign : localStorage.getItem('dg_callsign') || cloud.callsign || null
            };
            t.set(ref, Object.assign({
                schema   : 1,
                updatedAt: firebase.firestore.FieldValue.serverTimestamp()
            }, merged));
        });
        console.log('[Sync] Profile pushed to cloud (merged).');
        if (merged) publishPublicProfile(uid, merged);
    } catch (e) {
        console.warn('[Sync] Push failed (will retry on next save):', e);
    }
}

// ── Public profile card (what OTHER players see from the leaderboard) ──
// profiles/{uid} is private: it holds the full daily history and attempt locks.
// publicProfiles/{uid} is a small world-readable summary derived from it —
// callsign, headline daily stats and earned medal tiers, nothing else. It is a
// separate write (not part of the sync transaction) so a missing security rule
// for this collection can never break the private profile sync.

function buildPublicProfile(daily, profile, callsign) {
    const stats = (daily && daily.stats) || {};
    const history = (daily && daily.history) || {};
    const dayKeys = Object.keys(history);
    const p = Object.assign(getDefaultProfile(), profile);

    const medals = {};
    MEDALS.forEach(m => {
        const st = getMedalProgress(m, p);
        if (st.unlocked) medals[m.id] = st.tierIndex;
    });

    return {
        schema        : 1,
        callsign      : String(callsign || 'PLAYER').slice(0, 32),
        bestDailyScore: Math.max(stats.bestScore || 0, p.bestDailyScore || 0),
        averageScore  : stats.averageScore || 0,
        totalDays     : stats.totalDays || 0,
        // currentStreak is only true as of lastPlayedKey — the viewer treats it
        // as lapsed once that day is older than yesterday
        currentStreak : stats.currentStreak || 0,
        lastPlayedKey : dayKeys.length ? String(Math.max(...dayKeys.map(k => parseInt(k)))) : null,
        longestStreak : Math.max(stats.longestStreak || 0, p.longestStreak || 0),
        medals        : medals,
        xp            : getCareerXp(p)   // career XP — the viewer derives the rank from it
    };
}

async function publishPublicProfile(uid, merged) {
    try {
        const pub = buildPublicProfile(merged.daily, merged.profile, merged.callsign);
        pub.updatedAt = firebase.firestore.FieldValue.serverTimestamp();
        const ref = db.collection('publicProfiles').doc(uid);
        try {
            await ref.set(pub);
        } catch (e) {
            // Security rules that don't allow the `xp` field yet reject the whole
            // write — publish the rest so the card doesn't go stale meanwhile.
            console.warn('[Sync] Public profile rejected with xp, retrying without:', e);
            delete pub.xp;
            await ref.set(pub);
        }
    } catch (e) {
        console.warn('[Sync] Public profile publish failed:', e);
    }
}

// Whether a streak that was `streak` days long on `lastPlayedKey` is still alive
function liveStreak(streak, lastPlayedKey) {
    if (!streak || !lastPlayedKey) return 0;
    return parseInt(lastPlayedKey) >= prevDayKey(getTodaysSeed()) ? streak : 0;
}

// Fallback card for guests (no public profile): rebuild what we can from the
// scores they have posted to the leaderboard, which are already public.
async function fetchLeaderboardDerivedProfile(uid, deviceId) {
    const col = db.collection('leaderboards');
    const query = uid ? col.where('uid', '==', uid) : col.where('deviceId', '==', deviceId);
    const snap = await query.limit(400).get();

    const history = {};
    let xp = null; // career XP only grows, so the highest posted value is the latest
    snap.forEach(doc => {
        const d = doc.data();
        if (typeof d.xp === 'number') xp = Math.max(xp || 0, d.xp);
        if (!d.dateKey || typeof d.score !== 'number') return;
        if (!history[d.dateKey] || d.score > history[d.dateKey].score) history[d.dateKey] = { score: d.score };
    });
    const dayKeys = Object.keys(history);
    if (dayKeys.length === 0) return null;

    const stats = calculateDailyStats(history);
    return {
        bestDailyScore: stats.bestScore,
        averageScore  : stats.averageScore,
        totalDays     : stats.totalDays,
        currentStreak : stats.currentStreak,
        lastPlayedKey : String(Math.max(...dayKeys.map(k => parseInt(k)))),
        longestStreak : stats.longestStreak,
        medals        : null,  // medals live on the device for guests
        xp            : xp     // null for scores posted before the XP system
    };
}

let playerProfileRequest = 0;

async function openPlayerProfile({ uid, deviceId, name }) {
    const modal = document.getElementById('player-profile-modal');
    const body  = document.getElementById('player-profile-body');
    const title = document.getElementById('player-profile-name');
    if (!modal || !body || !title || typeof db === 'undefined') return;

    const request = ++playerProfileRequest; // ignore a slow response for a card since closed/replaced
    title.textContent = name || 'PLAYER';
    body.innerHTML = '<div class="pp-note">Loading service record…</div>';
    modal.classList.remove('hidden');

    let data = null, verified = false, failed = false;
    try {
        if (uid) {
            const snap = await db.collection('publicProfiles').doc(uid).get();
            if (snap.exists) { data = snap.data(); verified = true; }
        }
    } catch (e) {
        console.warn('[Profile] Public profile read failed:', e);
    }
    if (!data) {
        try {
            data = await fetchLeaderboardDerivedProfile(uid, deviceId);
        } catch (e) {
            console.warn('[Profile] Leaderboard lookup failed:', e);
            failed = true;
        }
    }
    if (request !== playerProfileRequest) return;

    if (!data) {
        body.innerHTML = `<div class="pp-note">${failed
            ? "⚠️ Couldn't load this player's record.<br>Check your connection and try again."
            : 'No record found for this player.'}</div>`;
        return;
    }

    // Your own card: this device knows your current XP, which is fresher than
    // anything published (and covers scores posted before the XP system).
    const isOwnCard = (uid && typeof auth !== 'undefined' && auth.currentUser && uid === auth.currentUser.uid)
        || (deviceId && deviceId === localStorage.getItem('dg_device_id'));
    if (isOwnCard) {
        data = Object.assign({}, data, { xp: Math.max(data.xp || 0, getCareerXp(getProfile())) });
    }

    // Squad control for other signed-in players (needs the squad list loaded)
    const ratingsHTML = verified && uid ? await playerRatingsHTML(uid) : '';
    if (request !== playerProfileRequest) return;
    let squadHTML = '';
    if (verified && uid && squadUid()) {
        await Promise.all([loadSquad(), loadDuels()]);
        if (request !== playerProfileRequest) return;
    }
    if (verified && uid) squadHTML = playerCardSquadHTML(uid, data.callsign || name);

    body.innerHTML = squadHTML + ratingsHTML + playerProfileHTML(data, verified);
}

function playerProfileHTML(d, verified) {
    const num = v => Number(v || 0).toLocaleString();
    const stat = (icon, value, label) => `
        <div class="stat-card">
            <div class="stat-icon">${icon}</div>
            <div class="stat-value">${value}</div>
            <div class="stat-label">${label}</div>
        </div>`;

    // Career rank: from the public profile (signed in) or the latest posted score (guest)
    let html = (typeof d.xp === 'number')
        ? `<div class="rank-summary pp-rank">${rankSummaryHTML(d.xp)}</div>` : '';

    html += `<div class="stats-dashboard pp-stats">
        ${stat('🏆', num(d.bestDailyScore), 'Best Score')}
        ${stat('📊', num(d.averageScore), 'Average')}
        ${stat('🔥', num(liveStreak(d.currentStreak, d.lastPlayedKey)), 'Day Streak')}
        ${stat('⚡', num(d.longestStreak), 'Longest Streak')}
        ${stat('⭐', num(d.totalDays), 'Total Days')}
    </div>`;

    if (verified) {
        const earned = MEDALS
            .filter(m => d.medals && Number.isInteger(d.medals[m.id]) && d.medals[m.id] >= 0)
            .map(m => {
                const tierLabel = MEDAL_TIER_LABELS[Math.min(d.medals[m.id], MEDAL_TIER_LABELS.length - 1)];
                const st = { fraction: 1, unlocked: true, tierLabel };
                return `<div class="award-card unlocked tier-${tierLabel.toLowerCase()} pp-medal">
                    ${awardMedalHTML(m, st)}
                    <span class="award-name">${escapeHtml(m.name)}</span>
                    <span class="award-tier">${tierLabel}</span>
                </div>`;
            });
        html += `<h3 class="pp-heading">MEDALS</h3>` + (earned.length
            ? `<div class="pp-medals">${earned.join('')}</div>`
            : `<div class="pp-note">No medals earned yet.</div>`);
    } else {
        html += `<div class="pp-note">Guest player — stats are from scores posted to the leaderboard.
            Medals and duels are for signed-in players.</div>`;
    }
    return html;
}

function closePlayerProfile() {
    playerProfileRequest++;
    document.getElementById('player-profile-modal')?.classList.add('hidden');
}

// ── Squad (friends) ──────────────────────────────────────────
// Signed-in players can add each other to their squad and see each other's
// medals, rank and streak. Two collections, both guarded by security rules:
//   squadCodes/{CODE}  { uid, createdAt }  a player's share code; read by any
//                      signed-in player, written once by its owner
//   squadLinks/{a_b}   one doc per pair (uids sorted, joined by "_"):
//                      { members:[a,b], from, to, status:'pending'|'accepted',
//                        names:{uid:callsign}, createdAt, acceptedAt }
//                      read by its two members only; created by `from`,
//                      accepted by `to`, deleted by either (decline / remove)
// Everything shown about a squadmate comes from their public profile, which
// anyone can already open from the leaderboard; nothing private is shared.

const SQUAD_MAX = 50;
const SQUAD_CODE_ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'; // no 0/O, 1/I/L
const SQUAD_CODE_LENGTH = 6;

const squadState = {
    loaded: false,
    loading: null,       // in-flight load promise
    error: null,         // 'rules' (not switched on yet) | 'network' | null
    code: null,
    links: [],           // squadLinks docs: { id, ...data }
    profiles: {},        // uid → public profile (or null when they have none)
    today: {},           // uid → today's daily score, when posted
    pendingInvite: null  // code from a #squad= link, waiting for sign-in
};

function squadUid() {
    return (typeof auth !== 'undefined' && auth.currentUser && !auth.currentUser.isAnonymous)
        ? auth.currentUser.uid : null;
}

function squadPairId(a, b) {
    return a < b ? `${a}_${b}` : `${b}_${a}`;
}

function normaliseSquadCode(raw) {
    return String(raw || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, SQUAD_CODE_LENGTH);
}

function squadCallsign() {
    return sanitiseCallsign(localStorage.getItem('dg_callsign')) || 'PLAYER';
}

function squadErrorKind(e) {
    return e && e.code === 'permission-denied' ? 'rules' : 'network';
}

// This player's code: the one already on file, or a new one
async function ensureSquadCode() {
    const uid = squadUid();
    if (!uid) return null;
    const cacheKey = 'dg_squad_code_' + uid;
    const cached = localStorage.getItem(cacheKey);
    if (cached) return cached;

    const mine = await db.collection('squadCodes').where('uid', '==', uid).limit(1).get();
    if (!mine.empty) {
        localStorage.setItem(cacheKey, mine.docs[0].id);
        return mine.docs[0].id;
    }
    for (let attempt = 0; attempt < 5; attempt++) {
        const bytes = new Uint32Array(SQUAD_CODE_LENGTH);
        crypto.getRandomValues(bytes);
        const code = Array.from(bytes, n => SQUAD_CODE_ALPHABET[n % SQUAD_CODE_ALPHABET.length]).join('');
        const ref = db.collection('squadCodes').doc(code);
        const taken = await db.runTransaction(async t => {
            const snap = await t.get(ref);
            if (snap.exists) return true;
            t.set(ref, { uid, createdAt: firebase.firestore.FieldValue.serverTimestamp() });
            return false;
        });
        if (!taken) {
            localStorage.setItem(cacheKey, code);
            return code;
        }
    }
    throw new Error('Could not create a squad code');
}

// Load code, links, squadmates' public profiles and today's daily scores
function loadSquad(force = false) {
    if (!squadUid()) {
        Object.assign(squadState, { loaded: false, code: null, links: [], profiles: {}, today: {}, error: null });
        updateSquadBadges();
        return Promise.resolve();
    }
    if (squadState.loading) return squadState.loading;
    if (squadState.loaded && !force) return Promise.resolve();

    squadState.loading = (async () => {
        const uid = squadUid();
        try {
            const [code, snap] = await Promise.all([
                ensureSquadCode(),
                db.collection('squadLinks').where('members', 'array-contains', uid).get()
            ]);
            squadState.code = code;
            squadState.links = snap.docs.map(d => Object.assign({ id: d.id }, d.data()));

            const others = squadState.links.map(l => squadOther(l));
            const dateKey = getTodaysSeed().toString();
            const profiles = {}, today = {};
            await Promise.all(others.map(async other => {
                const [pub, lb] = await Promise.all([
                    db.collection('publicProfiles').doc(other).get().catch(() => null),
                    db.collection('leaderboards').doc(`${dateKey}_${other}`).get().catch(() => null)
                ]);
                profiles[other] = pub && pub.exists ? pub.data() : null;
                if (lb && lb.exists && typeof lb.data().score === 'number') today[other] = lb.data().score;
            }));
            Object.assign(squadState, { profiles, today, loaded: true, error: null });
        } catch (e) {
            console.warn('[Squad] Load failed:', e);
            squadState.error = squadErrorKind(e);
        } finally {
            squadState.loading = null;
        }
        updateSquadBadges();
        renderSquadPage();
    })();
    return squadState.loading;
}

function squadOther(link) {
    const uid = squadUid();
    return link.members[0] === uid ? link.members[1] : link.members[0];
}

function squadLinkWith(otherUid) {
    const uid = squadUid();
    if (!uid || !otherUid) return null;
    const id = squadPairId(uid, otherUid);
    return squadState.links.find(l => l.id === id) || null;
}

function squadmates() {
    return squadState.links.filter(l => l.status === 'accepted');
}

function squadIncoming() {
    const uid = squadUid();
    return squadState.links.filter(l => l.status === 'pending' && l.to === uid);
}

// Send a request to a player by uid. Returns a message for the player.
async function sendSquadRequest(otherUid, otherName) {
    const uid = squadUid();
    if (!uid) return 'Sign in to build your squad.';
    if (otherUid === uid) return "That's your own code.";
    await loadSquad();
    const existing = squadLinkWith(otherUid);
    if (existing) {
        if (existing.status === 'accepted') return `${otherName || 'They'} are already in your squad.`;
        if (existing.to === uid) return acceptSquadRequest(existing.id);
        return 'Request already sent.';
    }
    if (squadState.links.length >= SQUAD_MAX) return `Your squad is full (${SQUAD_MAX}).`;

    const id = squadPairId(uid, otherUid);
    const members = uid < otherUid ? [uid, otherUid] : [otherUid, uid];
    const doc = {
        members, from: uid, to: otherUid, status: 'pending',
        names: { [uid]: squadCallsign() },
        createdAt: firebase.firestore.FieldValue.serverTimestamp()
    };
    try {
        await db.collection('squadLinks').doc(id).set(doc);
    } catch (e) {
        console.warn('[Squad] Request failed:', e);
        return e.code === 'permission-denied'
            ? "Couldn't send that player a request. If they've sent you one, it's in your requests."
            : "Couldn't send the request. Check your connection and try again.";
    }
    squadState.links.push(Object.assign({ id }, doc));
    renderSquadPage();
    return `Request sent to ${otherName || 'that player'}.`;
}

async function sendSquadRequestByCode(rawCode) {
    const code = normaliseSquadCode(rawCode);
    if (code.length !== SQUAD_CODE_LENGTH) return `Squad codes are ${SQUAD_CODE_LENGTH} letters and numbers.`;
    if (code === squadState.code) return "That's your own code.";
    let snap;
    try {
        snap = await db.collection('squadCodes').doc(code).get();
    } catch (e) {
        return squadErrorKind(e) === 'rules' ? 'Squads are not switched on yet.' : "Couldn't check that code. Check your connection.";
    }
    if (!snap.exists) return `No player has the code ${code}.`;
    const otherUid = snap.data().uid;
    let name = null;
    try {
        const pub = await db.collection('publicProfiles').doc(otherUid).get();
        if (pub.exists) name = pub.data().callsign;
    } catch (e) { /* name is optional */ }
    return sendSquadRequest(otherUid, name);
}

async function acceptSquadRequest(linkId) {
    const link = squadState.links.find(l => l.id === linkId);
    if (!link) return 'That request is no longer there.';
    const names = Object.assign({}, link.names, { [squadUid()]: squadCallsign() });
    try {
        await db.collection('squadLinks').doc(linkId).update({
            status: 'accepted', names,
            acceptedAt: firebase.firestore.FieldValue.serverTimestamp()
        });
    } catch (e) {
        console.warn('[Squad] Accept failed:', e);
        return "Couldn't accept. Check your connection and try again.";
    }
    Object.assign(link, { status: 'accepted', names });
    await loadSquad(true); // pull their profile and today's score
    return `${squadName(link)} joined your squad.`;
}

// Decline, cancel or remove: all delete the pair's doc
async function removeSquadLink(linkId) {
    try {
        await db.collection('squadLinks').doc(linkId).delete();
    } catch (e) {
        console.warn('[Squad] Remove failed:', e);
        return "Couldn't update your squad. Check your connection and try again.";
    }
    squadState.links = squadState.links.filter(l => l.id !== linkId);
    renderSquadPage();
    updateSquadBadges();
    return null;
}

function squadName(link) {
    const other = squadOther(link);
    const pub = squadState.profiles[other];
    return (pub && pub.callsign) || (link.names && link.names[other]) || 'PLAYER';
}

// Count of incoming requests on the SQUAD tab and the Service Record button
function updateSquadBadges() {
    const n = squadUid() ? squadIncoming().length : 0;
    document.querySelectorAll('[data-squad-badge]').forEach(el => {
        el.textContent = n ? String(n) : '';
        el.hidden = !n;
        el.setAttribute('aria-label', n ? `${n} squad request${n === 1 ? '' : 's'}` : '');
    });
}

function squadInviteLink() {
    return `${location.origin}${location.pathname}#squad=${squadState.code}`;
}

async function shareSquadCode() {
    const url = squadInviteLink();
    const text = `Join my squad on Defence Guesser. My squad code is ${squadState.code}.`;
    if (navigator.share) {
        try { await navigator.share({ title: 'Defence Guesser squad', text, url }); return; }
        catch (e) { if (e.name === 'AbortError') return; }
    }
    try {
        await navigator.clipboard.writeText(`${text} ${url}`);
        showAuthToast('Invite link copied.');
    } catch (e) {
        showAuthToast(`Your squad code is ${squadState.code}`);
    }
}

// ── SQUAD page ───────────────────────────────────────────────

function renderSquadPage() {
    const root = document.getElementById('sr-squad');
    if (!root) return;

    if (!squadUid()) {
        root.innerHTML = `
            <div class="sq-intro">
                <h3 class="sr-file-heading">Squad</h3>
                <p>Add other players to your squad to see each other's rank, medals and streaks, and compare daily scores.</p>
                <p class="sq-muted">Squads need an account, so your squadmates stay linked on every device.</p>
                <button type="button" class="btn primary sq-signin" data-sq-action="signin">SIGN IN TO BUILD YOUR SQUAD</button>
            </div>`;
        return;
    }
    if (squadState.error === 'rules') {
        root.innerHTML = `<p class="sr-empty">Squads aren't switched on yet. Check back soon.</p>`;
        return;
    }
    if (!squadState.loaded) {
        root.innerHTML = squadState.error
            ? `<p class="sr-empty">Couldn't load your squad. Check your connection.
                   <button type="button" class="sr-link" data-sq-action="retry">Try again ›</button></p>`
            : `<p class="sr-empty">Loading your squad…</p>`;
        return;
    }

    const uid = squadUid();
    const incoming = squadIncoming();
    const outgoing = squadState.links.filter(l => l.status === 'pending' && l.from === uid);
    const mates = squadmates().map(l => {
        const other = squadOther(l);
        const pub = squadState.profiles[other] || {};
        return {
            link: l, uid: other, name: squadName(l), pub,
            medals: pub.medals ? Object.keys(pub.medals).length : null,
            streak: liveStreak(pub.currentStreak, pub.lastPlayedKey),
            today: squadState.today[other]
        };
    });
    // Played today first (highest score), then by rank
    mates.sort((a, b) => ((b.today ?? -1) - (a.today ?? -1)) || ((b.pub.xp || 0) - (a.pub.xp || 0)));

    const requestRow = (l, actions) => `
        <div class="sq-request">
            <span class="sq-name">${escapeHtml(squadName(l))}</span>
            <span class="sq-actions">${actions}</span>
        </div>`;

    const requests = incoming.length ? `
        <section class="sr-file-section">
            <h3 class="sr-file-heading"><span class="sr-file-code">!!</span>Requests</h3>
            ${incoming.map(l => requestRow(l, `
                <button type="button" class="sq-btn primary" data-sq-action="accept" data-link="${escapeHtml(l.id)}">ACCEPT</button>
                <button type="button" class="sq-btn" data-sq-action="decline" data-link="${escapeHtml(l.id)}">DECLINE</button>`)).join('')}
        </section>` : '';

    const mateRows = mates.map(m => `
        <div class="sq-mate" role="button" tabindex="0" data-sq-action="profile" data-uid="${escapeHtml(m.uid)}" data-name="${escapeHtml(m.name)}">
            <span class="sq-mate-name">${rankAbbrHTML(m.pub.xp)}${escapeHtml(m.name)}</span>
            <span class="sq-mate-meta">
                ${m.medals !== null ? `<span title="Medals">${m.medals}/${MEDALS.length} medals</span>` : ''}
                <span title="Current streak">${m.streak ? `🔥 ${m.streak}` : 'No streak'}</span>
                ${duelRecordText(duelRecord(m.uid)) ? `<span title="Your duel record against them">⚔️ ${duelRecordText(duelRecord(m.uid))}</span>` : ''}
            </span>
            <span class="sq-mate-today${m.today !== undefined ? ' done' : ''}">${m.today !== undefined ? `✓ ${fmtNum(m.today)}` : 'Not played'}</span>
        </div>`).join('');

    const pendingOut = outgoing.length ? `
        <div class="sq-sent">
            <span class="sr-strip-head"><span>Waiting for reply</span><span>${outgoing.length}</span></span>
            ${outgoing.map(l => requestRow(l, `<button type="button" class="sq-btn" data-sq-action="cancel" data-link="${escapeHtml(l.id)}">CANCEL</button>`)).join('')}
        </div>` : '';

    root.innerHTML = `
        ${requests}
        <section class="sr-file-section">
            <h3 class="sr-file-heading"><span class="sr-file-code">01</span>Your squad code</h3>
            <div class="sq-code-row">
                <span class="sq-code" aria-label="Your squad code ${escapeHtml((squadState.code || '').split('').join(' '))}">${escapeHtml(squadState.code || '------')}</span>
                <button type="button" class="sq-btn primary" data-sq-action="share">${navigator.share ? 'SHARE' : 'COPY LINK'}</button>
            </div>
            <p class="sq-muted">Share it with a friend. They'll send you a request when they enter it.</p>
            <form class="sq-add" data-sq-form="add" autocomplete="off">
                <label class="sr-headline-label" for="sq-add-input">Add a squadmate</label>
                <div class="sq-add-row">
                    <input id="sq-add-input" class="sq-input" maxlength="${SQUAD_CODE_LENGTH + 2}" placeholder="THEIR CODE" spellcheck="false" autocapitalize="characters" inputmode="text">
                    <button type="submit" class="sq-btn primary">ADD</button>
                </div>
                <p class="sq-status" id="sq-status" role="status" aria-live="polite"></p>
            </form>
        </section>
        <section class="sr-file-section">
            <h3 class="sr-file-heading"><span class="sr-file-code">02</span>Squad <span class="sq-count">${mates.length}/${SQUAD_MAX}</span></h3>
            ${mates.length
                ? `<div class="sq-strip-head"><span>Squadmate</span><span>Today's daily</span></div><div class="sq-list">${mateRows}</div>`
                : `<p class="sr-empty">No squadmates yet. Share your code, or tap a player on the daily leaderboard and choose ADD TO SQUAD.</p>`}
            ${pendingOut}
        </section>
        <p class="sr-footnote">Squadmates see your callsign, rank, medals and daily scores. Never your email or name.</p>`;
}

function setupSquad() {
    const root = document.getElementById('sr-squad');
    if (root) {
        root.addEventListener('click', async e => {
            const btn = e.target.closest('[data-sq-action]');
            if (!btn) return;
            const action = btn.dataset.sqAction;
            if (action === 'signin') return openSignInModal();
            if (action === 'retry') return loadSquad(true);
            if (action === 'share') return shareSquadCode();
            if (action === 'profile') return openPlayerProfile({ uid: btn.dataset.uid, name: btn.dataset.name });
            btn.disabled = true;
            let msg = null;
            if (action === 'accept') msg = await acceptSquadRequest(btn.dataset.link);
            if (action === 'decline' || action === 'cancel') msg = await removeSquadLink(btn.dataset.link);
            if (msg) showAuthToast(msg);
            btn.disabled = false;
        });
        root.addEventListener('keydown', e => {
            const row = e.target.closest('.sq-mate');
            if (row && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); row.click(); }
        });
        root.addEventListener('submit', async e => {
            if (!e.target.matches('[data-sq-form="add"]')) return;
            e.preventDefault();
            const input = document.getElementById('sq-add-input');
            const status = document.getElementById('sq-status');
            const submit = e.target.querySelector('button[type="submit"]');
            submit.disabled = true;
            if (status) status.textContent = 'Checking…';
            const msg = await sendSquadRequestByCode(input.value);
            submit.disabled = false;
            // A re-render (request sent) replaces the form, so look the status up again
            const s = document.getElementById('sq-status');
            if (s) s.textContent = msg;
            if (/^Request sent|joined/.test(msg)) {
                const i = document.getElementById('sq-add-input');
                if (i) i.value = '';
            }
        });
    }

    // Player card: ADD TO SQUAD / ACCEPT / REMOVE (card body is re-rendered)
    const card = document.getElementById('player-profile-body');
    if (card) card.addEventListener('click', async e => {
        const btn = e.target.closest('[data-pp-squad]');
        if (!btn) return;
        const { ppSquad: action, uid, name } = btn.dataset;
        btn.disabled = true;
        if (action === 'duel') {
            await startDuelSetup(uid, name);
            btn.disabled = false;
            return;
        }
        let msg = null;
        if (action === 'add') msg = await sendSquadRequest(uid, name);
        if (action === 'accept') msg = await acceptSquadRequest(squadLinkWith(uid)?.id);
        if (action === 'remove' || action === 'cancel') {
            if (action === 'remove' && !confirm(`Remove ${name} from your squad?`)) { btn.disabled = false; return; }
            msg = await removeSquadLink(squadLinkWith(uid)?.id) || (action === 'remove' ? `${name} left your squad.` : 'Request cancelled.');
        }
        if (action === 'block') {
            if (!confirmDuelBlock(uid, name)) { btn.disabled = false; return; }
            msg = await blockDuelPlayer(uid, name);
        }
        if (action === 'unblock') msg = await unblockDuelPlayer(uid);
        if (msg) showAuthToast(msg);
        const slot = document.getElementById('pp-squad-slot');
        if (slot) slot.outerHTML = playerCardSquadHTML(uid, name);
    });
}

// The squad control on another signed-in player's card
function playerCardSquadHTML(otherUid, name) {
    const me = squadUid();
    if (!otherUid || otherUid === me) return '';
    const attrs = `data-uid="${escapeHtml(otherUid)}" data-name="${escapeHtml(name || 'this player')}"`;
    let inner;
    if (!me) {
        inner = `<span class="sq-muted">Sign in to duel players and add them to your squad.</span>`;
    } else {
        const link = squadLinkWith(otherUid);
        const duel = `<button type="button" class="sq-btn primary" data-pp-squad="duel" ${attrs}>⚔️ DUEL</button>`;
        const block = duelState.accept ? `<button type="button" class="sr-link sq-remove" data-pp-squad="block" ${attrs}>Block</button>` : '';
        if (duelBlocked(otherUid)) inner = `<span class="sq-tag muted">BLOCKED</span><button type="button" class="sr-link sq-remove" data-pp-squad="unblock" ${attrs}>Unblock</button>`;
        else if (!link) inner = `<button type="button" class="sq-btn primary" data-pp-squad="add" ${attrs}>＋ ADD TO SQUAD</button>${duel}${block}`;
        else if (link.status === 'accepted') inner = `<span class="sq-tag">✓ SQUADMATE</span>${duel}<button type="button" class="sr-link sq-remove" data-pp-squad="remove" ${attrs}>Remove</button>${block}`;
        else if (link.to === me) inner = `<button type="button" class="sq-btn primary" data-pp-squad="accept" ${attrs}>ACCEPT SQUAD REQUEST</button>${duel}${block}`;
        else inner = `<span class="sq-tag muted">REQUEST SENT</span><button type="button" class="sr-link sq-remove" data-pp-squad="cancel" ${attrs}>Cancel</button>${duel}${block}`;
    }
    return `<div class="pp-squad" id="pp-squad-slot">${inner}</div>`;
}

// #squad=CODE invite links: hold the code until the player is signed in.
// Kept in sessionStorage too, because Google sign-in on phones reloads the page.
const SQUAD_INVITE_KEY = 'dg_squad_invite';
function readSquadInviteFromUrl() {
    const m = location.hash.match(/^#squad=([A-Za-z0-9]+)/);
    if (m) {
        history.replaceState(null, '', location.pathname + location.search);
        try { sessionStorage.setItem(SQUAD_INVITE_KEY, normaliseSquadCode(m[1])); } catch (e) { /* storage blocked */ }
        squadState.pendingInvite = normaliseSquadCode(m[1]);
        return;
    }
    try { squadState.pendingInvite = sessionStorage.getItem(SQUAD_INVITE_KEY) || squadState.pendingInvite; } catch (e) { /* storage blocked */ }
}

// An invite link opened while the game is already open
window.addEventListener('hashchange', () => {
    if (!location.hash.startsWith('#squad=')) return;
    readSquadInviteFromUrl();
    if (typeof auth !== 'undefined' && auth.currentUser) onSquadAuthChange();
});

// Called on every auth change
async function onSquadAuthChange() {
    squadState.loaded = false;
    duelState.loaded = false;
    await loadSquad(true);
    loadDuels(true);
    const code = squadState.pendingInvite;
    if (!code) return;
    if (!squadUid()) {
        showAuthToast('Sign in to join that squad.');
        openSignInModal();
        return; // kept until they sign in
    }
    squadState.pendingInvite = null;
    try { sessionStorage.removeItem(SQUAD_INVITE_KEY); } catch (e) { /* storage blocked */ }
    if (code === squadState.code) return;
    openServiceRecord('squad', 'start');
    const msg = await sendSquadRequestByCode(code);
    showAuthToast(msg);
}

// Squad view of today's daily leaderboard: you and your squadmates
async function fetchSquadLeaderboard() {
    const uid = squadUid();
    if (!uid) return { signedOut: true };
    await loadSquad(true);
    if (squadState.error) return null;
    const entries = squadmates().map(l => {
        const other = squadOther(l);
        return { uid: other, name: squadName(l), score: squadState.today[other], xp: (squadState.profiles[other] || {}).xp };
    });
    let ownScore;
    try {
        const own = await db.collection('leaderboards').doc(`${getTodaysSeed()}_${uid}`).get();
        if (own.exists) ownScore = own.data().score;
    } catch (e) { /* shown as not played */ }
    entries.push({ uid, name: sanitiseCallsign(localStorage.getItem('dg_callsign')) || '', score: ownScore, xp: getCareerXp(getProfile()), isUser: true });
    return entries;
}

function renderSquadLeaderboard(entries) {
    const list = document.getElementById('lb-list');
    if (!list) return;
    if (entries === null) {
        list.innerHTML = `<div class="lb-error">⚠️ Couldn't load your squad.<br>Check your connection and try again.</div>`;
        return;
    }
    if (entries.signedOut) {
        list.innerHTML = `<div class="lb-empty"><span class="lb-empty-icon">🪖</span>
            Sign in and add squadmates to compare today's scores.<br>
            <button type="button" class="sr-link" data-sq-lb="signin">Sign in ›</button></div>`;
        return;
    }
    if (entries.length === 1) {
        list.innerHTML = `<div class="lb-empty"><span class="lb-empty-icon">🪖</span>
            No squadmates yet.<br>
            <button type="button" class="sr-link" data-sq-lb="squad">Build your squad ›</button></div>`;
        return;
    }
    const played = entries.filter(e => typeof e.score === 'number').sort((a, b) => b.score - a.score);
    const waiting = entries.filter(e => typeof e.score !== 'number');
    let html = played.map((e, i) => {
        const rank = i + 1;
        const rankLabel = rank === 1 ? '🥇' : rank === 2 ? '🥈' : rank === 3 ? '🥉' : rank;
        return `<div class="lb-entry${e.isUser ? ' lb-user-entry' : ''}" role="button" tabindex="0" data-profile="1" data-uid="${escapeHtml(e.uid)}" data-device="" data-name="${escapeHtml(e.name)}">
            <span class="lb-rank ${rank <= 3 ? 'rank-' + rank : ''}">${rankLabel}</span>
            <span class="lb-callsign">${rankAbbrHTML(e.xp)}${escapeHtml(e.name)}${e.isUser ? '<span class="you-tag">YOU</span>' : ''}</span>
            <span class="lb-score">${Number(e.score).toLocaleString()}</span>
        </div>`;
    }).join('');
    if (waiting.length) {
        html += `<div class="lb-separator">NOT PLAYED YET</div>` + waiting.map(e => `
            <div class="lb-entry lb-waiting${e.isUser ? ' lb-user-entry' : ''}" role="button" tabindex="0" data-profile="1" data-uid="${escapeHtml(e.uid)}" data-device="" data-name="${escapeHtml(e.name)}">
                <span class="lb-rank">–</span>
                <span class="lb-callsign">${rankAbbrHTML(e.xp)}${escapeHtml(e.name)}${e.isUser ? '<span class="you-tag">YOU</span>' : ''}</span>
                <span class="lb-score">–</span>
            </div>`).join('');
    }
    list.innerHTML = html;
}


// ── Duel ─────────────────────────────────────────────────────
// Asynchronous head-to-head with any signed-in player, like a chess.com daily
// game: the challenger picks the options (same as Start Mission), plays 5 targets
// and sends the duel; the opponent then has DUEL_DAYS to play the same targets.
//   duels/{autoId}  { members:[from,to], pair, from, to, names, hard, targets,
//                     label, fromScore, fromRounds, toScore, toRounds,
//                     status:'waiting'|'complete'|'declined', createdAt,
//                     expiresAt, completedAt }
// Targets use the same codes as challenge links (name hash + photo index).
// Duels with players outside the squad also use:
//   duelSettings/{uid}   { accept:'anyone'|'squad' }  no doc means anyone
//   duelBlocks/{by_who}  { by, who, name, createdAt }
//   duelSlots/{a_b}      { duel }  the pair's latest duel: only one open at a time

const DUEL_DAYS = 3;
const DUEL_MAX_SCORE = 50000; // 5 rounds × 10,000 in either mode
const DUEL_OPEN_MAX = 5;      // unanswered duels to players outside the squad

const duelState = {
    loaded: false,
    loading: null,
    error: null,       // 'rules' | 'network' | null
    duels: [],
    accept: null,      // who can duel me: 'anyone' | 'squad' | null (not known)
    blocks: [],        // duelBlocks docs made by this player
    rankedReady: false, // the ranked collections could be read
    ratings: {},       // my ratings docs: { regular, hard }
    news: {},          // rating changes to show in the Duel menu: { regular, hard }
    newsIds: [],       // the results behind them, marked NEW
    pendingStart: null // { uid, name, rankedProblem, unrankedProblem }: options chosen, game not yet begun
};

function duelMillis(ts) {
    return ts && typeof ts.toMillis === 'function' ? ts.toMillis() : (typeof ts === 'number' ? ts : 0);
}

function duelExpired(d) {
    return d.status === 'waiting' && duelMillis(d.expiresAt) && duelMillis(d.expiresAt) < Date.now();
}

function duelOther(d) {
    return d.from === squadUid() ? d.to : d.from;
}

function duelOtherName(d) {
    const other = duelOther(d);
    const pub = squadState.profiles[other];
    return (pub && pub.callsign) || (d.names && d.names[other]) || 'PLAYER';
}

function duelsYourMove() {
    const me = squadUid();
    return duelState.duels.filter(d => d.status === 'playing' || (d.status === 'waiting' && d.to === me && !duelExpired(d)));
}

function duelsWaitingOnThem() {
    const me = squadUid();
    return duelState.duels.filter(d => d.status === 'waiting' && d.from === me && !duelExpired(d));
}

function duelsFinished() {
    return duelState.duels
        .filter(d => d.status !== 'playing' && (d.status !== 'waiting' || duelExpired(d)))
        .sort((a, b) => (duelMillis(b.completedAt) || duelMillis(b.expiresAt)) - (duelMillis(a.completedAt) || duelMillis(a.expiresAt)));
}

function isSquadmate(uid) {
    return squadLinkWith(uid)?.status === 'accepted';
}

function duelBlocked(uid) {
    return duelState.blocks.some(b => b.who === uid);
}

// People played before who aren't in the squad, most recent first
function recentDuelOpponents() {
    const recent = new Map();
    duelState.duels
        .slice()
        .sort((a, b) => duelMillis(b.createdAt) - duelMillis(a.createdAt))
        .forEach(d => {
            const uid = duelOther(d);
            if (!recent.has(uid) && !isSquadmate(uid) && !duelBlocked(uid)) recent.set(uid, duelOtherName(d));
        });
    return [...recent].slice(0, 8).map(([uid, name]) => ({ uid, name }));
}

// Why this player can't be duelled right now: { any, ranked, unranked }, each a
// message or null. Checked before the options open, so nobody plays five targets for
// a duel that can't be sent. The security rules (unranked) and the server (ranked)
// check the same things again.
async function duelProblems(uid, name) {
    const any = await duelProblem(uid, name);
    if (any) return { any };
    return { any: null, ranked: rankedProblem(uid, name), unranked: isSquadmate(uid) ? null : openDuelProblem(uid, name) };
}

// One unranked duel at a time with each player outside the squad
function openDuelProblem(uid, name) {
    if (duelsYourMove().some(d => !d.ranked && d.from === uid)) return `${name} has already sent you a duel. Play that one first.`;
    const open = duelsWaitingOnThem().filter(d => !d.ranked && !isSquadmate(d.to));
    if (open.some(d => d.to === uid)) return `You already have a duel waiting for ${name}.`;
    if (open.length >= DUEL_OPEN_MAX) return `You have ${DUEL_OPEN_MAX} duels waiting for players outside your squad. Try again when one is answered.`;
    return null;
}

async function duelProblem(uid, name) {
    await Promise.all([loadSquad(), loadDuels(true)]);
    if (duelState.error || squadState.error) return "Couldn't check your duels. Check your connection.";
    if (isSquadmate(uid)) return null;
    if (duelBlocked(uid)) return `You've blocked ${name}. Unblock them to duel.`;
    try {
        const [pub, settings, block] = await Promise.all([
            db.collection('publicProfiles').doc(uid).get(),
            db.collection('duelSettings').doc(uid).get(),
            db.collection('duelBlocks').doc(`${uid}_${squadUid()}`).get()
        ]);
        if (!pub.exists) return `${name} can't be challenged yet. They need to sign in first.`;
        // Same words for both, so a block isn't announced
        if (block.exists || (settings.exists && settings.data().accept !== 'anyone')) return `${name} isn't taking duels from players outside their squad.`;
    } catch (e) {
        console.warn('[Duel] Check failed:', e);
        return squadErrorKind(e) === 'rules'
            ? "Duels outside your squad aren't switched on yet."
            : "Couldn't check that player. Check your connection.";
    }
    return null;
}

async function setDuelAccept(accept) {
    try {
        await db.collection('duelSettings').doc(squadUid()).set({ accept, updatedAt: firebase.firestore.FieldValue.serverTimestamp() });
        duelState.accept = accept;
        showAuthToast(accept === 'anyone' ? 'Any signed-in player can duel you.' : 'Only your squad can duel you.');
    } catch (e) {
        console.warn('[Duel] Setting failed:', e);
        showAuthToast("Couldn't save that. Check your connection.");
    }
    renderDuelModal();
}

function confirmDuelBlock(uid, name) {
    return confirm(`Block ${name}? They won't be able to duel you or send you squad requests.${
        squadLinkWith(uid) ? ' They will also leave your squad.' : ''} Any duel they've sent you will be declined.`);
}

// Blocks a player, declines their open duels and drops any squad link. Returns a message.
async function blockDuelPlayer(uid, name) {
    const me = squadUid();
    const block = { by: me, who: uid, name: String(name || 'PLAYER').slice(0, 32), createdAt: firebase.firestore.FieldValue.serverTimestamp() };
    try {
        await db.collection('duelBlocks').doc(`${me}_${uid}`).set(block);
    } catch (e) {
        console.warn('[Duel] Block failed:', e);
        return "Couldn't block them. Check your connection.";
    }
    duelState.blocks.push(block);
    const declined = await Promise.all(duelsYourMove().filter(d => d.from === uid && d.status === 'waiting').map(declineDuel));
    const link = squadLinkWith(uid);
    const linkError = link ? await removeSquadLink(link.id) : null;
    renderDuelModal();
    updateSpecialOpsStatus();
    if (declined.includes(false)) return `${name} is blocked, but their open duel couldn't be declined.`;
    if (linkError) return `${name} is blocked, but is still in your squad. Remove them there.`;
    return `${name} is blocked.`;
}

async function unblockDuelPlayer(uid) {
    try {
        await db.collection('duelBlocks').doc(`${squadUid()}_${uid}`).delete();
    } catch (e) {
        console.warn('[Duel] Unblock failed:', e);
        return "Couldn't unblock them. Check your connection.";
    }
    duelState.blocks = duelState.blocks.filter(b => b.who !== uid);
    renderDuelModal();
    return 'Unblocked.';
}

async function declineDuel(d) {
    try {
        if (d.ranked) await callRanked('declineRankedDuel', { duelId: d.id });
        else await db.collection('duels').doc(d.id).update({ status: 'declined', completedAt: firebase.firestore.FieldValue.serverTimestamp() });
        d.status = 'declined';
        d.completedAt = Date.now();
        return true;
    } catch (err) {
        console.warn('[Duel] Decline failed:', err);
        return false;
    }
}

// My score, their score, and the outcome of a finished duel
function duelOutcome(d) {
    const me = squadUid();
    const mine = d.from === me ? d.fromScore : d.toScore;
    const theirs = d.from === me ? d.toScore : d.fromScore;
    if (d.status === 'declined') return { mine, theirs, result: 'declined' };
    if (duelExpired(d)) return { mine, theirs, result: 'expired' };
    return { mine, theirs, result: mine > theirs ? 'won' : mine < theirs ? 'lost' : 'draw' };
}

// Head-to-head record against one player (completed duels only)
function duelRecord(otherUid) {
    const rec = { won: 0, lost: 0, draw: 0 };
    duelState.duels.forEach(d => {
        if (d.status !== 'complete' || duelOther(d) !== otherUid) return;
        rec[duelOutcome(d).result]++;
    });
    return rec;
}

// Duel wins live in the online duel list; the profile keeps the count for the
// Duellist medal, so it syncs and never drops if old duels go
function syncDuelWins() {
    if (!duelState.loaded || !squadUid()) return;
    const won = duelState.duels.filter(d => d.status === 'complete' && duelOutcome(d).result === 'won').length;
    withUnlockDetection(() => {
        const p = getProfile();
        if (won > (p.duelWins || 0)) { p.duelWins = won; saveProfile(p); }
    });
}

function duelRecordText(rec) {
    if (!rec.won && !rec.lost && !rec.draw) return '';
    return `${rec.won}–${rec.lost}${rec.draw ? `–${rec.draw}` : ''}`;
}

function loadDuels(force = false) {
    if (!squadUid()) {
        Object.assign(duelState, { loaded: false, duels: [], accept: null, blocks: [], rankedReady: false, ratings: {}, news: {}, newsIds: [], error: null });
        updateSpecialOpsStatus();
        return Promise.resolve();
    }
    if (duelState.loading) return duelState.loading;
    if (duelState.loaded && !force) return Promise.resolve();
    duelState.loading = (async () => {
        const uid = squadUid();
        // Kept apart from the duels, so squad duels still load if these can't
        const options = Promise.all([
            db.collection('duelSettings').doc(uid).get(),
            db.collection('duelBlocks').where('by', '==', uid).get()
        ]).then(([settings, blocks]) => {
            duelState.accept = settings.exists ? settings.data().accept : 'anyone';
            duelState.blocks = blocks.docs.map(b => b.data());
        }).catch(e => console.warn('[Duel] Options load failed:', e));
        const ranked = loadRankedDuels(uid);
        try {
            const snap = await db.collection('duels').where('members', 'array-contains', squadUid()).limit(300).get();
            duelState.duels = snap.docs.map(d => Object.assign({ id: d.id }, d.data())).concat(await ranked);
            duelState.loaded = true;
            duelState.error = null;
            // First load on this device: only results from now on are news
            if (duelState.rankedReady && !seenDuelResults()) saveSeenDuelResults(settledRanked().map(d => d.id));
            syncDuelWins();
        } catch (e) {
            console.warn('[Duel] Load failed:', e);
            duelState.error = squadErrorKind(e);
        }
        await options;
        duelState.loading = null;
        updateSpecialOpsStatus();
        renderDuelModal();
        renderSquadPage();
        renderServiceStats();
    })();
    return duelState.loading;
}

// ── Ranked duels ─────────────────────────────────────────────
// Refereed by the Cloud Functions in functions/ranked.js, which pick the targets,
// keep both scores hidden until the duel is settled and work out the ratings.
// This side plays the game and sends each answer as it is given.
const RANKED_ENABLED = true; // the off switch: unranked duels carry on without it
const RANKED_REGION = 'europe-west1';
const RANKED_REPEAT_MAX = 3; // per opponent in 7 days (the server decides)

function rankedAvailable() {
    return RANKED_ENABLED && duelState.rankedReady;
}

async function callRanked(name, data) {
    const call = firebase.app().functions(RANKED_REGION).httpsCallable(name);
    return (await call(data)).data;
}

// The server's own explanations are written for players; anything else is a fault
function rankedErrorText(e) {
    return ['functions/failed-precondition', 'functions/unauthenticated', 'functions/not-found'].includes(e.code) && / /.test(e.message)
        ? e.message : "Ranked isn't available right now. Check your connection and try again.";
}

function equipmentCodes() {
    return equipmentData.map(eq => equipmentCode(eq.name));
}

// Ranked duels in the same shape as unranked ones, plus my ratings. Never throws,
// so unranked duels still load if ranked can't.
async function loadRankedDuels(uid) {
    if (!RANKED_ENABLED) return [];
    try {
        const [snap, regular, hard] = await Promise.all([
            db.collection('rankedDuels').where('members', 'array-contains', uid).limit(300).get(),
            db.collection('ratings').doc(`regular_${uid}`).get(),
            db.collection('ratings').doc(`hard_${uid}`).get()
        ]);
        duelState.ratings = { regular: regular.exists ? regular.data() : null, hard: hard.exists ? hard.data() : null };
        duelState.rankedReady = true;
        return snap.docs.map(doc => {
            const d = Object.assign({ id: doc.id }, doc.data(), { ranked: true });
            d.hard = d.mode === 'hard';
            const player = { first_playing: d.from, second_playing: d.to }[d.status];
            if (player === uid) d.status = 'playing';
            else if (player === d.from) return null; // nothing to answer until they finish
            else if (player) Object.assign(d, { status: 'waiting', expiresAt: d.closeAt });
            return d;
        }).filter(Boolean);
    } catch (e) {
        console.warn('[Ranked] Load failed:', e);
        duelState.rankedReady = false;
        return [];
    }
}

// Why a ranked duel with this player would be refused, from what this device knows
function rankedProblem(uid, name) {
    const week = duelState.duels.filter(d => d.ranked && duelOther(d) === uid
        && !['declined', 'expired'].includes(d.status) && !duelExpired(d) && duelMillis(d.createdAt) > Date.now() - 7 * 86400000);
    if (week.some(d => d.status !== 'complete')) return `You already have a ranked duel open with ${name}, so this one is unranked.`;
    if (week.length >= RANKED_REPEAT_MAX) return `You've played ${name} ranked ${RANKED_REPEAT_MAX} times in 7 days, so this one is unranked.`;
    return null;
}

// "1000?" until the rating has settled: 10 games, and not too long away
function ratingText(r) {
    return r ? `${Math.round(r.rating)}${ratingSettled(r) ? '' : '?'}` : '1000?';
}

// Matches isProvisional() in functions/glicko.js
const RANKED_PLACEMENT_GAMES = 10;
function ratingSettled(r) {
    const days = Math.max(0, Date.now() - duelMillis(r.lastAt)) / 86400000;
    return r.games >= RANKED_PLACEMENT_GAMES && Math.sqrt(r.rd ** 2 + 325.75 * days) <= 120;
}

// ── Ranked Duel leaderboard ──────────────────────────────────
// One read serves both tabs: the highest ratings across the two modes, split here, so
// no Firestore index is needed. Settled players are numbered; everyone else is listed
// under them, since one lucky win would otherwise put a newcomer at the top.
const RANKED_LB_FETCH = 400;
const RANKED_LB_SHOWN = 100;
const RANKED_LB_PLACING = 50;
const rankedLbState = { tab: 'regular', request: 0, rows: null };

function rankedBoard(rows, mode) {
    const list = rows.filter(r => r.mode === mode).sort((a, b) => (b.rating - a.rating) || (b.games - a.games));
    return { settled: list.filter(ratingSettled), placing: list.filter(r => !ratingSettled(r)) };
}

function rankedLbRow(r, rank, isUser) {
    const record = `${r.won}–${r.lost}–${r.drawn}`;
    const detail = rank ? record
        : r.games < RANKED_PLACEMENT_GAMES ? `${r.games}/${RANKED_PLACEMENT_GAMES} duels`
        : r.rd <= 120 ? 'away' : 'settling';
    const label = !rank || r.beyond ? '–' : rank === 1 ? '🥇' : rank === 2 ? '🥈' : rank === 3 ? '🥉' : rank;
    return `<div class="lb-entry${isUser ? ' lb-user-entry' : ''}${rank ? '' : ' rlb-placing'}" role="button" tabindex="0" data-profile="1" data-uid="${escapeHtml(r.uid)}" data-name="${escapeHtml(r.callsign || 'PLAYER')}">
        <span class="lb-rank ${rank && rank <= 3 ? 'rank-' + rank : ''}">${label}</span>
        <span class="lb-callsign">${escapeHtml(r.callsign || 'PLAYER')}${isUser ? '<span class="you-tag">YOU</span>' : ''}</span>
        <span class="blb-days" title="${r.won} won, ${r.lost} lost, ${r.drawn} drawn">${detail}</span>
        <span class="lb-score">${ratingText(r)}</span>
    </div>`;
}

function renderRankedBoard() {
    const { tab, rows } = rankedLbState;
    const list = document.getElementById('rlb-list');
    const mine = document.getElementById('rlb-mine');
    if (!rows) {
        mine.textContent = 'Win ranked duels to climb';
        list.innerHTML = '<div class="lb-error">⚠️ Couldn\'t load ratings right now.<br>Check your connection and try again.</div>';
        return;
    }
    const uid = squadUid();
    const { settled, placing } = rankedBoard(rows, tab);
    const own = uid && rows.find(r => r.uid === uid && r.mode === tab);
    const left = own ? RANKED_PLACEMENT_GAMES - own.games : RANKED_PLACEMENT_GAMES;
    mine.innerHTML = !uid ? 'Sign in and play a ranked duel to join'
        : !own ? `You start at <strong>1000</strong>. Play ${RANKED_PLACEMENT_GAMES} ranked duels for a position`
        : `<span>Your rating <strong>${ratingText(own)}</strong>${ratingSettled(own) ? (own.beyond ? '' : ` · ${ordinalSuffix(settled.indexOf(own) + 1)}`)
            : left > 0 ? ` · ${left} more duel${left === 1 ? '' : 's'} for a position` : ' · play again for a position'}</span>`;
    if (!settled.length && !placing.length) {
        list.innerHTML = `<div class="lb-empty"><span class="lb-empty-icon">⚔️</span>No ranked ${tab === 'hard' ? 'Hard Mode' : 'Standard'} duels yet.<br>Be the first on the board!</div>`;
        return;
    }
    const isUser = r => !!uid && r.uid === uid;
    // Everyone up to the limit, then your own row if you're further down
    const section = (entries, max, ranked) => {
        const row = (r, i) => rankedLbRow(r, ranked ? i + 1 : 0, isUser(r));
        const at = entries.findIndex(isUser);
        return entries.slice(0, max).map(row).join('')
            + (at >= max ? '<div class="lb-separator">· · ·</div>' + row(entries[at], at) : '');
    };
    list.innerHTML = section(settled, RANKED_LB_SHOWN, true)
        + (placing.length ? `<div class="lb-separator">NOT PLACED YET</div>${section(placing, RANKED_LB_PLACING, false)}` : '');
}

function showRankedTab(tab) {
    rankedLbState.tab = tab;
    document.querySelectorAll('.rlb-tab').forEach(t => t.classList.toggle('active', t.dataset.rlbTab === tab));
}

async function openRankedLeaderboard(tab = rankedLbState.tab) {
    showRankedTab(tab);
    const request = ++rankedLbState.request;
    document.getElementById('rlb-mine').textContent = 'Loading…';
    document.getElementById('rlb-list').innerHTML = '<div class="lb-loading">' + '<div class="lb-skeleton"></div>'.repeat(5) + '</div>';
    document.getElementById('ranked-leaderboard-modal').classList.remove('hidden');
    let rows = null;
    try {
        const uid = squadUid();
        const [snap, ...own] = await Promise.all([
            db.collection('ratings').orderBy('rating', 'desc').limit(RANKED_LB_FETCH).get(),
            ...(uid ? ['regular', 'hard'].map(mode => db.collection('ratings').doc(`${mode}_${uid}`).get()) : [])
        ]);
        rows = snap.docs.map(d => d.data());
        // My own rating may be below the ones fetched
        own.filter(d => d.exists).forEach(d => {
            if (!rows.some(r => r.uid === uid && r.mode === d.data().mode)) rows.push(Object.assign(d.data(), { beyond: true }));
        });
    } catch (e) {
        console.warn('[Ranked board] Fetch failed:', e);
    }
    if (request !== rankedLbState.request) return;
    rankedLbState.rows = rows;
    renderRankedBoard();
}

function closeRankedLeaderboard() {
    document.getElementById('ranked-leaderboard-modal').classList.add('hidden');
}

function setupRankedLeaderboard() {
    const modal = document.getElementById('ranked-leaderboard-modal');
    document.getElementById('ops-duel-lb-btn').addEventListener('click', () => openRankedLeaderboard());
    document.getElementById('rlb-close-btn').addEventListener('click', closeRankedLeaderboard);
    modal.addEventListener('click', e => { if (e.target === modal) closeRankedLeaderboard(); });
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && document.getElementById('player-profile-modal').classList.contains('hidden')) closeRankedLeaderboard();
    });
    document.querySelectorAll('.rlb-tab').forEach(t => t.addEventListener('click', () => {
        showRankedTab(t.dataset.rlbTab);
        if (rankedLbState.rows) renderRankedBoard();
    }));
    const openRow = e => {
        const row = e.target.closest('[data-profile]');
        if (!row) return;
        e.preventDefault();
        openPlayerProfile({ uid: row.dataset.uid, deviceId: '', name: row.dataset.name });
    };
    const list = document.getElementById('rlb-list');
    list.addEventListener('click', openRow);
    list.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') openRow(e); });
}

// Both ratings on a player's card; nothing if they haven't played ranked
async function playerRatingsHTML(uid) {
    if (!RANKED_ENABLED) return '';
    try {
        const [regular, hard] = await Promise.all(['regular', 'hard'].map(mode => db.collection('ratings').doc(`${mode}_${uid}`).get()));
        const parts = [[regular, 'Standard'], [hard, 'Hard Mode']].filter(([d]) => d.exists)
            .map(([d, name]) => `<span>${name} <strong>${ratingText(d.data())}</strong></span>`);
        return parts.length ? `<p class="pp-ratings">⚔️ Duel rating: ${parts.join(' · ')}</p>` : '';
    } catch (e) {
        console.warn('[Ranked] Card ratings failed:', e);
        return '';
    }
}

// ── The rating card: the headline on the duel debrief, the Duel menu and the
// Service Record ─────────────────────────────────────────────
const ratingAnims = {}; // id → ms played, so a redraw carries on where it was
const RATING_ANIM_DELAY = 500, RATING_ANIM_MS = 1400;

const ratingGap = change => Math.round(change.after) - Math.round(change.before);

function ratingGapHTML(gap) {
    return `<span class="rating-gap ${gap > 0 ? 'up' : gap < 0 ? 'down' : ''}">${gap > 0 ? `▲ +${gap}` : gap < 0 ? `▼ −${-gap}` : 'No change'}</span>`;
}

function ratingNote(r) {
    if (!r || !r.games) return 'No ranked duels yet';
    const left = RANKED_PLACEMENT_GAMES - r.games;
    if (left > 0) return `Provisional · ${left} more to settle`;
    return `${fmtNum(r.games)} ranked · ${r.won}–${r.lost}${r.drawn ? `–${r.drawn}` : ''}`;
}

// change: { before, after }. anim: an id makes the number count from one to the other.
function ratingCardHTML(mode, { change = null, anim = '', note = null, provisional = null } = {}) {
    const r = duelState.ratings[mode];
    const value = change ? Math.round(change.after) : r ? Math.round(r.rating) : 1000;
    const unsure = provisional === null ? !r || !ratingSettled(r) : provisional;
    const label = mode === 'hard' ? 'Hard Mode rating' : 'Standard rating';
    const gap = change ? ratingGap(change) : 0;
    const moving = anim && gap;
    return `<span class="rating-card${moving ? ' moving' : ''}${r || change ? '' : ' unrated'}" ${moving ? `data-anim="${anim}" data-before="${Math.round(change.before)}" data-after="${value}"` : ''}>
            <span class="rating-card-label">${label}</span>
            <span class="rating-card-value"><span class="rating-num">${value}</span>${unsure ? '<small title="Provisional until 10 ranked duels">?</small>' : ''}</span>
            ${change ? ratingGapHTML(gap) : ''}
            <span class="rating-card-note">${note === null ? ratingNote(r) : note}</span>
        </span>`;
}

const ratingCardsHTML = () => `<span class="rating-cards">${['regular', 'hard'].map(mode => {
    const news = duelState.news[mode];
    return ratingCardHTML(mode, news ? { change: news, anim: `menu-${mode}` } : {});
}).join('')}</span>`;

// Counts each moving card under root from its old rating to its new one
function playRatingAnims(root) {
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const overlay = document.getElementById('rank-overlay');
    root.querySelectorAll('.rating-card.moving').forEach(card => {
        const id = card.dataset.anim, before = Number(card.dataset.before), after = Number(card.dataset.after);
        const num = card.querySelector('.rating-num');
        const total = RATING_ANIM_DELAY + RATING_ANIM_MS;
        if (still || ratingAnims[id] >= total) { card.classList.remove('moving'); return; }
        let last = null;
        const draw = () => {
            const t = Math.min(1, Math.max(0, ((ratingAnims[id] || 0) - RATING_ANIM_DELAY) / RATING_ANIM_MS));
            num.textContent = Math.round(before + (after - before) * (1 - (1 - t) ** 3));
            card.classList.toggle('rising', t > 0 && after > before);
            card.classList.toggle('falling', t > 0 && after < before);
        };
        const step = now => {
            if (!card.isConnected) return;
            // Waits behind a promotion, so the change isn't missed
            if (last !== null && overlay.classList.contains('hidden')) ratingAnims[id] = (ratingAnims[id] || 0) + Math.min(100, now - last);
            last = now;
            draw();
            if (ratingAnims[id] >= total) {
                card.classList.remove('moving');
                card.classList.add('landed');
            } else {
                requestAnimationFrame(step);
            }
        };
        draw();
        requestAnimationFrame(step);
    });
}

// Ranked results settle when the second player finishes, so the challenger hears
// later. The results already shown are kept on this device; the rest play as
// rating changes the next time the Duel menu opens.
const DUEL_SEEN_KEY = 'dg_duel_results_seen';
const settledRanked = () => duelState.duels.filter(d => d.ranked && d.status === 'complete' && d.ratings && d.ratings[squadUid()]);

function seenDuelResults() {
    try {
        const saved = JSON.parse(localStorage.getItem(DUEL_SEEN_KEY));
        return saved && saved.uid === squadUid() && Array.isArray(saved.ids) ? saved.ids : null;
    } catch (e) { return null; }
}

function saveSeenDuelResults(ids) {
    try { localStorage.setItem(DUEL_SEEN_KEY, JSON.stringify({ uid: squadUid(), ids })); } catch (e) { /* storage full */ }
}

function unseenDuelResults() {
    const seen = squadUid() && duelState.rankedReady ? seenDuelResults() : null;
    return seen ? settledRanked().filter(d => !seen.includes(d.id)) : [];
}

function markDuelResultsSeen(ids) {
    const seen = (seenDuelResults() || []).concat(ids);
    saveSeenDuelResults(settledRanked().map(d => d.id).filter(id => seen.includes(id)));
}

const duelsRatingGap = duels => duels.reduce((sum, d) => sum + d.ratings[squadUid()].after - d.ratings[squadUid()].before, 0);

// Moves unseen results into duelState.news: { regular, hard: { before, after } }
function takeDuelNews() {
    const unseen = unseenDuelResults();
    if (!unseen.length) return;
    ['regular', 'hard'].forEach(mode => {
        const mine = unseen.filter(d => d.mode === mode);
        if (!mine.length || !duelState.ratings[mode]) return;
        const after = duelState.ratings[mode].rating;
        duelState.news[mode] = { before: after - duelsRatingGap(mine), after };
        delete ratingAnims[`menu-${mode}`];
    });
    duelState.newsIds = duelState.newsIds.concat(unseen.map(d => d.id));
    markDuelResultsSeen(unseen.map(d => d.id));
    updateSpecialOpsStatus();
}

function rankedMinutesLeft(deadline) {
    const min = Math.max(0, Math.ceil((deadline - Date.now()) / 60000));
    return `${min} minute${min === 1 ? '' : 's'}`;
}

// BEGIN RANKED DUEL on the options sheet: the server creates the duel and picks the targets
async function beginRankedDuel() {
    const pending = duelState.pendingStart;
    const begin = document.getElementById('game-begin-btn');
    begin.disabled = true;
    begin.textContent = 'STARTING…';
    let run;
    try {
        run = await callRanked('startRankedDuel', {
            to: pending.uid, codes: equipmentCodes(),
            mode: document.getElementById('hard-mode-toggle').checked ? 'hard' : 'regular'
        });
    } catch (e) {
        console.warn('[Ranked] Start failed:', e);
        showAuthToast(rankedErrorText(e));
        updateDuelRanked();
        return;
    }
    duelState.pendingStart = null;
    hideGameOptionsModal();
    startRankedGame(run, pending.name);
}

// Answer a ranked duel, or carry on with one that was interrupted
async function playRankedDuel(d) {
    let run;
    try {
        run = await callRanked('playRankedDuel', { duelId: d.id, codes: equipmentCodes() });
    } catch (e) {
        console.warn('[Ranked] Play failed:', e);
        return showAuthToast(rankedErrorText(e));
    }
    if (run.over) {
        showAuthToast(run.over.status === 'complete' ? 'That game is over. See the result below.' : `That game is over. It's now ${duelOtherName(d)}'s move.`);
        return openDuelModal('home');
    }
    closeDuelModal();
    startRankedGame(run, duelOtherName(d));
}

function startRankedGame(run, opponent) {
    const challenge = parseChallenge(`1.${run.mode === 'hard' ? 'h' : 'n'}.0.-.${run.targets}`);
    if (!challenge) return showAuthToast('Your game is out of date. Refresh it, then finish this duel from the Duel menu.');
    challenge.callsign = opponent;
    startGame(false, null, null, challenge, {
        ranked: { duelId: run.duelId, opponent, deadline: run.deadline, unsaved: [], saving: null, result: null },
        savedRounds: run.rounds
    });
}

// Rounds played before an interruption. Only the points were kept, so a Hard Mode
// location isn't counted as correct in the career stats.
function restoreRankedRounds(rounds) {
    state.roundResults = rounds.map((r, i) => {
        const eq = state.gameData[i];
        return {
            round: i + 1, equipment: eq.name, origin: eq.origin, type: eq.type, inService: eq.inService,
            hardMode: state.isHardMode, revealPercent: null,
            locationCorrect: !state.isHardMode && r.location === 5000, locationPoints: r.location,
            bonusCorrect: r.name > 0, bonusPoints: r.name,
            triviaCorrect: r.trivia > 0, triviaPoints: r.trivia,
            totalPoints: r.location + r.name + r.trivia
        };
    });
    state.score = state.roundResults.reduce((sum, r) => sum + r.totalPoints, 0);
    state.round = rounds.length + 1;
}

// Queue a save as each answer is given: the location shows the answer, so it has to be
// recorded before the player could leave and try the round again.
function saveRankedRound(r, { named = false, done = false } = {}) {
    const game = state.ranked;
    if (!game || !r) return;
    game.unsaved.push({
        round: r.round, location: r.locationPoints,
        name: named || done ? r.bonusPoints || 0 : null,
        trivia: done && state.isHardMode ? r.triviaPoints || 0 : null, done
    });
    sendRankedSaves(game);
}

// Sends queued saves in order. Resolves true when all are in.
function sendRankedSaves(game) {
    if (game.saving) return game.saving;
    game.saving = (async () => {
        let tries = 0;
        while (game.unsaved.length) {
            try {
                const res = await callRanked('saveRankedRound', Object.assign({ duelId: game.duelId }, game.unsaved[0]));
                game.unsaved.shift();
                tries = 0;
                if (res.score !== undefined) game.result = res;
                if (res.late) showAuthToast('Time ran out on this ranked duel. Rounds after that score 0.');
            } catch (e) {
                console.warn('[Ranked] Save failed:', e);
                if (++tries >= 3) return false;
                await new Promise(resolve => setTimeout(resolve, 1500 * tries));
            }
        }
        return true;
    })().finally(() => { game.saving = null; });
    return game.saving;
}

// The debrief line for a ranked duel, once every round is saved
async function finishRankedGame(game) {
    const el = document.getElementById('challenge-result');
    const saved = await sendRankedSaves(game);
    if (state.ranked !== game) return; // moved on to another game
    if (!saved) {
        el.innerHTML = `Couldn't save your result. You have ${rankedMinutesLeft(game.deadline)} left to try again.
            <button type="button" class="sq-btn primary" id="ranked-retry">TRY AGAIN</button>`;
        document.getElementById('ranked-retry').addEventListener('click', () => {
            el.textContent = 'Saving your result…';
            finishRankedGame(game);
        });
        return;
    }
    await loadDuels(true);
    if (state.ranked !== game) return;
    const d = duelState.duels.find(x => x.id === game.duelId);
    if (d && d.status === 'complete') {
        const { mine, theirs, result } = duelOutcome(d);
        el.classList.toggle('won', result === 'won');
        el.innerHTML = `${result === 'won' ? `You beat ${escapeHtml(game.opponent)} by ${fmtNum(mine - theirs)}`
            : result === 'lost' ? `${escapeHtml(game.opponent)} wins by ${fmtNum(theirs - mine)}`
            : `A draw with ${escapeHtml(game.opponent)}`}${ratingCardHTML(d.mode, { change: d.ratings[squadUid()], anim: `duel-${d.id}` })}
            <span class="duel-debrief">${duelDetailHTML(d, { rating: false })}</span>`;
        markDuelResultsSeen([d.id]);
        playRatingAnims(el);
    } else {
        el.textContent = `⚔️ Score sent to ${game.opponent}${game.result && game.result.late ? `. Time ran out, so ${fmtNum(game.result.score)} counts` : ''}.`;
        if (rankedAvailable()) el.insertAdjacentHTML('beforeend', ratingCardHTML(state.isHardMode ? 'hard' : 'regular', { note: `Updates when ${escapeHtml(game.opponent)} has played` }));
        else el.append(" Your rating updates when they've played.");
    }
    updateSpecialOpsStatus();
}

// "Tanks, Aircraft · America & Europe" for the chosen Start Mission filters
function duelFilterLabel(filters) {
    const parts = [];
    const cats = filters.categories || [];
    if (cats.length && cats.length < GAME_CATEGORIES.length) {
        const names = GAME_CATEGORIES.filter(c => cats.includes(c.key)).map(c => c.label);
        parts.push(names.length <= 3 ? names.join(', ') : `${names.length} equipment types`);
    } else {
        parts.push('All equipment');
    }
    if (filters.origin && filters.origin !== 'all') {
        const opt = document.querySelector(`#game-origin-filter option[value="${filters.origin}"]`);
        if (opt) parts.push(opt.textContent.trim());
    }
    return parts.join(' · ').slice(0, 80);
}

// ── The duel menu ────────────────────────────────────────────
let duelView = 'home'; // 'home' | 'pick' | 'blocked'

async function openDuelModal(view = 'home') {
    duelView = view;
    duelState.news = {};
    duelState.newsIds = [];
    document.getElementById('daily-options-modal')?.classList.add('hidden');
    document.getElementById('duel-modal').classList.remove('hidden');
    renderDuelModal();
    if (squadUid()) {
        await Promise.all([loadSquad(), loadDuels(true)]);
        renderDuelModal();
    }
}

function closeDuelModal() {
    document.getElementById('duel-modal').classList.add('hidden');
}

function renderDuelModal() {
    const body = document.getElementById('duel-body');
    if (!body || document.getElementById('duel-modal').classList.contains('hidden')) return;
    const back = document.getElementById('duel-back-btn');
    if (back) back.textContent = duelView !== 'home' ? '← DUELS' : '← SPECIAL OPS';

    if (!squadUid()) {
        body.innerHTML = `<p class="duel-note">Duels are played against other signed-in players, so you need to sign in first.</p>
            <button type="button" class="btn primary duel-wide" data-duel="signin">SIGN IN</button>`;
        return;
    }
    if (duelState.error === 'rules' || squadState.error === 'rules') {
        body.innerHTML = `<p class="duel-note">Duels aren't switched on yet. Check back soon.</p>`;
        return;
    }
    if (!duelState.loaded || !squadState.loaded) {
        body.innerHTML = duelState.error || squadState.error
            ? `<p class="duel-note">Couldn't load your duels. Check your connection.</p>
               <button type="button" class="btn secondary duel-wide" data-duel="retry">TRY AGAIN</button>`
            : `<p class="duel-note">Loading your duels…</p>`;
        return;
    }

    const mates = squadmates();
    if (duelView === 'pick') {
        const pickRow = (uid, name) => {
            const rec = duelRecordText(duelRecord(uid));
            const xp = (squadState.profiles[uid] || {}).xp;
            return `<button type="button" class="duel-row duel-pick" data-duel="pick" data-uid="${escapeHtml(uid)}" data-name="${escapeHtml(name)}">
                <span class="duel-name">${rankAbbrHTML(xp)}${escapeHtml(name)}</span>
                <span class="duel-meta">${rec ? `You ${rec}` : 'No duels yet'}</span>
                <span class="duel-go">›</span>
            </button>`;
        };
        const recent = recentDuelOpponents();
        body.innerHTML = `
            <p class="duel-note">Challenge a squadmate, or tap any signed-in player on the leaderboard and choose DUEL.</p>
            <button type="button" class="btn secondary duel-wide" data-duel="leaderboard">🏆 FIND A PLAYER</button>
            <h3 class="duel-heading">Your squad</h3>
            ${mates.length
                ? `<div class="duel-list">${mates.map(l => pickRow(squadOther(l), squadName(l))).join('')}</div>`
                : `<p class="duel-note">No squadmates yet. <button type="button" class="sr-link" data-duel="squad">Build your squad ›</button></p>`}
            ${recent.length ? `<h3 class="duel-heading">Recent opponents</h3><div class="duel-list">${recent.map(r => pickRow(r.uid, r.name)).join('')}</div>` : ''}`;
        return;
    }
    if (duelView === 'blocked') {
        body.innerHTML = duelState.blocks.length
            ? `<h3 class="duel-heading">Blocked players</h3><div class="duel-list">${duelState.blocks.map(b => `
                <div class="duel-row">
                    <span class="duel-name">${escapeHtml(b.name)}</span>
                    <span class="duel-actions"><button type="button" class="sq-btn" data-duel="unblock" data-uid="${escapeHtml(b.who)}">UNBLOCK</button></span>
                </div>`).join('')}</div>`
            : '<p class="duel-note">You haven\'t blocked anyone.</p>';
        return;
    }

    takeDuelNews();
    const yourMove = duelsYourMove();
    const waiting = duelsWaitingOnThem();
    const finished = duelsFinished().slice(0, 10);
    const timeLeft = d => {
        const ms = duelMillis(d.expiresAt) - Date.now();
        const h = Math.max(1, Math.round(ms / 3600000));
        return h >= 24 ? `${Math.round(h / 24)}d left` : `${h}h left`;
    };
    const mode = d => `${d.ranked ? '<strong>Ranked</strong> · ' : ''}${d.hard ? 'Hard Mode' : 'Standard'}${d.ranked ? '' : ` · ${escapeHtml(d.label || 'All equipment')}`}`;
    const rated = d => d.ranked && d.fromRating ? ` · rated ${d.fromRating.rating}${d.fromRating.provisional ? '?' : ''}` : '';

    const moveRows = yourMove.map(d => d.status === 'playing' ? `
        <div class="duel-row">
            <span class="duel-name">${escapeHtml(duelOtherName(d))}</span>
            <span class="duel-meta">${mode(d)} · ${duelMillis(d.deadline) > Date.now() ? `${rankedMinutesLeft(duelMillis(d.deadline))} left` : 'time is up'}</span>
            <span class="duel-actions"><button type="button" class="sq-btn primary" data-duel="play" data-id="${escapeHtml(d.id)}">${duelMillis(d.deadline) > Date.now() ? 'RESUME' : 'FINISH'}</button></span>
        </div>` : `
        <div class="duel-row">
            <span class="duel-name">${escapeHtml(duelOtherName(d))}</span>
            <span class="duel-meta">${mode(d)}${rated(d)} · ${timeLeft(d)}</span>
            <span class="duel-actions">
                <button type="button" class="sq-btn primary" data-duel="play" data-id="${escapeHtml(d.id)}">PLAY</button>
                <button type="button" class="sr-link duel-decline" data-duel="decline" data-id="${escapeHtml(d.id)}">Decline</button>
                ${duelState.accept && !isSquadmate(d.from) ? `<button type="button" class="sr-link duel-decline" data-duel="block" data-uid="${escapeHtml(d.from)}" data-name="${escapeHtml(duelOtherName(d))}">Block</button>` : ''}
            </span>
        </div>`).join('');
    const waitRows = waiting.map(d => `
        <div class="duel-row">
            <span class="duel-name">${escapeHtml(duelOtherName(d))}</span>
            <span class="duel-meta">${d.ranked ? mode(d) : `You scored ${fmtNum(d.fromScore)}`} · ${timeLeft(d)}</span>
            <span class="duel-state">Their move</span>
        </div>`).join('');
    const doneRows = finished.map(d => {
        const o = duelOutcome(d);
        const label = { won: 'WON', lost: 'LOST', draw: 'DRAW', declined: 'DECLINED', expired: 'EXPIRED' }[o.result];
        const score = o.result === 'declined' || o.result === 'expired'
            ? (typeof o.mine === 'number' ? `You ${fmtNum(o.mine)}` : d.ranked && d.from === squadUid() ? 'No rating change' : 'Not played')
            : `${fmtNum(o.mine)} – ${fmtNum(o.theirs)}${d.ranked ? '' : ' · Unranked'}`;
        const change = d.ranked && d.status === 'complete' && d.ratings ? d.ratings[squadUid()] : null;
        return `<button type="button" class="duel-row duel-done" data-duel="detail" data-id="${escapeHtml(d.id)}">
            <span class="duel-name">${escapeHtml(duelOtherName(d))}${duelState.newsIds.includes(d.id) ? ' <span class="sq-badge">NEW</span>' : ''}</span>
            <span class="duel-meta">${score}</span>
            <span class="duel-result ${o.result}">${change ? ratingGapHTML(ratingGap(change)) : ''}${label}</span>
        </button>`;
    }).join('');

    body.innerHTML = `
        ${rankedAvailable() ? `<button type="button" class="duel-ratings" data-duel="rankings" title="Ranked Duel leaderboard">${ratingCardsHTML()}<span class="duel-ratings-more">🏆 Rankings ›</span></button>` : ''}
        <button type="button" class="btn primary duel-wide" data-duel="new">⚔️ NEW DUEL</button>
        ${yourMove.length ? `<h3 class="duel-heading">Your move <span class="sq-badge">${yourMove.length}</span></h3><div class="duel-list">${moveRows}</div>` : ''}
        ${waiting.length ? `<h3 class="duel-heading">Waiting for them</h3><div class="duel-list">${waitRows}</div>` : ''}
        ${finished.length ? `<h3 class="duel-heading">Results</h3><div class="duel-list">${doneRows}</div>` : ''}
        ${!yourMove.length && !waiting.length && !finished.length
            ? `<p class="duel-note">Challenge any signed-in player: you choose the equipment and mode, play 5 targets, and they get ${DUEL_DAYS} days to beat your score on the same ones.</p>` : ''}
        ${duelState.accept ? `<div class="duel-settings">
            <label for="duel-accept">Who can duel me</label>
            <select id="duel-accept" class="game-filter-select">
                <option value="anyone"${duelState.accept === 'anyone' ? ' selected' : ''}>Anyone</option>
                <option value="squad"${duelState.accept === 'squad' ? ' selected' : ''}>Squad only</option>
            </select>
            ${duelState.blocks.length ? `<button type="button" class="sr-link" data-duel="blocked">Blocked players (${duelState.blocks.length}) ›</button>` : ''}
        </div>` : ''}`;
    playRatingAnims(body);
}

// Round-by-round comparison of a finished duel
function duelDetailHTML(d, { rating = true } = {}) {
    const me = squadUid();
    const mine = (d.from === me ? d.fromRounds : d.toRounds) || [];
    const theirs = (d.from === me ? d.toRounds : d.fromRounds) || [];
    const n = Math.max(mine.length, theirs.length);
    if (!n) return '';
    const rows = Array.from({ length: n }, (_, i) => {
        const a = mine[i], b = theirs[i];
        const cls = typeof a === 'number' && typeof b === 'number' ? (a > b ? 'won' : a < b ? 'lost' : '') : '';
        return `<tr class="${cls}"><td>R${i + 1}</td><td>${typeof a === 'number' ? fmtNum(a) : '–'}</td><td>${typeof b === 'number' ? fmtNum(b) : '–'}</td></tr>`;
    }).join('');
    const change = rating && d.ranked && d.ratings ? d.ratings[me] : null;
    return `${change ? ratingCardHTML(d.mode, { change, provisional: change.provisional, note: `Was ${Math.round(change.before)}` }) : ''}<table class="duel-table">
        <thead><tr><th></th><th>You</th><th>${escapeHtml(duelOtherName(d))}</th></tr></thead>
        <tbody>${rows}</tbody></table>`;
}

function setupDuel() {
    setupRankedLeaderboard();
    document.getElementById('ops-duel-btn')?.addEventListener('click', () => openDuelModal('home'));
    document.getElementById('ops-laststand-btn')?.addEventListener('click', () => {
        document.getElementById('daily-options-modal')?.classList.add('hidden');
        startLastStand();
    });
    document.getElementById('duel-close-btn')?.addEventListener('click', closeDuelModal);
    document.getElementById('duel-back-btn')?.addEventListener('click', () => {
        if (duelView !== 'home') { duelView = 'home'; renderDuelModal(); return; }
        closeDuelModal();
        updateSpecialOpsStatus();
        document.getElementById('daily-options-modal')?.classList.remove('hidden');
    });
    const modal = document.getElementById('duel-modal');
    modal?.addEventListener('change', e => {
        if (e.target.id !== 'duel-accept') return;
        e.target.disabled = true;
        setDuelAccept(e.target.value);
    });
    modal?.addEventListener('click', async e => {
        if (e.target === modal) return closeDuelModal();
        const btn = e.target.closest('[data-duel]');
        if (!btn) return;
        const action = btn.dataset.duel;
        if (action === 'signin') { closeDuelModal(); return openSignInModal(); }
        if (action === 'retry') return openDuelModal(duelView);
        if (action === 'squad') { closeDuelModal(); return openServiceRecord('squad', 'start'); }
        if (action === 'new') { duelView = 'pick'; return renderDuelModal(); }
        if (action === 'blocked') { duelView = 'blocked'; return renderDuelModal(); }
        if (action === 'rankings') return openRankedLeaderboard();
        if (action === 'leaderboard') { closeDuelModal(); return openDailyLeaderboardOnGlobal(); }
        if (action === 'pick') {
            btn.disabled = true;
            await startDuelSetup(btn.dataset.uid, btn.dataset.name);
            btn.disabled = false;
            return;
        }
        if (action === 'block') {
            if (!confirmDuelBlock(btn.dataset.uid, btn.dataset.name)) return;
            btn.disabled = true;
            return showAuthToast(await blockDuelPlayer(btn.dataset.uid, btn.dataset.name));
        }
        if (action === 'unblock') {
            btn.disabled = true;
            return showAuthToast(await unblockDuelPlayer(btn.dataset.uid));
        }
        if (action === 'play') {
            btn.disabled = true;
            await playDuel(btn.dataset.id);
            btn.disabled = false;
            return;
        }
        if (action === 'detail') {
            // Round-by-round table opens under the tapped result (tap again to close)
            const d = duelState.duels.find(x => x.id === btn.dataset.id);
            const open = modal.querySelector('.duel-inline-detail');
            const wasThis = open && open.dataset.id === btn.dataset.id;
            if (open) open.remove();
            btn.setAttribute('aria-expanded', 'false');
            if (!d || wasThis) return;
            const html = duelDetailHTML(d);
            if (!html) return;
            btn.insertAdjacentHTML('afterend', `<div class="duel-inline-detail" data-id="${escapeHtml(d.id)}">${html}</div>`);
            btn.setAttribute('aria-expanded', 'true');
            return;
        }
        if (action === 'decline') {
            const d = duelState.duels.find(x => x.id === btn.dataset.id);
            if (!d || !confirm(`Decline ${duelOtherName(d)}'s duel?`)) return;
            btn.disabled = true;
            if (!await declineDuel(d)) showAuthToast("Couldn't decline. Check your connection.");
            renderDuelModal();
            updateSpecialOpsStatus();
        }
    });
}

// Challenger: options first, using the Start Mission options sheet
async function startDuelSetup(uid, name) {
    const problem = await duelProblems(uid, name);
    if (problem.any) return showAuthToast(problem.any);
    // One kind being taken still leaves the other
    if (problem.unranked && (problem.ranked || !rankedAvailable())) return showAuthToast(problem.unranked);
    document.getElementById('daily-leaderboard-modal')?.classList.add('hidden');
    closeBattleLeaderboard();
    closeRankedLeaderboard();
    document.getElementById('daily-options-modal')?.classList.add('hidden'); // open under the boards
    duelState.pendingStart = { uid, name, rankedProblem: problem.ranked, unrankedProblem: problem.unranked && `Ranked only for now. ${problem.unranked}` };
    closeDuelModal();
    closePlayerProfile();
    showGameOptionsModal({ duelName: name });
}

// Opponent: play the challenger's targets
function playDuel(id) {
    const d = duelState.duels.find(x => x.id === id);
    if (!d) return;
    if (d.ranked) return playRankedDuel(d);
    const callsign = sanitiseCallsign(d.names && d.names[d.from]) || '-';
    const challenge = parseChallenge(`1.${d.hard ? 'h' : 'n'}.${Math.min(d.fromScore || 0, 999999)}.${callsign}.${d.targets}`);
    if (!challenge) {
        showAuthToast("This duel uses equipment that has since changed, so it can't be played.");
        return;
    }
    challenge.callsign = duelOtherName(d);
    closeDuelModal();
    startGame(false, null, null, challenge);
    state.duelIncoming = d;
}

// The rating after an unranked duel: shown, and why it hasn't moved
function unrankedRatingHTML(hard) {
    return rankedAvailable() ? ratingCardHTML(hard ? 'hard' : 'regular', { note: 'Unranked duel, so no change' }) : '';
}

// Called from endGame(): send a new duel or answer one, and say so on the debrief
async function handleDuelEnd() {
    if (state.ranked) return finishRankedGame(state.ranked);
    const out = state.duelOutgoing, inc = state.duelIncoming;
    state.duelOutgoing = null;
    state.duelIncoming = null;
    if (!out && !inc) return;
    const el = document.getElementById('challenge-result');
    const rounds = state.roundResults.map(r => Math.round(r.totalPoints || 0));
    const score = Math.round(state.score);

    if (out) {
        el.classList.remove('hidden', 'won');
        el.textContent = `Sending your duel to ${out.name}…`;
        const me = squadUid();
        const pair = squadPairId(me, out.uid);
        const targets = state.gameData.map((eq, i) => equipmentCode(eq.name) + (state.imagesShown[i] || 0)).join('');
        const doc = {
            members: [me, out.uid], pair, from: me, to: out.uid,
            names: { [me]: squadCallsign(), [out.uid]: String(out.name).slice(0, 32) },
            hard: !!state.isHardMode, targets, label: out.label || 'All equipment',
            fromScore: score, fromRounds: rounds, toScore: null, toRounds: null,
            status: 'waiting',
            createdAt: firebase.firestore.FieldValue.serverTimestamp(),
            expiresAt: firebase.firestore.Timestamp.fromMillis(Date.now() + DUEL_DAYS * 86400000)
        };
        try {
            const ref = db.collection('duels').doc();
            const batch = db.batch().set(ref, doc);
            if (!isSquadmate(out.uid)) batch.set(db.collection('duelSlots').doc(pair), { duel: ref.id });
            await batch.commit();
            duelState.duels.push(Object.assign({ id: ref.id }, doc, { createdAt: Date.now() }));
            el.textContent = `⚔️ Duel sent to ${out.name}. They have ${DUEL_DAYS} days to beat ${fmtNum(score)}.`;
            el.insertAdjacentHTML('beforeend', unrankedRatingHTML(doc.hard));
        } catch (e) {
            console.warn('[Duel] Send failed:', e);
            el.textContent = e.code === 'permission-denied'
                ? `Couldn't send the duel. ${out.name} may have changed who can duel them.`
                : "Couldn't send the duel. Check your connection.";
        }
        return;
    }

    // Answering: the verdict line is already written by renderChallengeResult()
    const base = el.textContent;
    try {
        await db.collection('duels').doc(inc.id).update({
            toScore: score, toRounds: rounds, status: 'complete',
            names: Object.assign({}, inc.names, { [squadUid()]: squadCallsign() }),
            completedAt: firebase.firestore.FieldValue.serverTimestamp()
        });
        Object.assign(inc, { toScore: score, toRounds: rounds, status: 'complete', completedAt: Date.now() });
        el.innerHTML = `${escapeHtml(base)}${unrankedRatingHTML(inc.hard)}<span class="duel-debrief">${duelDetailHTML(inc)}</span>`;
        syncDuelWins();
    } catch (e) {
        console.warn('[Duel] Answer failed:', e);
        el.textContent = `${base} · Couldn't save the result${e.code === 'permission-denied' ? ' (the duel may have expired)' : ''}.`;
    }
    updateSpecialOpsStatus();
}

// Pull the cloud profile, merge with local, save locally, push merged back.
// Runs on every page load while signed in (picks up other-device progress)
// and immediately after linking/signing in with Google.
async function syncFromCloud() {
    if (!isCloudSyncEligible() || profileSyncInFlight) return;
    profileSyncInFlight = true;
    try {
        const snap = await db.collection('profiles').doc(auth.currentUser.uid).get();
        if (snap.exists) {
            const cloud = snap.data() || {};
            saveDailyData(mergeDailyData(getDailyData(), cloud.daily));
            // withUnlockDetection: medals earned on another device toast here too
            withUnlockDetection(() => saveProfile(mergeProfiles(getProfile(), cloud.profile)));
            if (!localStorage.getItem('dg_callsign') && cloud.callsign) {
                localStorage.setItem('dg_callsign', cloud.callsign);
            }
            console.log('[Sync] Cloud profile merged into local.');
        }
        await pushProfileToCloud(); // first sign-in: seeds the doc; otherwise: writes merged state
    } catch (e) {
        console.warn('[Sync] Pull failed:', e);
    } finally {
        profileSyncInFlight = false;
    }
}

function mergeDailyData(local, cloud) {
    const l = local || {}, c = cloud || {};
    // Unknown scalar fields survive, local side preferred
    const merged = Object.assign({}, c, l);

    // History: union by day — on conflict the better score stands
    merged.history = {};
    for (const src of [c.history, l.history]) {
        if (!src) continue;
        for (const [day, entry] of Object.entries(src)) {
            if (!merged.history[day] || (entry.score || 0) > (merged.history[day].score || 0)) {
                merged.history[day] = entry;
            }
        }
    }

    // Attempt locks & submission flags: union — a daily played on ANY device
    // stays locked on every device (also closes a replay loophole)
    for (const field of ['attempts', 'submitted']) {
        merged[field] = Object.assign({}, c[field], l[field]);
    }

    cleanupOldHistory(merged);
    merged.stats = calculateDailyStats(merged.history);
    return merged;
}

function mergeProfiles(local, cloud) {
    const l = Object.assign(getDefaultProfile(), local);
    const c = Object.assign(getDefaultProfile(), cloud);
    const m = getDefaultProfile();

    // Cumulative counters and bests: larger side wins. This can undercount when
    // both devices progressed independently, but it can never inflate a medal.
    ['standardGames', 'correctIds', 'correctLocations', 'perfectGames', 'bestStandardScore',
     'hardModeGames', 'bestHardScore', 'sharpEyeIds', 'bestDailyScore', 'longestStreak',
     'bestDailyTargets', 'flawlessDailies', 'xp', 'lastStandRuns', 'bestLastStandRounds', 'bestLastStandScore', 'lastStandTargets', 'battleDirectHits', 'duelWins'
    ].forEach(k => { m[k] = Math.max(l[k] || 0, c[k] || 0); });

    // Podium flags and the XP back-fill flag: true anywhere = true
    ['firstPlaceDaily', 'firstPlaceWeekly', 'firstPlaceMonthly', 'xpBackfilled']
        .forEach(k => { m[k] = !!(l[k] || c[k]); });

    // Category answer record: larger side per category (seen and correct kept as a pair)
    m.idCategoryRecord = {};
    const recKeys = new Set([...Object.keys(l.idCategoryRecord || {}), ...Object.keys(c.idCategoryRecord || {})]);
    recKeys.forEach(k => {
        const a = (l.idCategoryRecord || {})[k], b = (c.idCategoryRecord || {})[k];
        const best = !a ? b : !b ? a : (a.seen >= b.seen ? a : b);
        m.idCategoryRecord[k] = { seen: best.seen || 0, correct: best.correct || 0 };
    });

    // Distinct-country set: union
    m.idCountries = Object.assign({}, c.idCountries, l.idCountries);

    // Per-key counters: max per key
    for (const field of ['idCategoryCounts', 'idEraCounts']) {
        m[field] = {};
        const keys = new Set([...Object.keys(l[field] || {}), ...Object.keys(c[field] || {})]);
        keys.forEach(k => { m[field][k] = Math.max(l[field][k] || 0, c[field][k] || 0); });
    }

    // Once-per-period guards: keep the later key so nothing double-awards
    ['processedDailyKey', 'processedWeekKey', 'processedMonthKey', 'lastDailyKey', 'xpDayKey', 'xpDailyKey'].forEach(k => {
        const a = l[k], b = c[k];
        m[k] = (a && b) ? (String(a) > String(b) ? a : b) : (a || b || null);
    });

    // Mistakes: the most recent answer for each item wins, so something learned on
    // one device isn't brought back by an older miss on another
    m.mistakes = Object.assign({}, c.mistakes);
    for (const [name, entry] of Object.entries(l.mistakes || {})) {
        if (!m.mistakes[name] || entry.t >= m.mistakes[name].t) m.mistakes[name] = entry;
    }

    // Promotion dates: the earliest known date for each rank (0 = earned before dates were kept)
    m.rankDates = {};
    new Set([...Object.keys(l.rankDates || {}), ...Object.keys(c.rankDates || {})]).forEach(k => {
        const known = [(l.rankDates || {})[k], (c.rankDates || {})[k]].filter(v => typeof v === 'number' && v > 0);
        m.rankDates[k] = known.length ? Math.min(...known) : 0;
    });

    m.firstPlayed = Math.min(l.firstPlayed || Date.now(), c.firstPlayed || Date.now());
    m.lastUpdated = Date.now();
    return m;
}

initAuth();

/**
 * Write one leaderboard document.
 * Doc ID = dateKey_UID (the Firebase auth uid, anonymous or Google). The
 * security rules only let a signed-in user write the slot carrying their own
 * uid, so nobody can overwrite another player's score. The old
 * dateKey_DEVICEID slot was spoofable: device ids are readable in every
 * public leaderboard entry.
 * The legacy slot is still tried when the uid slot is refused, so the app
 * keeps submitting if this code goes live before the updated rules do.
 */
async function submitScoreToFirebase(callsign, score) {
    if (typeof db === 'undefined') {
        console.warn('[Leaderboard] Firestore not ready — skipping submit.');
        return;
    }
    try {
        const dateKey  = getTodaysSeed().toString();
        const deviceId = getOrCreateDeviceId();
        const entry = {
            playerName : callsign,
            deviceId   : deviceId,
            score      : score,
            dateKey    : dateKey,
            weekKey    : getWeekKey(),
            monthKey   : getMonthKey(),
            xp         : getCareerXp(getProfile()), // career XP at posting time — lets guest player cards show a rank
            timestamp  : firebase.firestore.FieldValue.serverTimestamp()
        };
        // Write a slot; if the security rules don't allow the `xp` field yet,
        // retry the same slot without it so the score is never lost over it.
        const writeSlot = async ref => {
            try {
                await ref.set(entry);
            } catch (err) {
                if (err.code !== 'permission-denied' || entry.xp === undefined) throw err;
                const withoutXp = Object.assign({}, entry);
                delete withoutXp.xp;
                await ref.set(withoutXp);
                console.warn('[Leaderboard] Rules rejected the xp field — posted the score without it.');
            }
        };
        // Every player has an auth user (anonymous by default). If the session
        // isn't up yet (very fast finish, or the first sign-in failed), try once.
        if (typeof auth !== 'undefined' && !auth.currentUser) {
            try { await auth.signInAnonymously(); } catch (e) { console.warn('[Auth] Anonymous sign-in failed:', e); }
        }
        const uid = (typeof auth !== 'undefined' && auth.currentUser) ? auth.currentUser.uid : null;
        const col = db.collection('leaderboards');
        if (uid) {
            entry.uid = uid;
            try {
                await writeSlot(col.doc(`${dateKey}_${uid}`));
                console.log('[Leaderboard] Submitted:', callsign, score);
                return;
            } catch (err) {
                if (err.code !== 'permission-denied') throw err;
                // Rules not updated yet → fall through to the legacy slot
            }
        }
        await writeSlot(col.doc(`${dateKey}_${deviceId}`));
        console.log('[Leaderboard] Submitted (legacy slot):', callsign, score);
    } catch (err) {
        console.warn('[Leaderboard] Submit failed:', err);
    }
}

// ── Firestore fetching ───────────────────────────────────────

/**
 * Fetch the period's highest-scoring docs, deduplicate per player (keeping
 * each player's best score), sort and return the top 10.
 * Player identity = auth uid when the doc has one (stable across devices for
 * Google-signed-in players, so one person never holds two board slots), else
 * deviceId, else playerName for the oldest legacy docs.
 * Returns null on error so the renderer can show an error state.
 */
function leaderboardIdentityKey(d) {
    return d.uid || d.deviceId || `legacy:${d.playerName}`;
}

/**
 * The top `limit` docs of a period, highest score first. Ordering in the query
 * matters: an unordered .limit() returns an ARBITRARY subset, so once a period
 * holds more docs than the limit the real top scores can simply be missing.
 * The ordered query needs a composite index (<field> ASC, score DESC). Until
 * that index exists Firestore rejects it with failed-precondition, and we fall
 * back to the old unordered fetch so the board keeps working.
 */
const missingLeaderboardIndexes = new Set();
async function fetchTopScoreDocs(field, key, limit, fallbackLimit) {
    const base = db.collection('leaderboards').where(field, '==', key);
    if (!missingLeaderboardIndexes.has(field)) {
        try {
            return await base.orderBy('score', 'desc').limit(limit).get();
        } catch (err) {
            if (err.code !== 'failed-precondition') throw err;
            missingLeaderboardIndexes.add(field); // don't re-try (and re-fail) every load this session
            console.warn(`[Leaderboard] Missing index for ${field} + score — using unordered fallback.`, err.message);
        }
    }
    return base.limit(fallbackLimit).get();
}

async function fetchLeaderboard(period) {
    if (typeof db === 'undefined') return null;
    try {
        // A player has at most one doc per day, so daily needs little headroom;
        // weekly/monthly fetch extra because one player can hold several top docs.
        const spec = period === 'weekly'  ? { field: 'weekKey',  key: getWeekKey(),  limit: 100 }
                   : period === 'monthly' ? { field: 'monthKey', key: getMonthKey(), limit: 200 }
                   :                        { field: 'dateKey',  key: getTodaysSeed().toString(), limit: 50 };

        const snap = await fetchTopScoreDocs(spec.field, spec.key, spec.limit, 100);

        const best = new Map();
        // Career XP only grows, so a player's highest XP across ALL their docs
        // this period is their latest rank — not just the XP on their best score.
        const topXp = new Map();
        snap.forEach(doc => {
            const d = doc.data();
            const key = leaderboardIdentityKey(d);
            if (typeof d.xp === 'number') topXp.set(key, Math.max(topXp.get(key) || 0, d.xp));
            const existing = best.get(key);
            if (!existing || d.score > existing.score) {
                best.set(key, {
                    name: d.playerName,
                    score: d.score,
                    deviceId: d.deviceId || null,
                    uid: d.uid || null,
                    key
                });
            }
        });
        best.forEach(entry => {
            entry.xp = topXp.has(entry.key) ? topXp.get(entry.key) : null;
            delete entry.key;
        });

        return Array.from(best.values())
            .sort((a, b) => b.score - a.score)
            .slice(0, 10);
    } catch (err) {
        console.warn('[Leaderboard] Fetch failed:', err);
        return null;
    }
}

/**
 * Count documents with a higher score for rank estimation.
 * Uses count() aggregation when available (SDK ≥ 9.9.0),
 * falls back to fetching doc IDs and counting locally.
 */
async function fetchUserRank(period, userScore) {
    if (typeof db === 'undefined') return null;
    try {
        const dateKey = getTodaysSeed().toString();
        let query = db.collection('leaderboards').where('score', '>', userScore);
        if (period === 'daily')        query = query.where('dateKey',  '==', dateKey);
        else if (period === 'weekly')  query = query.where('weekKey',  '==', getWeekKey());
        else if (period === 'monthly') query = query.where('monthKey', '==', getMonthKey());

        if (typeof query.count === 'function') {
            const snap = await query.count().get();
            return snap.data().count + 1;
        }
        const snap = await query.get();
        return snap.size + 1;
    } catch (err) {
        console.warn('[Leaderboard] Rank fetch failed:', err);
        return null;
    }
}

/**
 * Determine the single winner of a finished period from its leaderboard docs.
 * Ranking matches the displayed board: each player's BEST score (dedupe by
 * the same uid-first identity key), then the highest of those. Ties are broken
 * by the earliest submission (server timestamp) so there is exactly one winner.
 * Returns { uid, deviceId, score, name } or null.
 */
function determinePeriodWinner(docs) {
    const bestByPlayer = new Map();
    docs.forEach(doc => {
        const d = doc.data();
        if (!d || typeof d.score !== 'number') return;
        const id = leaderboardIdentityKey(d);
        const ts = (d.timestamp && typeof d.timestamp.toMillis === 'function')
            ? d.timestamp.toMillis() : Number.MAX_SAFE_INTEGER; // unresolved ts loses ties
        const cur = bestByPlayer.get(id);
        if (!cur || d.score > cur.score || (d.score === cur.score && ts < cur.ts)) {
            bestByPlayer.set(id, { uid: d.uid || null, deviceId: d.deviceId || null, score: d.score, ts, name: d.playerName });
        }
    });
    let winner = null;
    bestByPlayer.forEach(e => {
        if (!winner || e.score > winner.score || (e.score === winner.score && e.ts < winner.ts)) {
            winner = e;
        }
    });
    return winner;
}

/**
 * Award the "Top of the Board" tiers by checking whether THIS device finished
 * #1 on the leaderboard for each just-COMPLETED period (yesterday / last week /
 * last month). Past-period data is immutable, so the winner is final. Each
 * period is evaluated once (tracked in the profile) and only the single top
 * best-score wins — exactly one daily/weekly/monthly champion.
 */
async function checkPeriodWinners() {
    if (typeof db === 'undefined') return;

    const gd = getGameDayDate();
    const prevDay   = new Date(gd.getTime() - 86400000);
    const prevWeek  = new Date(gd.getTime() - 7 * 86400000);
    const prevMonth = new Date(Date.UTC(gd.getUTCFullYear(), gd.getUTCMonth(), 0)); // last day of prev month

    const myDeviceId = getOrCreateDeviceId();
    const periods = [
        { field: 'dateKey',  key: seedFromDate(prevDay).toString(), flag: 'firstPlaceDaily',   processed: 'processedDailyKey' },
        { field: 'weekKey',  key: weekKeyFromDate(prevWeek),        flag: 'firstPlaceWeekly',  processed: 'processedWeekKey' },
        { field: 'monthKey', key: monthKeyFromDate(prevMonth),      flag: 'firstPlaceMonthly', processed: 'processedMonthKey' }
    ];

    for (const per of periods) {
        if (getProfile()[per.processed] === per.key) continue; // already evaluated
        try {
            // Top 50 by score is plenty to find the winner and break ties
            const snap = await fetchTopScoreDocs(per.field, per.key, 50, 1000);
            const winner = snap.empty ? null : determinePeriodWinner(snap.docs);
            withUnlockDetection(() => {
                const p = getProfile();
                // uid match first (recognises wins earned on ANY of this account's
                // devices); deviceId covers guest and legacy entries.
                const myUid = (typeof auth !== 'undefined' && auth.currentUser) ? auth.currentUser.uid : null;
                const isMe = (winner && winner.uid && myUid && winner.uid === myUid)
                    || (winner && winner.deviceId && winner.deviceId === myDeviceId);
                if (isMe) p[per.flag] = true;
                p[per.processed] = per.key; // mark done so we never re-query or re-award
                saveProfile(p);
            });
        } catch (err) {
            // Leave unprocessed on failure (e.g. offline) so it retries next time.
            console.warn('[Winners] check failed for', per.field, err);
        }
    }
}

// ── Rendering ────────────────────────────────────────────────

function renderLeaderboard(entries, userScore, userRank, userCallsign, userDeviceId, userUid) {
    const list = document.getElementById('lb-list');
    if (!list) return;

    if (entries === null) {
        list.innerHTML = `<div class="lb-error">
            ⚠️ Couldn't load scores right now.<br>
            Check your connection and try again.
        </div>`;
        return;
    }

    if (entries.length === 0) {
        list.innerHTML = `<div class="lb-empty">
            <span class="lb-empty-icon">🎯</span>
            No scores yet for this period.<br>
            Be the first to claim the top spot!
        </div>`;
        return;
    }

    // Count duplicate callsigns so we know whether to disambiguate
    const nameCounts = entries.reduce((acc, { name }) => {
        const key = (name || '').toUpperCase();
        acc[key] = (acc[key] || 0) + 1;
        return acc;
    }, {});
    // Track running occurrence index per callsign (entries are score-sorted,
    // so the highest scorer named "ED" gets (1), next gets (2), etc.)
    const nameSeen = {};

    let html = '';
    let userInTopTen = false;

    // Your own rank is always known locally, and is fresher than any posted score
    const ownXp = getCareerXp(getProfile());

    entries.forEach(({ name, score, deviceId, uid, xp }, index) => {
        const rank   = index + 1;
        // Match on uid first (stable across this account's devices), then deviceId;
        // fall back to callsign for legacy rows that carry neither
        const isUser = (userUid && uid && uid === userUid)
            || (userDeviceId && deviceId && deviceId === userDeviceId)
            || (!deviceId && !uid && userCallsign && name && name.toUpperCase() === userCallsign.toUpperCase());
        if (isUser) userInTopTen = true;

        const rankClass = rank <= 3 ? `rank-${rank}` : '';
        const rankLabel = rank === 1 ? '🥇' : rank === 2 ? '🥈' : rank === 3 ? '🥉' : rank;
        const rowClass  = isUser ? 'lb-entry lb-user-entry' : 'lb-entry';
        const youBadge  = isUser ? '<span class="you-tag">YOU</span>' : '';

        // If multiple entries share this callsign, append a sequential (n) suffix
        const nameKey = (name || '').toUpperCase();
        const isDuplicate = nameCounts[nameKey] > 1;
        nameSeen[nameKey] = (nameSeen[nameKey] || 0) + 1;
        const displayName = isDuplicate ? `${name} (${nameSeen[nameKey]})` : name;

        // Rows with a stable identity open that player's profile card
        const profileAttrs = (uid || deviceId)
            ? ` role="button" tabindex="0" data-profile="1" data-uid="${escapeHtml(uid || '')}" data-device="${escapeHtml(deviceId || '')}" data-name="${escapeHtml(displayName || '')}"`
            : '';

        html += `<div class="${rowClass}"${profileAttrs}>
            <span class="lb-rank ${rankClass}">${rankLabel}</span>
            <span class="lb-callsign">${rankAbbrHTML(isUser ? Math.max(ownXp, xp || 0) : xp)}${escapeHtml(displayName)}${youBadge}</span>
            <span class="lb-score">${Number(score).toLocaleString()}</span>
        </div>`;
    });

    // Append user row below the separator when they are outside the top 10
    if (!userInTopTen && userCallsign && userScore > 0 && userRank !== null) {
        html += `<div class="lb-separator">· · ·</div>
        <div class="lb-entry lb-user-entry" role="button" tabindex="0" data-profile="1" data-uid="${escapeHtml(userUid || '')}" data-device="${escapeHtml(userDeviceId || '')}" data-name="${escapeHtml(userCallsign)}">
            <span class="lb-rank">${ordinalSuffix(userRank)}</span>
            <span class="lb-callsign">${rankAbbrHTML(ownXp)}${escapeHtml(userCallsign)}<span class="you-tag">YOU</span></span>
            <span class="lb-score">${Number(userScore).toLocaleString()}</span>
        </div>`;
    }

    list.innerHTML = html;
}

// ── Orchestrator ─────────────────────────────────────────────

// ── Leaderboard reset countdown ──────────────────────────────
// Period boundaries match the game-day (07:00 UTC) keys used by getTodaysSeed /
// getWeekKey / getMonthKey, so the countdown lands exactly when the leaderboard
// rolls over.
function getNextPeriodReset(period) {
    const now = new Date();
    const DAY_MS = 86400000;
    if (period === 'weekly') {
        // Next Monday at 07:00 UTC, strictly in the future
        let r = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate(), RESET_HOUR_UTC, 0, 0, 0));
        while (r.getUTCDay() !== 1 || r.getTime() <= now.getTime()) {
            r = new Date(r.getTime() + DAY_MS);
        }
        return r;
    }
    if (period === 'monthly') {
        // 1st of the (game) month at 07:00 UTC, strictly in the future
        let r = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1, RESET_HOUR_UTC, 0, 0, 0));
        if (r.getTime() <= now.getTime()) {
            r = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() + 1, 1, RESET_HOUR_UTC, 0, 0, 0));
        }
        return r;
    }
    // daily — next 07:00 UTC
    let r = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate(), RESET_HOUR_UTC, 0, 0, 0));
    if (r.getTime() <= now.getTime()) r = new Date(r.getTime() + DAY_MS);
    return r;
}

function formatCountdown(ms) {
    if (ms < 0) ms = 0;
    const totalSec = Math.floor(ms / 1000);
    const days = Math.floor(totalSec / 86400);
    const hrs  = Math.floor((totalSec % 86400) / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;
    const pad = n => String(n).padStart(2, '0');
    return days > 0
        ? `${days}d ${pad(hrs)}:${pad(mins)}:${pad(secs)}`
        : `${pad(hrs)}:${pad(mins)}:${pad(secs)}`;
}

let lbCountdownInterval = null;
let leaderboardRequest = 0;
// The reset instant we're currently counting down to, so we can detect the exact
// tick the period rolls over and refresh the (now reset) leaderboard.
let lbCountdownTarget = null; // { period, time }

function updateLbCountdown() {
    const timerEl = document.getElementById('lb-countdown-timer');
    const modal = document.getElementById('daily-leaderboard-modal');
    const globalPanel = document.getElementById('lb-panel-global');
    // Only tick while the global leaderboard view is actually on screen
    if (!timerEl || !modal || modal.classList.contains('hidden') ||
        !globalPanel || globalPanel.classList.contains('hidden')) {
        return;
    }
    const period   = document.querySelector('.lb-period-tab.active')?.dataset.period || 'daily';
    const targetMs  = getNextPeriodReset(period).getTime();
    const remaining = targetMs - Date.now();

    // Period rollover: getNextPeriodReset() jumps to a later instant the moment the
    // boundary passes. When that happens for the period we're viewing, the leaderboard
    // keys (dateKey/weekKey/monthKey) have rolled over too — re-fetch so the just-ended
    // period's entries clear out instead of lingering on screen. Guard on `period` so a
    // simple tab switch (daily→weekly) doesn't count as a rollover.
    if (lbCountdownTarget && lbCountdownTarget.period === period && targetMs > lbCountdownTarget.time) {
        lbCountdownTarget = { period, time: targetMs };
        timerEl.textContent = formatCountdown(Math.max(0, remaining));
        loadGlobalLeaderboard(period); // refresh list + re-evaluate period winners
        return;
    }
    lbCountdownTarget = { period, time: targetMs };

    timerEl.textContent = remaining <= 0 ? 'Resetting…' : formatCountdown(remaining);
}

function startLbCountdown() {
    updateLbCountdown();                       // immediate paint
    if (lbCountdownInterval) return;           // singleton ticker
    lbCountdownInterval = setInterval(updateLbCountdown, 1000);
}

async function loadGlobalLeaderboard(period) {
    startLbCountdown();
    checkPeriodWinners(); // award Top of the Board for any just-closed period (fire-and-forget)
    const list = document.getElementById('lb-list');
    if (!list) return;
    const request = ++leaderboardRequest; // a slow load for a tab since left is ignored

    list.innerHTML = `<div class="lb-loading">
        <div class="lb-skeleton"></div>
        <div class="lb-skeleton"></div>
        <div class="lb-skeleton"></div>
        <div class="lb-skeleton"></div>
        <div class="lb-skeleton"></div>
    </div>`;

    const userCallsign = localStorage.getItem('dg_callsign') || '';
    const userDeviceId = localStorage.getItem('dg_device_id') || '';
    const userUid      = (typeof auth !== 'undefined' && auth.currentUser) ? auth.currentUser.uid : '';
    const userScore    = (state && state.isDailyMode) ? (state.score || 0) : 0;

    if (period === 'squad') {
        const squad = await fetchSquadLeaderboard();
        if (request === leaderboardRequest) renderSquadLeaderboard(squad);
        return;
    }

    const [entries, userRank] = await Promise.all([
        fetchLeaderboard(period),
        (userCallsign && userScore > 0)
            ? fetchUserRank(period, userScore)
            : Promise.resolve(null)
    ]);

    if (request !== leaderboardRequest) return;
    renderLeaderboard(entries, userScore, userRank, userCallsign, userDeviceId, userUid);
}

// ── Tab helpers ──────────────────────────────────────────────

/** The modal only shows the leaderboard now (personal stats moved to the
 *  Service Record), so this just sets its title. */
function lbSwitchToTab() {
    const title = document.getElementById('lb-modal-title');
    if (title) title.innerHTML = 'DAILY <span class="highlight">LEADERBOARD</span>';
}

// ── Setup: tab event listeners ───────────────────────────────

function setupLeaderboardModal() {
    // Period sub-tabs: DAILY | WEEKLY | MONTHLY
    document.querySelectorAll('.lb-period-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            document.querySelectorAll('.lb-period-tab').forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            loadGlobalLeaderboard(tab.dataset.period);
        });
    });

    // Leaderboard rows → player profile card (delegated: rows are re-rendered)
    const list = document.getElementById('lb-list');
    if (list) {
        const openFromRow = target => {
            const row = target.closest('[data-profile]');
            if (!row) return false;
            openPlayerProfile({ uid: row.dataset.uid, deviceId: row.dataset.device, name: row.dataset.name });
            return true;
        };
        list.addEventListener('click', e => {
            const sq = e.target.closest('[data-sq-lb]');
            if (sq) {
                document.getElementById('daily-leaderboard-modal')?.classList.add('hidden');
                if (sq.dataset.sqLb === 'signin') openSignInModal();
                else openServiceRecord('squad', 'start');
                return;
            }
            openFromRow(e.target);
        });
        list.addEventListener('keydown', e => {
            if ((e.key === 'Enter' || e.key === ' ') && openFromRow(e.target)) e.preventDefault();
        });
    }

    // Player profile card: close button, backdrop click, Escape
    const profileModal = document.getElementById('player-profile-modal');
    if (profileModal) {
        document.getElementById('player-profile-close-btn')?.addEventListener('click', closePlayerProfile);
        profileModal.addEventListener('click', e => { if (e.target === profileModal) closePlayerProfile(); });
        document.addEventListener('keydown', e => {
            if (e.key === 'Escape' && !profileModal.classList.contains('hidden')) closePlayerProfile();
        });
    }
}

// ── Post-game inline callsign panel (Option 1) ───────────────

function setupCallsignModal() {
    const panel     = document.getElementById('inline-callsign-panel');
    const input     = document.getElementById('inline-callsign-input');
    const submitBtn = document.getElementById('inline-callsign-submit-btn');

    if (!panel || !input || !submitBtn) return;

    // Live-sanitise input: strip illegal chars, force uppercase
    input.addEventListener('input', () => {
        const cleaned = input.value.replace(/[^A-Za-z0-9\-_]/g, '').toUpperCase();
        if (input.value !== cleaned) input.value = cleaned;
    });

    async function handleSubmit() {
        const callsign = sanitiseCallsign(input.value || '');
        if (!callsign) {
            input.style.borderColor = '#ff4455';
            input.focus();
            setTimeout(() => { input.style.borderColor = ''; }, 1300);
            return;
        }

        // Disable input and button
        submitBtn.disabled = true;
        input.disabled = true;

        localStorage.setItem('dg_callsign', callsign);
        state.playerName = callsign;

        // Visual feedback
        submitBtn.textContent = 'SUBMITTING...';

        const dataBeforeSubmit = getDailyData();
        const previousBestScore = dataBeforeSubmit.stats?.bestScore || 0;

        // Submit both locally and to Firestore
        submitDailyScore(callsign, state.score);
        await submitScoreToFirebase(callsign, state.score);

        // Success transition
        submitBtn.textContent = 'SUBMITTED! 🏆';
        panel.classList.add('submitted');

        // Dynamically compute and reveal streak/high score stats banner
        const dataAfterSubmit = getDailyData();
        const stats = dataAfterSubmit.stats;

        const isNewHighScore = state.score > previousBestScore && previousBestScore > 0;
        const isFirstScore = previousBestScore === 0;

        const dailySummaryBar = document.getElementById('daily-summary-bar');
        const summaryContent = document.getElementById('daily-summary-content');
        if (dailySummaryBar && summaryContent) {
            let html = '';
            if (isNewHighScore) html += `<span class="summary-highlight new-high">🏆 NEW HIGH SCORE!</span>`;
            else if (isFirstScore) html += `<span class="summary-highlight first-score">⭐ First Speedrun Complete!</span>`;
            if (stats && stats.currentStreak > 0) html += `<span class="summary-streak">🔥 ${stats.currentStreak} Day Streak</span>`;
            summaryContent.innerHTML = html;
            if (html) {
                dailySummaryBar.classList.remove('hidden');
                dailySummaryBar.style.opacity = '0';
                dailySummaryBar.style.transition = 'opacity 0.4s ease';
                setTimeout(() => { dailySummaryBar.style.opacity = '1'; }, 100);
            }
        }

        // Highlight stats/leaderboard button on the debrief screen
        const statsBtn = document.getElementById('view-daily-stats-btn');
        if (statsBtn) {
            statsBtn.classList.add('btn-pulse-cta');
        }

        // Queue the review prompt — fires next time the leaderboard is closed
        markReviewPromptCandidate({ wasNewPb: isNewHighScore });

        // Smoothly collapse panel
        setTimeout(() => {
            panel.style.transition = 'all 0.5s ease';
            panel.style.maxHeight = panel.scrollHeight + 'px';
            setTimeout(() => {
                panel.style.maxHeight = '0';
                panel.style.padding = '0';
                panel.style.marginTop = '0';
                panel.style.border = 'none';
                panel.style.opacity = '0';
                setTimeout(() => panel.classList.add('hidden'), 500);
            }, 100);
        }, 1200);
    }

    submitBtn.addEventListener('click', handleSubmit);
    input.addEventListener('keydown', e => { if (e.key === 'Enter') handleSubmit(); });
}

// ── Post-game Callsign Submit Modal (triggered from LEADERBOARD button) ──────

function hasSubmittedDailyScoreToday() {
    const data = getDailyData();
    const todayKey = getTodaysSeed().toString();
    // Gate on the leaderboard-submission flag, NOT the local history record —
    // the latter is written for every completed run even before any callsign is posted.
    return !!(data.submitted && data.submitted[todayKey]);
}

function openDailyLeaderboardOnGlobal() {
    const leaderboardModal = document.getElementById('daily-leaderboard-modal');
    if (!leaderboardModal) return;
    lbSwitchToTab('global');
    const period = document.querySelector('.lb-period-tab.active')?.dataset.period || 'daily';
    loadGlobalLeaderboard(period);
    leaderboardModal.classList.remove('hidden');
}

function openCallsignSubmitModal() {
    const modal = document.getElementById('callsign-submit-modal');
    const input = document.getElementById('callsign-submit-input');
    const submitBtn = document.getElementById('callsign-submit-btn');
    if (!modal || !input || !submitBtn) return;
    input.disabled = false;
    input.value = localStorage.getItem('dg_callsign') || '';
    submitBtn.disabled = false;
    submitBtn.textContent = 'POST SCORE 🏆';
    modal.classList.remove('hidden');
    setTimeout(() => input.focus(), 50);
}

function setupCallsignSubmitModal() {
    const modal = document.getElementById('callsign-submit-modal');
    const input = document.getElementById('callsign-submit-input');
    const submitBtn = document.getElementById('callsign-submit-btn');
    const skipBtn = document.getElementById('callsign-submit-skip-btn');
    if (!modal || !input || !submitBtn || !skipBtn) return;

    input.addEventListener('input', () => {
        const cleaned = input.value.replace(/[^A-Za-z0-9\-_]/g, '').toUpperCase();
        if (input.value !== cleaned) input.value = cleaned;
    });

    async function handleSubmit() {
        const callsign = sanitiseCallsign(input.value || '');
        if (!callsign) {
            input.style.borderColor = '#ff4455';
            input.focus();
            setTimeout(() => { input.style.borderColor = ''; }, 1300);
            return;
        }

        submitBtn.disabled = true;
        input.disabled = true;
        submitBtn.textContent = 'SUBMITTING...';

        localStorage.setItem('dg_callsign', callsign);
        state.playerName = callsign;

        const dataBeforeSubmit = getDailyData();
        const previousBestScore = dataBeforeSubmit.stats?.bestScore || 0;

        submitDailyScore(callsign, state.score);
        await submitScoreToFirebase(callsign, state.score);

        submitBtn.textContent = 'SUBMITTED! 🏆';

        // Update summary bar on debrief screen
        const dataAfterSubmit = getDailyData();
        const stats = dataAfterSubmit.stats;
        const isNewHighScore = state.score > previousBestScore && previousBestScore > 0;
        const isFirstScore = previousBestScore === 0;

        const dailySummaryBar = document.getElementById('daily-summary-bar');
        const summaryContent = document.getElementById('daily-summary-content');
        if (dailySummaryBar && summaryContent) {
            let html = '';
            if (isNewHighScore) html += `<span class="summary-highlight new-high">🏆 NEW HIGH SCORE!</span>`;
            else if (isFirstScore) html += `<span class="summary-highlight first-score">⭐ First Speedrun Complete!</span>`;
            if (stats && stats.currentStreak > 0) html += `<span class="summary-streak">🔥 ${stats.currentStreak} Day Streak</span>`;
            summaryContent.innerHTML = html;
            if (html) dailySummaryBar.classList.remove('hidden');
        }

        // Queue the review prompt for after the leaderboard is dismissed
        markReviewPromptCandidate({ wasNewPb: isNewHighScore });

        // Close submit modal then open the leaderboard
        setTimeout(() => {
            modal.classList.add('hidden');
            openDailyLeaderboardOnGlobal();
        }, 800);
    }

    submitBtn.addEventListener('click', handleSubmit);
    input.addEventListener('keydown', e => { if (e.key === 'Enter') handleSubmit(); });
    skipBtn.addEventListener('click', () => {
        modal.classList.add('hidden');
        openDailyLeaderboardOnGlobal();
    });
    // Click outside to close (skips submission)
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.add('hidden');
        }
    });
}

// ── Play Store Review Prompt ─────────────────────────────────

const REVIEW_PROMPT_KEY = 'dg_review_prompt';
const REVIEW_MIN_DAILIES = 3;          // require ≥3 completed daily challenges
const REVIEW_REASK_DAYS = 30;          // 30-day cooldown after "Maybe later"
const REVIEW_REASK_MIN_NEW_DAILIES = 5; // and at least 5 more dailies played
const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=com.defenceguesser.twa';

// Flag set by the submission flow; consumed when the leaderboard modal closes.
let _reviewPromptPending = false;

function getReviewPromptState() {
    try {
        const raw = localStorage.getItem(REVIEW_PROMPT_KEY);
        if (!raw) return { status: null, lastDismissedAt: 0, totalDaysAtDismiss: 0 };
        return JSON.parse(raw);
    } catch {
        return { status: null, lastDismissedAt: 0, totalDaysAtDismiss: 0 };
    }
}

function setReviewPromptState(patch) {
    const current = getReviewPromptState();
    const next = { ...current, ...patch };
    try { localStorage.setItem(REVIEW_PROMPT_KEY, JSON.stringify(next)); } catch {}
}

/**
 * Decide whether the review prompt should be shown right now.
 * Triggered only after a daily-challenge score has just been submitted and
 * we've confirmed it was a new personal best (handled by caller).
 */
function shouldShowReviewPrompt(totalDays) {
    const st = getReviewPromptState();
    if (st.status === 'rated') return false;
    if (typeof totalDays !== 'number' || totalDays < REVIEW_MIN_DAILIES) return false;
    if (st.status === 'dismissed') {
        const daysSince = (Date.now() - (st.lastDismissedAt || 0)) / (1000 * 60 * 60 * 24);
        if (daysSince < REVIEW_REASK_DAYS) return false;
        const newDailiesSince = totalDays - (st.totalDaysAtDismiss || 0);
        if (newDailiesSince < REVIEW_REASK_MIN_NEW_DAILIES) return false;
    }
    return true;
}

/**
 * Marks the user as a candidate for the review prompt. Called after a
 * successful daily-challenge submission that produced a new personal best.
 * The actual prompt is shown later — when the user closes the leaderboard —
 * so it doesn't interrupt the "see myself on the board" moment.
 */
function markReviewPromptCandidate({ wasNewPb }) {
    if (!wasNewPb) return;
    const stats = getDailyData().stats;
    const totalDays = stats?.totalDays || 0;
    if (shouldShowReviewPrompt(totalDays)) {
        _reviewPromptPending = true;
    }
}

function maybeShowReviewPrompt() {
    if (!_reviewPromptPending) return;
    _reviewPromptPending = false;
    const modal = document.getElementById('review-prompt-modal');
    if (modal) modal.classList.remove('hidden');
}

function setupReviewPromptModal() {
    const modal = document.getElementById('review-prompt-modal');
    const rateBtn = document.getElementById('review-rate-btn');
    const laterBtn = document.getElementById('review-later-btn');
    if (!modal || !rateBtn || !laterBtn) return;

    rateBtn.addEventListener('click', () => {
        setReviewPromptState({ status: 'rated' });
        modal.classList.add('hidden');
        // On Android the https URL is captured by the Play Store app via intent;
        // off-Android it opens the web Play Store page.
        window.open(PLAY_STORE_URL, '_blank', 'noopener');
    });

    laterBtn.addEventListener('click', () => {
        const totalDays = getDailyData().stats?.totalDays || 0;
        setReviewPromptState({
            status: 'dismissed',
            lastDismissedAt: Date.now(),
            totalDaysAtDismiss: totalDays
        });
        modal.classList.add('hidden');
    });
}

/* ===================================================================== */
/* ====================  AWARDS / SERVICE RECORD  ====================== */
/* ===================================================================== */

const PROFILE_STORAGE_KEY = 'dg_profile';
const SHARP_EYE_THRESHOLD = 5; // a correct ID at <5% image reveal counts as a "Sharp Eye"

// Cumulative player profile. Updated at the end of every game. Powers all medals.
function getDefaultProfile() {
    return {
        v: 1,
        standardGames: 0,        // standard missions completed
        correctIds: 0,           // lifetime correct IDs (bonus question, or country in the daily)
        correctLocations: 0,     // lifetime correct country placements (standard + daily)
        perfectGames: 0,         // standard games with every location AND every ID correct
        bestStandardScore: 0,
        // hard mode
        hardModeGames: 0,
        bestHardScore: 0,
        sharpEyeIds: 0,          // correct IDs made at very low image reveal
        // arsenal knowledge (from the same IDs as correctIds)
        idCountries: {},         // { "Russia": true, ... } distinct countries correctly IDed
        idCategoryCounts: {},    // { "Main Battle Tank": 7, ... } per game-category
        idEraCounts: {},         // { "Cold War": n, "Modern": n }
        // per-category answer record, for strongest / weakest skill ratings:
        // { "Main Battle Tank": { seen: answers given, correct: right ones } }.
        // Counted from v2.9 on (older games only kept the correct count above).
        idCategoryRecord: {},
        // missed equipment, keyed by name (ids are not unique in data.js):
        // { "M1 Abrams": { n: correct reviews so far, t: when, img: photo shown } }
        mistakes: {},
        // daily-derived (synced from the daily store / run)
        bestDailyScore: 0,
        longestStreak: 0,
        bestDailyTargets: 0,
        flawlessDailies: 0,
        lastStandRuns: 0,         // Last Stand runs finished
        bestLastStandRounds: 0,   // most targets survived in one run
        bestLastStandScore: 0,
        lastStandTargets: 0,      // targets survived across all runs (for the average)
        battleDirectHits: 0,      // daily battles guessed inside the battle area
        duelWins: 0,              // duels won (counted from the duel list)
        firstPlaceDaily: false,   // finished #1 on a completed daily leaderboard
        firstPlaceWeekly: false,  // finished #1 on a completed weekly leaderboard
        firstPlaceMonthly: false, // finished #1 on a completed monthly leaderboard
        processedDailyKey: null,  // last completed daily/weekly/monthly period already
        processedWeekKey: null,   // evaluated for a winner (so we never re-query or
        processedMonthKey: null,  // re-award the same period)
        lastDailyKey: null,      // guards once-per-day daily increments
        // career XP (rank is always derived from XP, never stored)
        xp: 0,                   // XP earned from missions; medal XP is derived on top
        xpDayKey: null,          // game day the first-mission bonus was last paid
        xpDailyKey: null,        // game day daily-challenge XP was last paid
        xpBackfilled: false,     // back-dated XP for pre-XP play has been applied
        rankDates: {},           // rank name -> when it was first reached (0 = before dates were kept)
        firstPlayed: Date.now(),
        lastUpdated: Date.now()
    };
}

function getProfile() {
    try {
        const stored = localStorage.getItem(PROFILE_STORAGE_KEY);
        if (!stored) return getDefaultProfile();
        return Object.assign(getDefaultProfile(), JSON.parse(stored));
    } catch (e) {
        return getDefaultProfile();
    }
}

function saveProfile(p) {
    try {
        p.lastUpdated = Date.now();
        localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(p));
        updateRankDisplays();
        updateMistakeCounts();
        scheduleProfileSync(); // mirror to cloud when signed in with Google
    } catch (e) {
        console.error('Failed to save profile:', e);
    }
}

// ── Review my mistakes ──────────────────────────────────────
// A missed item (n: 0) is learned (n: 1 or more) once its location is answered correctly.
// Learned entries are kept so cloud merges know they're done.
const MISTAKE_REVIEW_SIZE = 5;

function recordMistakeAnswer(equipment, correct) {
    const p = getProfile();
    const entry = p.mistakes[equipment.name];
    const now = Date.now();

    if (correct) {
        if (!entry || !isMistakeDue(entry)) return;
        p.mistakes[equipment.name] = { n: 1, t: now, img: state.currentImageIndex };
    } else {
        p.mistakes[equipment.name] = { n: 0, t: now, img: state.currentImageIndex };
        if (!state.missedThisGame.includes(equipment.name)) state.missedThisGame.push(equipment.name);
    }
    saveProfile(p);
}

function isMistakeDue(entry) {
    return entry.n === 0;
}

// Equipment to review, longest-waiting first
function getDueMistakes() {
    const mistakes = getProfile().mistakes;
    return equipmentData
        .filter(eq => mistakes[eq.name] && isMistakeDue(mistakes[eq.name]))
        .sort((a, b) => mistakes[a.name].t - mistakes[b.name].t);
}

// Review everything due, or only the given equipment names
function startMistakeReview(names = null) {
    let due = getDueMistakes();
    if (names) due = due.filter(eq => names.includes(eq.name));
    if (due.length === 0) return;
    startGame(false, null, due.slice(0, MISTAKE_REVIEW_SIZE));
}

// Practice Hub link and the small count on the landing page button
function updateMistakeCounts() {
    const due = getDueMistakes();

    const homeCount = document.getElementById('practice-btn-count');
    homeCount.textContent = due.length ? ` · ${due.length}` : '';
    homeCount.title = due.length ? 'Mistakes to review' : '';

    const btn = document.getElementById('mistakes-btn');
    btn.classList.toggle('hidden', due.length === 0);
    btn.textContent = `↻ Review my mistakes · ${due.length}`;
}

function renderDebriefMistakes() {
    const review = state.isReviewMode;
    const missed = state.missedThisGame.length;
    const due = getDueMistakes();

    // .review-debrief hides the score, grade, XP and share panels
    screens.gameOver.classList.toggle('review-debrief', review);
    document.getElementById('debrief-title').innerHTML = review
        ? 'REVIEW <span class="highlight">COMPLETE</span>'
        : state.isLastStand ? 'LAST <span class="highlight">STAND</span>'
        : 'MISSION <span class="highlight">DEBRIEF</span>';

    let text = '';
    if (review) {
        const mistakes = getProfile().mistakes;
        const entries = state.gameData.map(eq => mistakes[eq.name]);
        const remaining = entries.filter(e => isMistakeDue(e)).length; // missed again, or skipped
        const learned = entries.length - remaining;
        text = [
            learned ? `${learned} learned` : '',
            remaining ? `${remaining} still to review` : ''
        ].filter(Boolean).join(' · ');
    } else if (missed) {
        // No button on the daily: leaving would lose a score that hasn't been posted yet
        text = state.isDailyMode
            ? `${missed} missed · saved to review in the Practice Hub`
            : `You missed ${missed} of ${state.maxRounds}`;
    }
    document.getElementById('debrief-mistakes-text').textContent = text;
    document.getElementById('debrief-mistakes').classList.toggle('hidden', !text);
    document.getElementById('debrief-review-btn').classList.toggle('hidden', review || state.isDailyMode || !missed);

    const restartBtn = document.getElementById('restart-btn');
    restartBtn.textContent = review ? 'REVIEW MORE' : state.challenge ? 'NEW GAME' : 'RE-DEPLOY';
    if (review) restartBtn.classList.toggle('hidden', due.length === 0);
}

// Map an equipment in-service year to an era bucket
function getEra(year) {
    if (typeof year !== 'number') return null;
    return year <= 1991 ? 'Cold War' : 'Modern';
}

// Map a raw equipment type to its game-category key (reuses the shared helper)
function categoryOfType(type) {
    const fake = { type };
    const match = GAME_CATEGORIES.find(c => equipmentMatchesCategory(fake, c.key));
    return match ? match.key : null;
}

// Wrap a profile mutation so we can detect medals newly unlocked by it and toast them
function withUnlockDetection(mutateFn) {
    const before = getUnlockedTierKeys(getProfile());
    mutateFn();
    const after = getUnlockedTierKeys(getProfile());
    const fresh = [...after].filter(k => !before.has(k));
    if (fresh.length) showMedalToast(fresh);
}

// One answered identification (right or wrong) toward the category skill ratings
function recordCategoryAnswer(p, type, correct) {
    const cat = categoryOfType(type);
    if (!cat) return;
    if (!p.idCategoryRecord) p.idCategoryRecord = {};
    const rec = p.idCategoryRecord[cat] || (p.idCategoryRecord[cat] = { seen: 0, correct: 0 });
    rec.seen++;
    if (correct) rec.correct++;
}

// Count one identified item toward Identifier and the Arsenal medals
function recordIdentification(p, r) {
    p.correctIds++;
    // distinct countries (split dual-origin)
    String(r.origin || '').split(/\s*\/\s*/).forEach(c => {
        c = c.trim();
        if (c) p.idCountries[c] = true;
    });
    // per game-category
    const cat = categoryOfType(r.type);
    if (cat) p.idCategoryCounts[cat] = (p.idCategoryCounts[cat] || 0) + 1;
    // per era
    const era = getEra(r.inService);
    if (era) p.idEraCounts[era] = (p.idEraCounts[era] || 0) + 1;
}

// Record a completed STANDARD game (called from endGame)
function recordStandardGameStats() {
    withUnlockDetection(() => {
        const p = getProfile();
        const rounds = state.roundResults || [];
        const isHard = state.isHardMode;

        const lastStand = state.isLastStand;
        if (lastStand) {
            // Its own bests; IDs, countries and categories still count toward medals
            p.lastStandRuns = (p.lastStandRuns || 0) + 1;
            p.lastStandTargets = (p.lastStandTargets || 0) + rounds.length;
            state.lastStandBest = { rounds: p.bestLastStandRounds || 0, score: p.bestLastStandScore || 0 };
            p.bestLastStandRounds = Math.max(p.bestLastStandRounds || 0, rounds.length);
            p.bestLastStandScore = Math.max(p.bestLastStandScore || 0, state.score);
        } else {
            p.standardGames++;
            if (isHard) p.hardModeGames++;
        }

        let allLoc = rounds.length > 0;
        let allId = rounds.length > 0;

        rounds.forEach(r => {
            if (r.locationCorrect) p.correctLocations++; else allLoc = false;
            // Only rounds where the name question was answered count for the ratings
            if (r.bonusAnswered) recordCategoryAnswer(p, r.type, r.bonusCorrect);

            if (r.bonusCorrect) {
                recordIdentification(p, r);
                // sharp eye (hard mode, low reveal)
                if (isHard && typeof r.revealPercent === 'number' && r.revealPercent < SHARP_EYE_THRESHOLD) {
                    p.sharpEyeIds++;
                }
            } else {
                allId = false;
            }
        });

        if (!lastStand) {
            if (state.score > p.bestStandardScore) p.bestStandardScore = state.score;
            if (isHard && state.score > p.bestHardScore) p.bestHardScore = state.score;
            if (allLoc && allId) p.perfectGames++;
        }

        saveProfile(p);
    });
}

// Record a completed DAILY run (called from submitDailyScore, after stats recalculated)
function recordDailyStats() {
    withUnlockDetection(() => {
        const p = getProfile();
        const stats = getDailyData().stats || {};
        const todayKey = getTodaysSeed().toString();

        // Maxes are idempotent — safe to update on any (re)submit
        if ((stats.bestScore || 0) > p.bestDailyScore) p.bestDailyScore = stats.bestScore;
        if ((stats.longestStreak || 0) > p.longestStreak) p.longestStreak = stats.longestStreak;

        // Per-run increments — only once per calendar day
        if (p.lastDailyKey !== todayKey) {
            const results = state.speedrunResults || [];
            const targets = results.filter(r => r.correct).length;
            if (targets > p.bestDailyTargets) p.bestDailyTargets = targets;

            // The daily never asks for the name, so the right country counts as the ID
            results.forEach(r => {
                recordCategoryAnswer(p, r.type, r.correct);
                if (!r.correct) return;
                p.correctLocations++;
                recordIdentification(p, r);
            });

            if (results.length > 0 && results.every(r => r.correct)) p.flawlessDailies++;

            p.lastDailyKey = todayKey;
        }

        saveProfile(p);
    });
}

// ── Medal definitions ────────────────────────────────────────────────
// Each medal has tier thresholds; the highest threshold the metric meets is the
// earned tier. `icon` points at an image the user will add under Awards/.
const MEDAL_TIER_LABELS = ['Bronze', 'Silver', 'Gold'];

// Medal art is per-tier: the card shows `Awards/<iconBase>_<TierLabel>.png`
// (e.g. Campaign_Bronze.png, Campaign_Silver.png, Campaign_Gold.png). A locked
// medal previews its Bronze art greyed-out; missing files fall back to a glyph.
const MEDALS = [
    // 1. Campaign (cumulative)
    { id: 'campaign_missions', name: 'Campaign Service', iconBase: 'Campaign',     bucket: 'Campaign', desc: 'Standard missions completed', tiers: [25, 100, 250], metric: p => p.standardGames },
    { id: 'campaign_ids',      name: 'Identifier',       iconBase: 'Identifier',   bucket: 'Campaign', desc: 'Equipment correctly identified', tiers: [100, 500, 1500], metric: p => p.correctIds },

    // 2. Daily challenge
    { id: 'daily_score',   name: 'Top of the Board', iconBase: 'First', bucket: 'Daily',
      desc: 'Finish #1 on the Daily Challenge leaderboard when a period ends — Bronze for a day, Silver for a week, Gold for a month.',
      tiers: [1, 2, 3],
      tierReqs: ['Win a day', 'Win a week', 'Win a month'],
      metric: p => (p.firstPlaceMonthly ? 3 : p.firstPlaceWeekly ? 2 : p.firstPlaceDaily ? 1 : 0) },
    { id: 'daily_streak',  name: 'On the Wire',       iconBase: 'Streak',         bucket: 'Daily', desc: 'Longest daily streak (days)', tiers: [7, 14, 30], metric: p => p.longestStreak },
    { id: 'daily_flawless',name: 'Flawless',          iconBase: 'Flawless',       bucket: 'Daily', desc: 'Daily Challenge runs with no mistakes', tiers: [1, 8, 25], metric: p => p.flawlessDailies },
    { id: 'daily_targets', name: 'Speed Runner',      iconBase: 'Runner',         bucket: 'Daily', desc: st => `Clear ${st.nextThreshold} correct targets on a daily challenge`, tiers: [8, 12, 15], metric: p => p.bestDailyTargets },

    // 3. Marksmanship
    { id: 'marks_perfect', name: 'Perfect Op', iconBase: 'Perfect', bucket: 'Marksmanship', desc: 'Perfect games (all locations + all IDs)', tiers: [1, 10, 30], metric: p => p.perfectGames },

    // 4. Hard mode
    { id: 'hard_games',    name: 'Into the Fog', iconBase: 'Hardmode', bucket: 'Hard Mode', desc: 'Hard-mode missions completed', tiers: [1, 25, 75], metric: p => p.hardModeGames },
    { id: 'hard_score',    name: 'Frostbite',    iconBase: 'Cold',  bucket: 'Hard Mode', desc: 'Best hard-mode score', tiers: [25000, 40000, 50000], metric: p => p.bestHardScore },
    { id: 'hard_sharpeye', name: 'Sharp Eye',    iconBase: 'Speed',      bucket: 'Hard Mode', desc: 'IDs made with the image 5% revealed', tiers: [1, 10, 30], metric: p => p.sharpEyeIds },

    // 5. Arsenal knowledge
    { id: 'arsenal_countries', name: 'Global', iconBase: 'Global',        bucket: 'Arsenal', desc: 'Distinct countries identified', tiers: [15, 25, 35], metric: p => Object.keys(p.idCountries || {}).length },
    { id: 'arsenal_tanks',     name: 'Armour',       iconBase: 'Tank',          bucket: 'Arsenal', desc: 'Tanks correctly identified', tiers: [8, 16, 24], metric: p => (p.idCategoryCounts || {})['Main Battle Tank'] || 0 },
    { id: 'arsenal_aircraft',  name: 'Aviator',      iconBase: 'Aircraft',      bucket: 'Arsenal', desc: 'Aircraft correctly identified', tiers: [16, 33, 50], metric: p => (p.idCategoryCounts || {})['Fighter Aircraft'] || 0 },
    { id: 'arsenal_naval',     name: 'Mariner',      iconBase: 'Naval',         bucket: 'Arsenal', desc: 'Naval vessels correctly identified', tiers: [5, 11, 16], metric: p => (p.idCategoryCounts || {})['Naval Vessel'] || 0 },
    { id: 'arsenal_coldwar',   name: 'Cold Warrior', iconBase: 'Coldwar',       bucket: 'Arsenal', desc: 'Cold War-era equipment identified', tiers: [20, 50, 100], metric: p => (p.idEraCounts || {})['Cold War'] || 0 },
    { id: 'arsenal_modern',    name: 'Modern Arsenal',iconBase: 'Modern',       bucket: 'Arsenal', desc: 'Modern-era equipment identified', tiers: [20, 50, 100], metric: p => (p.idEraCounts || {})['Modern'] || 0 },

    // 6. Special Ops
    { id: 'ops_laststand', name: 'Hold the Line', iconBase: 'Holdline', bucket: 'Special Ops', desc: 'Most targets in one Last Stand run', tiers: [10, 20, 35], metric: p => p.bestLastStandRounds || 0 },
    { id: 'ops_battle', name: 'Ground Truth', iconBase: 'Groundtruth', bucket: 'Special Ops', desc: 'Direct hits in Battle Guesser', tiers: [1, 7, 20], metric: p => p.battleDirectHits || 0 },
    { id: 'ops_duel', name: 'Duellist', iconBase: 'Duel', bucket: 'Special Ops', desc: 'Duels won against squadmates', tiers: [1, 10, 25], metric: p => p.duelWins || 0 }
];

// Compute progress state for a medal given a profile
function getMedalProgress(medal, profile) {
    const value = medal.metric(profile) || 0;
    const tiers = medal.tiers;
    let tierIndex = -1;
    for (let i = 0; i < tiers.length; i++) {
        if (value >= tiers[i]) tierIndex = i;
    }
    const unlocked = tierIndex >= 0;
    const maxed = tierIndex === tiers.length - 1;
    const nextThreshold = maxed ? tiers[tiers.length - 1] : tiers[tierIndex + 1];
    const prevThreshold = tierIndex >= 0 ? tiers[tierIndex] : 0;
    // progress fraction toward the NEXT tier (full bar if maxed)
    const span = nextThreshold - prevThreshold;
    const fraction = maxed ? 1 : Math.max(0, Math.min(1, span > 0 ? (value - prevThreshold) / span : 1));
    const tierLabel = unlocked ? MEDAL_TIER_LABELS[Math.min(tierIndex, MEDAL_TIER_LABELS.length - 1)] : 'Locked';
    return { value, tierIndex, unlocked, maxed, nextThreshold, fraction, tierLabel };
}

// Set of "medalId:tierIndex" keys currently unlocked (for unlock detection)
function getUnlockedTierKeys(profile) {
    const keys = new Set();
    MEDALS.forEach(m => {
        const value = m.metric(profile) || 0;
        m.tiers.forEach((t, i) => { if (value >= t) keys.add(`${m.id}:${i}`); });
    });
    return keys;
}

// Render the awards grid from the medal config + current profile
// Build the medal artwork + progress ring for a medal (reused by tiles + detail sheet)
function awardMedalHTML(m, st) {
    const ringCirc = 2 * Math.PI * 30; // r = 30
    const dash = (st.fraction * ringCirc).toFixed(1);
    // Show the current tier's medal when unlocked; preview Bronze (greyed) when locked
    const tierForIcon = st.unlocked ? st.tierLabel : 'Bronze';
    const iconFile = `${m.iconBase}_${tierForIcon}.png`;
    return `
        <div class="award-medal">
            <svg class="award-ring" viewBox="0 0 68 68" aria-hidden="true">
                <circle class="award-ring-bg" cx="34" cy="34" r="30"></circle>
                <circle class="award-ring-fg" cx="34" cy="34" r="30"
                        stroke-dasharray="${dash} ${ringCirc.toFixed(1)}"></circle>
            </svg>
            <img src="Awards/${iconFile}" alt="${escapeHtml(m.name)}" class="award-icon"
                 onerror="this.style.display='none';this.nextElementSibling.style.display='flex';">
            <span class="award-icon-fallback" style="display:none">${st.unlocked ? '🎖️' : '🔒'}</span>
        </div>`;
}

function renderAwards() {
    const grid = document.getElementById('awards-grid');
    if (!grid) return;
    const p = getProfile();

    grid.innerHTML = MEDALS.map(m => {
        const st = getMedalProgress(m, p);
        const tierClass = st.unlocked ? `unlocked tier-${st.tierLabel.toLowerCase()}` : 'locked';
        return `
            <div class="award-card ${tierClass}" data-medal-id="${m.id}" role="button" tabindex="0">
                ${awardMedalHTML(m, st)}
                <span class="award-name">${escapeHtml(m.name)}</span>
                <span class="award-tier">${st.tierLabel}</span>
            </div>`;
    }).join('');
}

// ── Service Record: MEDALS | STATS pages ───────────────────────────────────
const serviceRecordState = { page: 'medals', returnTo: 'start' };

// Open the Service Record on a page; BACK goes to `returnTo` (a screens key)
function openServiceRecord(page = 'medals', returnTo = 'start') {
    const sheet = document.getElementById('award-detail-sheet');
    if (sheet) { sheet.classList.add('hidden'); sheet.classList.remove('open'); } // start closed
    serviceRecordState.returnTo = returnTo;
    renderAwards();
    renderServiceStats();
    renderSquadPage();
    if (page === 'squad') loadSquad(true);
    if (squadUid()) loadDuels(true);
    showServiceRecordPage(page, false);
    switchScreen('awards');
    showRankTrackCurrent();
    const scroller = document.querySelector('.awards-container');
    if (scroller) scroller.scrollTop = 0;
}

const SR_PAGES = ['medals', 'stats', 'squad'];

// The page before / after the current one (null at either end)
function srNeighbourPage(step) {
    return SR_PAGES[SR_PAGES.indexOf(serviceRecordState.page) + step] || null;
}

function showServiceRecordPage(page, animate = true) {
    const prev = serviceRecordState.page;
    serviceRecordState.page = page;
    document.querySelectorAll('.sr-tab').forEach(t => {
        const on = t.dataset.page === page;
        t.classList.toggle('active', on);
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
    });
    const tabs = document.querySelector('.sr-tabs');
    if (tabs) tabs.dataset.page = page;
    if (page === 'squad' && prev !== 'squad') loadSquad(true);
    const forward = SR_PAGES.indexOf(page) > SR_PAGES.indexOf(prev);
    SR_PAGES.forEach(p => {
        const el = document.getElementById('sr-page-' + p);
        if (!el) return;
        el.hidden = p !== page;
        el.classList.remove('sr-enter-left', 'sr-enter-right');
        if (p === page && animate && prev !== page) {
            void el.offsetWidth; // restart the slide-in
            el.classList.add(forward ? 'sr-enter-right' : 'sr-enter-left');
        }
    });
}

function setupServiceRecordTabs() {
    document.querySelectorAll('.sr-tab').forEach(t => {
        t.addEventListener('click', () => showServiceRecordPage(t.dataset.page));
        t.addEventListener('keydown', e => {
            if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
            e.preventDefault();
            const next = srNeighbourPage(e.key === 'ArrowRight' ? 1 : -1);
            if (!next) return;
            showServiceRecordPage(next);
            document.getElementById('sr-tab-' + next)?.focus();
        });
    });

    // Swipe between pages (a clear sideways flick, so vertical scrolling is untouched)
    const pages = document.getElementById('sr-pages');
    if (pages) {
        let x0 = null, y0 = 0;
        pages.addEventListener('touchstart', e => {
            if (e.touches.length !== 1) { x0 = null; return; }
            x0 = e.touches[0].clientX; y0 = e.touches[0].clientY;
        }, { passive: true });
        pages.addEventListener('touchend', e => {
            if (x0 === null) return;
            const dx = e.changedTouches[0].clientX - x0;
            const dy = e.changedTouches[0].clientY - y0;
            x0 = null;
            if (Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
            const next = srNeighbourPage(dx < 0 ? 1 : -1);
            if (next) showServiceRecordPage(next);
        }, { passive: true });
    }

    // Stats page buttons (rendered later, so delegated)
    const stats = document.getElementById('sr-stats');
    if (stats) stats.addEventListener('click', e => {
        const btn = e.target.closest('[data-sr-action]');
        if (!btn) return;
        if (btn.dataset.srAction === 'review') startMistakeReview();
        if (btn.dataset.srAction === 'practise') {
            // Practice Hub, filtered to the weakest category
            openPracticeHub();
            const catBtn = document.querySelector(`.category-btn[data-category="${btn.dataset.category}"]`);
            if (catBtn) setActiveCategory(catBtn, btn.dataset.category);
        }
        if (btn.dataset.srAction === 'duel') openDuelModal('home');
        if (btn.dataset.srAction === 'laststand') startLastStand();
        if (btn.dataset.srAction === 'daily') {
            switchScreen('start');
            document.getElementById('daily-btn')?.click();
        }
    });
}

// Distinct origin countries in the game ("A / B" counts both), for "x of N"
function totalOriginCountries() {
    const set = new Set();
    equipmentData.forEach(eq => String(eq.origin || '').split(/\s*\/\s*/).forEach(c => c && set.add(c.trim())));
    return set.size;
}

// Skill ratings need this many answers in a category before it is rated
const SKILL_MIN_ANSWERS = 5;

// Strongest / weakest categories by share of correct answers
function categorySkillRatings(p) {
    const rec = p.idCategoryRecord || {};
    const rated = GAME_CATEGORIES
        .map(c => ({ key: c.key, label: c.label, seen: (rec[c.key] || {}).seen || 0, correct: (rec[c.key] || {}).correct || 0 }))
        .filter(c => c.seen >= SKILL_MIN_ANSWERS)
        .map(c => ({ ...c, ratio: c.correct / c.seen }));
    const answered = Object.values(rec).reduce((n, r) => n + (r.seen || 0), 0);
    if (rated.length < 2) return { ready: false, rated: rated.length, answered };
    // Ties go to the category with more answers (the steadier figure)
    const byRatio = [...rated].sort((a, b) => b.ratio - a.ratio || b.seen - a.seen);
    const strongest = byRatio[0];
    const weakest = [...rated].sort((a, b) => a.ratio - b.ratio || b.seen - a.seen).find(c => c.key !== strongest.key);
    return { ready: true, strongest, weakest, even: strongest.ratio === weakest.ratio };
}

// The medal closest to its next tier (numeric tiers only)
function nextMedalTarget(p) {
    let best = null;
    MEDALS.forEach(m => {
        if (Array.isArray(m.tierReqs)) return;
        const st = getMedalProgress(m, p);
        if (st.maxed || !st.nextThreshold) return;
        const prevT = st.tierIndex >= 0 ? m.tiers[st.tierIndex] : 0;
        const frac = (st.value - prevT) / (st.nextThreshold - prevT);
        if (!best || frac > best.frac) best = { m, st, frac };
    });
    return best;
}

// File number from the device id, so it stays the same between visits
function personnelFileNumber() {
    const id = localStorage.getItem('dg_device_id') || 'guest';
    let h = 0;
    for (const ch of id) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
    return 'DG-' + String(1000 + (h % 9000));
}

const fmtNum = n => (Number(n) || 0).toLocaleString();
const pct = r => Math.round(r * 100) + '%';

// "27 Dec" from a YYYYMMDD game-day key
function srDate(dateKey) {
    const k = String(dateKey);
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return `${parseInt(k.slice(6, 8), 10)} ${months[parseInt(k.slice(4, 6), 10) - 1]}`;
}

// One dotted-leader row: label ····· value
function srRow(label, value, note = '') {
    return `<div class="sr-row"><span class="sr-row-label">${escapeHtml(label)}${note ? `<span class="sr-row-note">${escapeHtml(note)}</span>` : ''}</span><span class="sr-row-dots" aria-hidden="true"></span><span class="sr-row-value">${value}</span></div>`;
}

function srSection(code, title, body) {
    return `<section class="sr-file-section">
            <h3 class="sr-file-heading"><span class="sr-file-code">${code}</span>${title}</h3>
            ${body}
        </section>`;
}

// Duel record, worked out from the duels saved online (a duel you send is
// decided on the other player's device, so a local counter would miss it)
function duelServiceRecord() {
    const done = duelState.duels
        .filter(d => d.status === 'complete')
        .sort((a, b) => duelMillis(a.completedAt) - duelMillis(b.completedAt));
    const rec = { won: 0, lost: 0, draw: 0, fought: done.length, bestScore: 0, biggestWin: 0, streak: 0, bestStreak: 0, rivals: {} };
    done.forEach(d => {
        const o = duelOutcome(d);
        rec[o.result]++;
        rec.bestScore = Math.max(rec.bestScore, o.mine || 0);
        if (o.result === 'won') {
            rec.biggestWin = Math.max(rec.biggestWin, (o.mine || 0) - (o.theirs || 0));
            rec.streak++;
            rec.bestStreak = Math.max(rec.bestStreak, rec.streak);
        } else {
            rec.streak = 0;
        }
        const other = duelOther(d);
        const r = rec.rivals[other] || (rec.rivals[other] = { n: 0, won: 0, lost: 0, draw: 0, name: duelOtherName(d) });
        r.n++; r[o.result]++;
    });
    rec.rival = Object.values(rec.rivals).sort((a, b) => b.n - a.n)[0] || null;
    return rec;
}

function specialOpsHTML(p) {
    // Duel
    let duel;
    const link = (action, text) => `<button type="button" class="sr-link" data-sr-action="${action}">${text} ›</button>`;
    if (!squadUid()) {
        duel = `<p class="sr-empty">Sign in and add a squadmate to duel. Your win–loss record shows here. ${link('duel', 'Set up a duel')}</p>`;
    } else if (!duelState.loaded) {
        duel = `<p class="sr-empty">${duelState.error ? "Couldn't load your duel record. Check your connection." : 'Loading your duel record…'}</p>`;
    } else {
        const r = duelServiceRecord();
        const yourMove = duelsYourMove().length;
        const moveRow = yourMove ? `
            <div class="sr-callout">
                <span><strong>${yourMove}</strong> duel${yourMove === 1 ? '' : 's'} waiting for your move</span>
                ${link('duel', 'Play now')}
            </div>` : '';
        const ratings = rankedAvailable() ? ratingCardsHTML() : '';
        if (!r.fought) {
            duel = `${ratings}<p class="sr-empty">No duels fought yet. Wins, losses and your top rival show here once a duel is settled. ${link('duel', 'Challenge a squadmate')}</p>${moveRow}`;
        } else {
            const decided = r.won + r.lost;
            duel = `
            ${ratings}
            <div class="sr-headline${ratings ? ' sr-headline-second' : ''}">
                <div>
                    <span class="sr-headline-label">Duels won</span>
                    <span class="sr-headline-value">${fmtNum(r.won)}</span>
                </div>
                <div class="sr-headline-side">
                    <span>Record <strong>${r.won}–${r.lost}${r.draw ? `–${r.draw}` : ''}</strong></span>
                    <span><strong>${decided ? Math.round(r.won / decided * 100) : 0}%</strong> win rate</span>
                </div>
            </div>
            ${srRow('Duels fought', fmtNum(r.fought))}
            ${srRow('Win streak', `${fmtNum(r.streak)}`, `best ${fmtNum(r.bestStreak)}`)}
            ${srRow('Best duel score', fmtNum(r.bestScore))}
            ${srRow('Biggest win', r.biggestWin ? `+${fmtNum(r.biggestWin)}` : '–', 'points ahead')}
            ${r.rival ? srRow('Top rival', escapeHtml(r.rival.name), `${r.rival.won}–${r.rival.lost}${r.rival.draw ? `–${r.rival.draw}` : ''} in ${r.rival.n} duel${r.rival.n === 1 ? '' : 's'}`) : ''}
            ${moveRow}`;
        }
    }

    // Last Stand
    let stand;
    const runs = p.lastStandRuns || 0;
    if (!runs) {
        stand = `<p class="sr-empty">No Last Stand runs yet. Your longest run and best score show here. ${link('laststand', 'Start a Last Stand')}</p>`;
    } else {
        // Runs from before the total was kept: the longest run is the floor
        const total = Math.max(p.lastStandTargets || 0, p.bestLastStandRounds || 0);
        const avg = total / runs;
        stand = `
            <div class="sr-headline">
                <div>
                    <span class="sr-headline-label">Longest run</span>
                    <span class="sr-headline-value">${fmtNum(p.bestLastStandRounds)}<small> target${p.bestLastStandRounds === 1 ? '' : 's'}</small></span>
                </div>
                <div class="sr-headline-side">
                    <span><strong>${fmtNum(runs)}</strong> run${runs === 1 ? '' : 's'}</span>
                    ${avg ? `<span>Average <strong>${avg.toFixed(1)}</strong> targets</span>` : ''}
                </div>
            </div>
            ${srRow('Best score', fmtNum(p.bestLastStandScore))}
            ${srRow('Targets survived', fmtNum(total), 'all runs')}`;
    }

    return `
        <div class="sr-ops-block">
            <span class="sr-intel-title">⚔️ DUEL</span>
            ${duel}
        </div>
        <div class="sr-ops-block">
            <span class="sr-intel-title">🛡️ LAST STAND</span>
            ${stand}
        </div>`;
}

function renderServiceStats() {
    const root = document.getElementById('sr-stats');
    if (!root) return;
    const p = getProfile();
    const daily = getDailyData();
    const history = daily.history || {};
    const ds = calculateDailyStats(history);

    // Medal count on the MEDALS tab
    const earned = MEDALS.filter(m => getMedalProgress(m, p).unlocked).length;
    const countEl = document.getElementById('sr-medal-count');
    if (countEl) countEl.textContent = `${earned}/${MEDALS.length}`;

    const games = p.standardGames || 0;
    const callsign = sanitiseCallsign(localStorage.getItem('dg_callsign')) || 'Unassigned';
    const enlisted = p.firstPlayed ? new Date(p.firstPlayed).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : '–';

    // ── File header
    const header = `
        <div class="sr-file-top">
            <span>PERSONNEL FILE</span><span>${personnelFileNumber()}</span>
        </div>
        <div class="sr-file-rule" aria-hidden="true"></div>
        <div class="sr-file-meta">
            <span><em>Callsign</em> ${escapeHtml(callsign)}</span>
            <span><em>Enlisted</em> ${escapeHtml(enlisted)}</span>
        </div>`;

    // ── 01 Operational record: one headline figure, the rest beside it
    const headline = `
        <div class="sr-headline">
            <div>
                <span class="sr-headline-label">Best mission</span>
                <span class="sr-headline-value${games ? '' : ' muted'}">${games ? fmtNum(p.bestStandardScore) : '–'}</span>
            </div>
            <div class="sr-headline-side">
                <span><strong>${fmtNum(games)}</strong> mission${games === 1 ? '' : 's'}</span>
                <span><strong>${fmtNum(p.perfectGames)}</strong> perfect · <strong>${fmtNum(p.hardModeGames)}</strong> Hard Mode</span>
            </div>
        </div>`;

    // ── Intel assessment: strongest / weakest skill + next medal
    const skills = categorySkillRatings(p);
    let skillLines;
    if (skills.ready && !skills.even) {
        skillLines = `
            <div class="sr-intel-line"><span class="sr-intel-key">Strongest</span><span><strong>${escapeHtml(skills.strongest.label)}</strong> · ${skills.strongest.correct} of ${skills.strongest.seen} right (${pct(skills.strongest.ratio)})</span></div>
            <div class="sr-intel-line"><span class="sr-intel-key">Weakest</span><span><strong>${escapeHtml(skills.weakest.label)}</strong> · ${skills.weakest.correct} of ${skills.weakest.seen} right (${pct(skills.weakest.ratio)})</span>
                <button type="button" class="sr-link" data-sr-action="practise" data-category="${escapeHtml(skills.weakest.key)}">Practise ›</button></div>`;
    } else if (skills.ready) {
        skillLines = `<div class="sr-intel-line"><span class="sr-intel-key">Skills</span><span>Even across your rated categories (${pct(skills.strongest.ratio)} right)</span></div>`;
    } else {
        skillLines = `<div class="sr-intel-line"><span class="sr-intel-key">Skills</span><span class="sr-intel-pending">Assessment pending: answer at least ${SKILL_MIN_ANSWERS} identifications in two categories to rate your strongest and weakest.</span></div>`;
    }
    const next = nextMedalTarget(p);
    const nextLine = next
        ? `<div class="sr-intel-line"><span class="sr-intel-key">Next medal</span><span><strong>${escapeHtml(next.m.name)} ${MEDAL_TIER_LABELS[next.st.tierIndex + 1]}</strong> · ${fmtNum(next.st.value)} / ${fmtNum(next.st.nextThreshold)}</span></div>`
        : '';
    const intel = `
        <div class="sr-intel">
            <span class="sr-intel-title">INTEL ASSESSMENT</span>
            ${skillLines}
            ${nextLine}
        </div>`;

    // ── Countries identified: every origin flag, lit once identified
    const origins = [];
    equipmentData.forEach(eq => String(eq.origin || '').split(/\s*\/\s*/).forEach(c => { c = c.trim(); if (c && !origins.includes(c)) origins.push(c); }));
    origins.sort((a, b) => a.localeCompare(b));
    const idSet = p.idCountries || {};
    const lit = origins.filter(c => idSet[c]).length;
    const flags = origins.map(c => {
        const iso = COUNTRY_TO_ISO[c];
        const on = !!idSet[c];
        const src = iso ? (LOCAL_FLAGS[iso] || `https://flagcdn.com/40x30/${iso.toLowerCase()}.png`) : '';
        const label = `${c}: ${on ? 'identified' : 'not yet identified'}`;
        return `<span class="sr-flag${on ? ' on' : ''}" role="img" aria-label="${escapeHtml(label)}" title="${escapeHtml(c)}">${src ? `<img src="${src}" alt="" loading="lazy" onerror="this.remove()">` : ''}</span>`;
    }).join('');

    const history_ = `
        ${srRow('Correct countries', fmtNum(p.correctLocations))}
        ${srRow('Correct IDs', fmtNum(p.correctIds))}
        ${srRow('Cold War / Modern IDs', `${fmtNum((p.idEraCounts || {})['Cold War'])} / ${fmtNum((p.idEraCounts || {}).Modern)}`)}
        ${srRow('Best Hard Mode score', p.hardModeGames ? fmtNum(p.bestHardScore) : '–')}
        ${srRow('Sharp Eye IDs', fmtNum(p.sharpEyeIds), `under ${SHARP_EYE_THRESHOLD}% revealed`)}`;

    // Identified by category (kept from before): one-hue bars scaled to the top category
    const cats = GAME_CATEGORIES.map(c => ({ label: c.label, n: (p.idCategoryCounts || {})[c.key] || 0 }));
    const maxCat = Math.max(1, ...cats.map(c => c.n));
    const catRows = cats.map(c => `
            <div class="sr-bar-row">
                <span class="sr-bar-label">${escapeHtml(c.label)}</span>
                <span class="sr-bar-track"><span class="sr-bar-fill" style="width:${c.n ? Math.max(3, c.n / maxCat * 100) : 0}%"></span></span>
                <span class="sr-bar-value${c.n ? '' : ' muted'}">${fmtNum(c.n)}</span>
            </div>`).join('');

    const dueMistakes = getDueMistakes().length;
    const review = dueMistakes
        ? `<div class="sr-callout">
                <span><strong>${dueMistakes}</strong> missed item${dueMistakes === 1 ? '' : 's'} waiting for review</span>
                <button type="button" class="sr-link" data-sr-action="review">Review now ›</button>
            </div>`
        : '';

    // ── 02 Daily challenge
    let dailyBody;
    if (!ds.totalDays) {
        dailyBody = `<p class="sr-empty">No Daily Challenge on file yet. Scores, streaks and the last 14 days show here once you play.
                <button type="button" class="sr-link" data-sr-action="daily">Play today's challenge ›</button></p>`;
    } else {
        const longest = Math.max(ds.longestStreak, p.longestStreak || 0);
        dailyBody = `
            <div class="sr-headline">
                <div>
                    <span class="sr-headline-label">Current streak</span>
                    <span class="sr-headline-value">${fmtNum(ds.currentStreak)}<small> day${ds.currentStreak === 1 ? '' : 's'}</small></span>
                </div>
                <div class="sr-headline-side">
                    <span>Best streak <strong>${fmtNum(longest)}</strong></span>
                    <span><strong>${fmtNum(ds.totalDays)}</strong> day${ds.totalDays === 1 ? '' : 's'} played</span>
                </div>
            </div>
            ${dailyStripHTML(history)}
            ${srRow('Best score', fmtNum(ds.bestScore), ds.bestDate ? srDate(ds.bestDate) : '')}
            ${srRow('Average score', fmtNum(ds.averageScore))}
            ${srRow('Best run', `${fmtNum(p.bestDailyTargets)} targets`)}
            ${srRow('Flawless runs', fmtNum(p.flawlessDailies))}`;
    }

    root.innerHTML = `
        <div class="sr-file">
            ${header}
            ${srSection('01', 'Operational record', headline + intel)}
            ${srSection('02', 'Countries identified', `
                <div class="sr-sub"><span>${lit} of ${origins.length} countries of origin</span></div>
                <div class="sr-flags">${flags}</div>`)}
            ${srSection('03', 'Service history', history_ + review)}
            ${srSection('04', 'Identified by category', `<div class="sr-bars">${catRows}</div>`)}
            ${srSection('05', 'Daily Challenge', dailyBody)}
            ${srSection('06', 'Special Ops', specialOpsHTML(p))}
            <p class="sr-footnote">Kept on this device${typeof auth !== 'undefined' && auth.currentUser && !auth.currentUser.isAnonymous ? ' and synced to your account' : ''}.</p>
        </div>`;
}

// Last 14 game days as a strip: lit = played (brighter = higher score), outline
// = not played (never shown as a zero). Each day has a tooltip with its score.
function dailyStripHTML(history) {
    const days = [];
    let key = getTodaysSeed();
    for (let i = 0; i < 14; i++) {
        const e = history[key.toString()];
        days.unshift({ key: key.toString(), score: e ? e.score : null, targets: e ? e.targetsCleared : null });
        key = prevDayKey(key);
    }
    const played = days.filter(d => d.score !== null);
    const max = Math.max(1, ...played.map(d => d.score));
    const todayKey = getTodaysSeed().toString();
    const cells = days.map(d => {
        const label = d.score === null
            ? `${srDate(d.key)}: not played`
            : `${srDate(d.key)}: ${fmtNum(d.score)} pts${typeof d.targets === 'number' ? `, ${d.targets} targets` : ''}`;
        const style = d.score === null ? '' : ` style="--lvl:${(0.35 + 0.65 * d.score / max).toFixed(2)}"`;
        return `<span class="sr-day${d.score === null ? '' : ' played'}${d.key === todayKey ? ' today' : ''}"${style} tabindex="0" role="img" aria-label="${escapeHtml(label)}" data-tip="${escapeHtml(label)}"></span>`;
    }).join('');
    return `
        <div class="sr-strip-head"><span>Last 14 days</span><span>${played.length} played</span></div>
        <div class="sr-strip">${cells}</div>
        <div class="sr-strip-axis"><span>${srDate(days[0].key)}</span><span>Today</span></div>`;
}

// Open the detail bottom-sheet for a medal
function openAwardDetail(medalId) {
    const m = MEDALS.find(x => x.id === medalId);
    const sheet = document.getElementById('award-detail-sheet');
    const content = document.getElementById('award-sheet-content');
    if (!m || !sheet || !content) return;

    const st = getMedalProgress(m, getProfile());
    const tierClass = st.unlocked ? `tier-${st.tierLabel.toLowerCase()}` : 'locked';
    const descText = typeof m.desc === 'function' ? m.desc(st) : m.desc;

    // Medals can supply tierReqs (text goals like "Win a day") instead of numeric
    // thresholds — used where the metric is a rank rather than a count.
    const reqLabels = Array.isArray(m.tierReqs);
    const nextLabel = MEDAL_TIER_LABELS[st.tierIndex + 1] || 'next tier';
    const progressLine = st.maxed
        ? 'All tiers earned 🎉'
        : reqLabels
            ? `Next: ${m.tierReqs[st.tierIndex + 1]} → ${nextLabel}`
            : `Progress to ${nextLabel}: ${st.value.toLocaleString()} / ${st.nextThreshold.toLocaleString()}`;

    const tiersHTML = m.tiers.map((t, i) => {
        const earned = st.value >= t;
        const label = MEDAL_TIER_LABELS[i] || `Tier ${i + 1}`;
        const req = reqLabels ? m.tierReqs[i] : t.toLocaleString();
        return `
            <div class="award-sheet-tier-row ${earned ? 'earned' : ''}">
                <span class="award-sheet-tier-tick">${earned ? '✅' : '○'}</span>
                <span class="award-sheet-tier-label">${label}</span>
                <span class="award-sheet-tier-req">${escapeHtml(req)}</span>
            </div>`;
    }).join('');

    content.innerHTML = `
        <div class="award-sheet-medal ${tierClass}">${awardMedalHTML(m, st)}</div>
        <h3 class="award-sheet-name">${escapeHtml(m.name)}</h3>
        <p class="award-sheet-desc">${escapeHtml(descText)}</p>
        <div class="award-sheet-progress">${escapeHtml(progressLine)}</div>
        <div class="award-sheet-tiers">${tiersHTML}</div>`;

    sheet.classList.remove('hidden');
    requestAnimationFrame(() => sheet.classList.add('open'));
}

function closeAwardDetail() {
    const sheet = document.getElementById('award-detail-sheet');
    if (!sheet || sheet.classList.contains('hidden')) return;
    sheet.classList.remove('open');
    setTimeout(() => sheet.classList.add('hidden'), 300);
}

// Celebratory toast when one or more medal tiers are newly earned
function showMedalToast(tierKeys) {
    // Resolve to readable lines, de-duplicated to the highest new tier per medal
    const byMedal = {};
    tierKeys.forEach(k => {
        const [id, idxStr] = k.split(':');
        const idx = parseInt(idxStr, 10);
        if (byMedal[id] === undefined || idx > byMedal[id]) byMedal[id] = idx;
    });

    let container = document.getElementById('medal-toast-container');
    if (!container) {
        container = document.createElement('div');
        container.id = 'medal-toast-container';
        document.body.appendChild(container);
    }

    Object.entries(byMedal).forEach(([id, idx]) => {
        const medal = MEDALS.find(m => m.id === id);
        if (!medal) return;
        const tierLabel = MEDAL_TIER_LABELS[Math.min(idx, MEDAL_TIER_LABELS.length - 1)];
        const toast = document.createElement('div');
        toast.className = 'medal-toast';
        toast.innerHTML = `
            <span class="medal-toast-icon">🎖️</span>
            <div class="medal-toast-text">
                <span class="medal-toast-title">Medal Earned</span>
                <span class="medal-toast-name">${escapeHtml(medal.name)} · ${tierLabel}</span>
            </div>`;
        container.appendChild(toast);
        // Animate in, then out
        requestAnimationFrame(() => toast.classList.add('show'));
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 400);
        }, 4200);
    });
}

/* ===================================================================== */
/* CAREER XP, RANKS & MISSION GRADES                                      */
/* ===================================================================== */

// Every tunable number for the XP economy lives here.
const XP_CONFIG = {
    // Standard missions
    perRound: 20,                 // XP per round at 100% performance
    hardMultiplier: 2,            // hard-mode missions earn this multiple of the base
    triviaCorrect: 3,             // per correct hard-mode trivia answer
    // Daily challenge
    dailyCompletion: 50,          // flat XP for finishing the run
    dailyPerformance: 150,        // x (score / dailyTopScore), capped at 100%
    dailyTopScore: 100000,        // 100%: about 15 correct in a row, which only the best runs reach
    comboPerStep: 3,              // per step of the run's best combo...
    comboCap: 45,                 // ...up to this many XP
    streakPerDay: 0.10,           // bonus per consecutive day after the first...
    streakCap: 0.50,              // ...up to this fraction
    // Bonuses
    firstMissionBonus: 1.0,       // first mission of the game day: +100% of its XP...
    firstMissionCap: 100,         // ...up to this many XP
    perfectStandard: 50,          // every location AND ID correct in a standard mission
    perfectHard: 100,             // ...in a hard-mode mission
    perfectDaily: 75,             // every daily-challenge target hit
    medalTiers: [25, 50, 100],    // Bronze / Silver / Gold
    // Back-dating XP for players who predate the XP system
    backfillRounds: 5,
    backfillMinPerformance: 0.35,
    backfillMaxPerformance: 0.90
};

// Career ladder, lowest to highest. `xp` is the total career XP needed;
// `abbr` is the short form shown before callsigns on the leaderboard.
const CAREER_RANKS = [
    { name: 'Private',                   abbr: 'Pte',     img: 'Private.jpg',                 xp: 0 },
    { name: 'Lance Corporal',            abbr: 'LCpl',    img: 'Lance_Corporal.jpg',          xp: 150 },
    { name: 'Corporal',                  abbr: 'Cpl',     img: 'Corporal.jpg',                xp: 400 },
    { name: 'Sergeant',                  abbr: 'Sgt',     img: 'Sergeant.jpg',                xp: 800 },
    { name: 'Staff Sergeant',            abbr: 'SSgt',    img: 'Staff_Sergeant.jpg',          xp: 1400 },
    { name: 'Warrant Officer (Class 2)', abbr: 'WO2',     img: 'Warrant_Officer_Class_2.jpg', xp: 2200 },
    { name: 'Warrant Officer (Class 1)', abbr: 'WO1',     img: 'Warrant_Officer_Class_1.jpg', xp: 3300 },
    { name: 'Captain',                   abbr: 'Capt',    img: 'Captain.jpg',                 xp: 4700 },
    { name: 'Major',                     abbr: 'Maj',     img: 'Major.jpg',                   xp: 6500 },
    { name: 'Lieutenant Colonel',        abbr: 'Lt Col',  img: 'Lieutenant_Colonel.jpg',      xp: 8800 },
    { name: 'Colonel',                   abbr: 'Col',     img: 'Colonel.jpg',                 xp: 11500 },
    { name: 'Brigadier',                 abbr: 'Brig',    img: 'Brigadier.jpg',               xp: 14800 },
    { name: 'Major General',             abbr: 'Maj Gen', img: 'Maj_Gen.jpg',                 xp: 18800 },
    { name: 'Lieutenant General',        abbr: 'Lt Gen',  img: 'Lt_Gen.jpg',                  xp: 23500 },
    { name: 'General',                   abbr: 'Gen',     img: 'Gen.jpg',                     xp: 29000 },
    { name: 'God of War',                abbr: 'GoW',     img: 'GodofWar2.jpg',               xp: 65000, gold: true }
];

// Per-mission grade, best first. Standard missions grade on % of the maximum
// score; the daily speedrun grades on absolute score.
const MISSION_GRADES = [
    { id: 'OUTSTANDING',  colour: 'rating-gold',  minPct: 90, minDaily: 90000 },
    { id: 'COMMENDABLE',  colour: 'rating-green', minPct: 75, minDaily: 60000 },
    { id: 'SATISFACTORY', colour: 'rating-amber', minPct: 50, minDaily: 35000 },
    { id: 'MARGINAL',     colour: 'rating-red',   minPct: 25, minDaily: 15000 },
    { id: 'FAILED',       colour: 'rating-red',   minPct: 0,  minDaily: 0, img: 'Lizzard.jpg' }
];

function getMissionGrade() {
    const value = state.isDailyMode ? state.score : (state.score / (state.maxRounds * 10000)) * 100;
    const key = state.isDailyMode ? 'minDaily' : 'minPct';
    return MISSION_GRADES.find(g => value >= g[key]) || MISSION_GRADES[MISSION_GRADES.length - 1];
}

// XP carried by the medal tiers a profile currently holds. Derived, never
// stored, so it stays correct through cloud merges without double-counting.
function getMedalXp(profile) {
    let xp = 0;
    MEDALS.forEach(m => {
        const value = m.metric(profile) || 0;
        m.tiers.forEach((t, i) => { if (value >= t) xp += XP_CONFIG.medalTiers[i] || 0; });
    });
    return xp;
}

// Total career XP = stored mission XP + medal XP
function getCareerXp(profile) {
    return (profile.xp || 0) + getMedalXp(profile);
}

// Rank is always worked out from XP; it is never stored.
function getCareerStanding(xp) {
    let index = 0;
    CAREER_RANKS.forEach((r, i) => { if (xp >= r.xp) index = i; });
    const rank = CAREER_RANKS[index];
    const next = CAREER_RANKS[index + 1] || null;
    const fraction = next ? (xp - rank.xp) / (next.xp - rank.xp) : 1;
    return { index, rank, next, fraction };
}

function getStreakBonus(streak) {
    return Math.max(0, Math.min(XP_CONFIG.streakCap, XP_CONFIG.streakPerDay * (streak - 1)));
}

// Award XP for the mission that just ended (called from endGame, after the
// mission's stats are recorded). `profileBefore` is the profile as it stood
// before that recording. Returns the breakdown shown in the debrief.
function awardMissionXp(profileBefore) {
    const p = getProfile();
    const todayKey = getTodaysSeed().toString();
    const lines = [];
    let mission = 0;
    const add = (label, xp) => { if (xp > 0) { lines.push({ label, xp }); mission += xp; } };

    if (state.isDailyMode) {
        // Once per game day, like the other daily increments
        if (p.xpDailyKey !== todayKey) {
            const perf = Math.min(1, state.score / XP_CONFIG.dailyTopScore);
            const perfXp = Math.round(perf * XP_CONFIG.dailyPerformance);
            const streak = (getDailyData().stats || {}).currentStreak || 1;
            add('Mission complete', XP_CONFIG.dailyCompletion);
            add(`Performance (${Math.round(perf * 100)}%)`, perfXp);
            add(`Daily streak (${streak} days)`, Math.round((XP_CONFIG.dailyCompletion + perfXp) * getStreakBonus(streak)));
            add(`Best combo (${state.bestCombo}x)`, Math.min(XP_CONFIG.comboCap, state.bestCombo * XP_CONFIG.comboPerStep));
            const results = state.speedrunResults || [];
            if (results.length > 0 && results.every(r => r.correct)) add('Perfect run (100% correct)', XP_CONFIG.perfectDaily);
            p.xpDailyKey = todayKey;
        }
    } else if (state.isBattleMode) {
        // The daily battle: completion, accuracy band, playing without intel, and the streak
        const r = (state.roundResults || [])[0];
        const band = battleBand(r);
        const clues = r ? r.cluesUsed || 0 : 0;
        const streak = battleStreak();
        add('Battle completed', BATTLE_XP.completed);
        add(`Accuracy: ${band.name}`, band.xp);
        if (clues === 0) add('Unaided (no intel used)', BATTLE_XP.unaided);
        else if (clues === 1) add('Light intel (one clue)', BATTLE_XP.lightIntel);
        if (streak > 1) add(`Battle streak (${streak} days)`, Math.min(BATTLE_XP.streakCap, BATTLE_XP.streakPerDay * streak));
    } else {
        const perf = state.score / (state.maxRounds * 10000);
        const base = Math.round(XP_CONFIG.perRound * state.maxRounds * perf);
        add(`Performance (${Math.round(perf * 100)}%)`, base);
        if (state.isHardMode) {
            const trivia = state.roundResults.filter(r => r.triviaCorrect).length;
            add('Hard mode bonus', Math.round(base * (XP_CONFIG.hardMultiplier - 1)));
            add(`Trivia (${trivia} correct)`, trivia * XP_CONFIG.triviaCorrect);
        }
        const rounds = state.roundResults || [];
        if (rounds.length > 0 && rounds.every(r => r.locationCorrect && r.bonusCorrect)) {
            add('Perfect mission (100% correct)', state.isHardMode ? XP_CONFIG.perfectHard : XP_CONFIG.perfectStandard);
        }
    }

    if (mission > 0 && p.xpDayKey !== todayKey) {
        add('First mission of the day', Math.min(XP_CONFIG.firstMissionCap, Math.round(mission * XP_CONFIG.firstMissionBonus)));
        p.xpDayKey = todayKey;
    }

    p.xp = (p.xp || 0) + mission;
    saveProfile(p);

    const medalXp = getMedalXp(p) - getMedalXp(profileBefore);
    if (medalXp > 0) lines.push({ label: 'Medals earned', xp: medalXp });

    return { lines, before: getCareerXp(profileBefore), after: getCareerXp(p) };
}

// ── Back-dated XP for existing players ───────────────────────────────
// Daily history holds every day's score, so daily XP is recomputed exactly
// (minus the combo bonus, which isn't stored). Standard missions only have
// lifetime totals, so their XP is estimated from lifetime ID accuracy.
function computeBackfillXp(profile, daily) {
    let xp = 0;

    const history = (daily && daily.history) || {};
    let streak = 0, prevKey = null;
    Object.keys(history).map(k => parseInt(k)).sort((a, b) => a - b).forEach(key => {
        streak = (prevKey !== null && prevDayKey(key) === prevKey) ? streak + 1 : 1;
        prevKey = key;
        const perf = Math.min(1, (history[key].score || 0) / XP_CONFIG.dailyTopScore);
        const base = XP_CONFIG.dailyCompletion + Math.round(perf * XP_CONFIG.dailyPerformance);
        xp += Math.round(base * (1 + getStreakBonus(streak)));
    });

    const games = profile.standardGames || 0;
    if (games > 0) {
        const hardGames = Math.min(profile.hardModeGames || 0, games);
        const idAccuracy = (profile.correctIds || 0) / (games * XP_CONFIG.backfillRounds);
        const perf = Math.max(XP_CONFIG.backfillMinPerformance, Math.min(XP_CONFIG.backfillMaxPerformance, idAccuracy));
        const perGame = XP_CONFIG.perRound * XP_CONFIG.backfillRounds * perf;
        xp += Math.round(((games - hardGames) + hardGames * XP_CONFIG.hardMultiplier) * perGame);
    }
    return xp;
}

// Runs once per profile (the flag syncs to the cloud). Back-dated XP is capped
// just below the top rank, so God of War always has to be earned in play.
function ensureXpBackfill() {
    const p = getProfile();
    if (p.xpBackfilled) return;
    const cap = CAREER_RANKS[CAREER_RANKS.length - 1].xp - 1 - getMedalXp(p);
    const backfill = Math.max(0, Math.min(computeBackfillXp(p, getDailyData()), cap));
    p.xp = (p.xp || 0) + backfill;
    p.xpBackfilled = true;
    saveProfile(p);
    if (backfill > 0) {
        queueRankOverlay('SERVICE RECORD REVIEWED', 'You have been ranked', getCareerStanding(getCareerXp(p)).rank);
    }
}

// ── Rank overlay (promotion / service-record notice) ─────────────────
var pendingRankOverlay = null; // var: switchScreen() may read it before this line has run

function showRankOverlay(title, sub, rank) {
    const overlay = document.getElementById('rank-overlay');
    if (!overlay) return;
    document.getElementById('rank-overlay-title').textContent = title;
    document.getElementById('rank-overlay-sub').textContent = sub;
    document.getElementById('rank-overlay-name').textContent = rank.name.toUpperCase();
    document.getElementById('rank-overlay-img').src = `PerformanceSymbols/${rank.img}`;
    overlay.classList.toggle('rank-gold', !!rank.gold);
    overlay.classList.remove('hidden');
    playPromotionSound();
}

// Show the overlay now if the player is on the start screen; otherwise hold it
// until they return there, so it never interrupts a mission in progress.
function queueRankOverlay(title, sub, rank) {
    pendingRankOverlay = { title, sub, rank };
    if (screens.start.classList.contains('active')) flushRankOverlay();
}

function flushRankOverlay() {
    if (!pendingRankOverlay) return;
    const { title, sub, rank } = pendingRankOverlay;
    pendingRankOverlay = null;
    showRankOverlay(title, sub, rank);
}

// ── Rank displays ────────────────────────────────────────────────────
function rankProgressCaption(xp, standing) {
    return standing.next
        ? `${xp.toLocaleString()} / ${standing.next.xp.toLocaleString()} XP · Next: ${standing.next.name}`
        : `${xp.toLocaleString()} XP · Highest rank attained`;
}

// Insignia + rank name + progress bar, shared by the start screen, the Service
// Record screen and the player card
function rankSummaryHTML(xp) {
    const standing = getCareerStanding(xp);
    return `
        <img class="rank-insignia" src="PerformanceSymbols/${standing.rank.img}" alt="">
        <span class="rank-summary-info">
            <span class="rank-summary-name${standing.rank.gold ? ' rank-gold-text' : ''}">${escapeHtml(standing.rank.name)}</span>
            <span class="xp-bar"><span class="xp-bar-fill" style="width:${(standing.fraction * 100).toFixed(1)}%"></span></span>
            <span class="rank-summary-caption">${escapeHtml(rankProgressCaption(xp, standing))}</span>
        </span>`;
}

// Short rank shown before a callsign on the leaderboard ("Cpl ED"). Empty when
// the XP is unknown (scores posted before the XP system). Display only — the
// abbreviation is never part of the stored callsign.
function rankAbbrHTML(xp) {
    if (typeof xp !== 'number') return '';
    const rank = getCareerStanding(xp).rank;
    return `<span class="lb-rank-abbr${rank.gold ? ' rank-gold-text' : ''}" title="${escapeHtml(rank.name)}">${escapeHtml(rank.abbr)}</span>`;
}

// Note the date each rank is first reached. Ranks held when dates began to be
// kept get 0 ("Earned", no date). Written straight to storage rather than through
// saveProfile, which calls back into updateRankDisplays.
function syncRankDates() {
    const p = getProfile();
    const dates = p.rankDates || {};
    const first = Object.keys(dates).length === 0;
    const index = getCareerStanding(getCareerXp(p)).index;
    let changed = false;
    for (let i = 0; i <= index; i++) {
        const name = CAREER_RANKS[i].name;
        if (!(name in dates)) { dates[name] = first || i === 0 ? 0 : Date.now(); changed = true; }
    }
    if (changed) {
        p.rankDates = dates;
        try { localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(p)); } catch (e) { /* storage full */ }
        scheduleProfileSync();
    }
    return p;
}

function updateRankDisplays() {
    const profile = syncRankDates();
    const xp = getCareerXp(profile);
    const chip = document.getElementById('rank-chip');
    if (chip) chip.innerHTML = rankSummaryHTML(xp);
    renderRankTrack(xp, profile);
}

// ── Service Record rank track ────────────────────────────────────────
// Every rank in a row: earned ones in colour (swipe left), the current one large,
// the ones still to come blacked out (swipe right). God of War stays a mystery
// until the player is a General. The centred rank's details show underneath.
const RANK_SEEN_KEY = 'dgRankTrackSeen'; // highest rank index already shown on the track
const rankTrackState = { selected: null };

function rankIsMystery(i, standing) {
    return !!CAREER_RANKS[i].gold && standing.index < CAREER_RANKS.length - 2;
}

function renderRankTrack(xp, profile) {
    const el = document.getElementById('awards-rank');
    if (!el) return;
    const standing = getCareerStanding(xp);
    const oldTrack = document.getElementById('rank-track');
    const keepScroll = oldTrack ? oldTrack.scrollLeft : null;
    const steps = CAREER_RANKS.map((r, i) => {
        const status = i < standing.index ? 'earned' : i === standing.index ? 'current' : i === standing.index + 1 ? 'next' : 'locked';
        const mystery = rankIsMystery(i, standing);
        const label = mystery ? 'Unknown rank' : `${r.name}, ${status === 'earned' ? 'earned' : status === 'current' ? 'current rank' : 'not yet earned'}`;
        return `<button type="button" class="rank-step rank-${status}${r.gold ? ' rank-step-gold' : ''}${mystery ? ' rank-mystery' : ''}" data-rank="${i}" aria-label="${escapeHtml(label)}">
            <span class="rank-step-badge">${mystery
                ? '<span class="rank-step-q">?</span>'
                : `<img src="PerformanceSymbols/${r.img}" alt="" loading="lazy" decoding="async">`}
                ${status === 'earned' ? '<span class="rank-step-mark rank-step-tick">✓</span>' : ''}
                ${status === 'next' || status === 'locked' ? '<span class="rank-step-mark rank-step-lock">🔒</span>' : ''}
            </span>
        </button>`;
    }).join('');
    el.innerHTML = `
        <div class="rank-track-wrap">
            <button type="button" class="rank-track-arrow" data-dir="-1" aria-label="Earlier rank">‹</button>
            <div class="rank-track" id="rank-track">${steps}</div>
            <button type="button" class="rank-track-arrow" data-dir="1" aria-label="Later rank">›</button>
        </div>
        <div class="rank-detail" id="rank-detail" aria-live="polite"></div>`;
    const track = document.getElementById('rank-track');
    // The rank in the middle grows as the track scrolls
    track.addEventListener('scroll', () => {
        const i = centredRankStep();
        if (i !== rankTrackState.selected) selectRankStep(i, false);
    }, { passive: true });
    track.addEventListener('click', e => {
        const step = e.target.closest('.rank-step');
        if (step) centreRankStep(Number(step.dataset.rank), true);
    });
    el.querySelectorAll('.rank-track-arrow').forEach(b => b.addEventListener('click', () => {
        const i = (rankTrackState.selected ?? standing.index) + Number(b.dataset.dir);
        if (i >= 0 && i < CAREER_RANKS.length) centreRankStep(i, true);
    }));
    if (keepScroll !== null) track.scrollLeft = keepScroll;
    selectRankStep(rankTrackState.selected ?? standing.index, false);
}

// Every step is the same width, so the step in the middle follows from the scroll position
function rankStepWidth() {
    return document.querySelector('#rank-track .rank-step')?.offsetWidth || 1;
}

function centredRankStep() {
    const track = document.getElementById('rank-track');
    if (!track) return 0;
    return Math.max(0, Math.min(CAREER_RANKS.length - 1, Math.round(track.scrollLeft / rankStepWidth())));
}

function centreRankStep(i, smooth) {
    const track = document.getElementById('rank-track');
    if (!track) return;
    i = Math.max(0, Math.min(CAREER_RANKS.length - 1, i));
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    track.scrollTo({ left: i * rankStepWidth(), behavior: smooth && !still ? 'smooth' : 'instant' });
    if (!smooth || still) selectRankStep(i, false);
    else setTimeout(() => selectRankStep(centredRankStep(), false), 900); // in case no scroll event lands on the last step
}

function selectRankStep(i, scroll) {
    if (scroll) return centreRankStep(i, true);
    rankTrackState.selected = i;
    document.querySelectorAll('#rank-track .rank-step').forEach((s, k) => s.classList.toggle('focused', k === i));
    const arrows = document.querySelectorAll('.rank-track-arrow');
    if (arrows.length === 2) { arrows[0].disabled = i <= 0; arrows[1].disabled = i >= CAREER_RANKS.length - 1; }
    const detail = document.getElementById('rank-detail');
    if (detail) detail.innerHTML = rankDetailHTML(i);
}

function rankDetailHTML(i) {
    const profile = getProfile();
    const xp = getCareerXp(profile);
    const standing = getCareerStanding(xp);
    const r = CAREER_RANKS[i];
    const gold = r.gold ? ' rank-gold-text' : '';
    if (rankIsMystery(i, standing)) {
        return `<span class="rank-detail-name">???</span>
            <span class="rank-detail-sub">The highest rank of all. Reach General to see what it takes.</span>`;
    }
    if (i === standing.index) {
        return `<span class="rank-detail-name${gold}">${escapeHtml(r.name)}</span>
            <span class="xp-bar"><span class="xp-bar-fill" style="width:${(standing.fraction * 100).toFixed(1)}%"></span></span>
            <span class="rank-detail-sub">${escapeHtml(rankProgressCaption(xp, standing))}</span>`;
    }
    if (i < standing.index) {
        const t = (profile.rankDates || {})[r.name];
        const when = t > 0 ? `Earned ${new Date(t).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}` : 'Earned';
        return `<span class="rank-detail-tag rank-detail-earned">✓ ${escapeHtml(when.toUpperCase())}</span>
            <span class="rank-detail-name${gold}">${escapeHtml(r.name)}</span>
            <span class="rank-detail-sub">${i === 0 ? 'Where every career starts' : `Reached at ${r.xp.toLocaleString()} XP`}</span>`;
    }
    return `<span class="rank-detail-tag rank-detail-locked">🔒 ${i === standing.index + 1 ? 'NEXT RANK' : 'LOCKED'}</span>
        <span class="rank-detail-name${gold}">${escapeHtml(r.name)}</span>
        <span class="rank-detail-sub">${(r.xp - xp).toLocaleString()} XP to go · needs ${r.xp.toLocaleString()} XP</span>`;
}

// Open on the current rank. After a promotion, start on the last rank shown
// here and slide along to the new one.
function showRankTrackCurrent() {
    const standing = getCareerStanding(getCareerXp(getProfile()));
    let seen = parseInt(localStorage.getItem(RANK_SEEN_KEY), 10);
    if (isNaN(seen) || seen > standing.index) seen = standing.index;
    try { localStorage.setItem(RANK_SEEN_KEY, String(standing.index)); } catch (e) { /* storage full */ }
    requestAnimationFrame(() => {
        centreRankStep(seen, false);
        if (seen >= standing.index) return;
        // Promotion: hold on the old rank, slide along, then light up the new one
        const step = document.querySelectorAll('#rank-track .rank-step')[standing.index];
        step?.classList.add('unlit');
        setTimeout(() => centreRankStep(standing.index, true), 700);
        setTimeout(() => { step?.classList.remove('unlit'); step?.classList.add('just-lit'); }, 1500);
    });
}

// Debrief XP panel: breakdown lines, then the bar animating from the old total
// to the new one. A promotion plays the full-screen overlay once the bar lands.
function renderXpPanel(award) {
    const panel = document.getElementById('xp-panel');
    if (!panel) return;
    panel.classList.remove('hidden'); // a Battle Guesser practice round hides it

    const after = award ? award.after : getCareerXp(getProfile());
    const before = award ? award.before : after;
    const standing = getCareerStanding(after);
    const promoted = standing.index > getCareerStanding(before).index;
    const lines = award ? award.lines : [];

    document.getElementById('xp-lines').innerHTML = lines.map(l => `
        <div class="xp-line">
            <span class="xp-line-label">${escapeHtml(l.label)}</span>
            <span class="xp-line-value">+${l.xp.toLocaleString()}</span>
        </div>`).join('');

    const gainEl = document.getElementById('xp-gain');
    gainEl.textContent = `+${(after - before).toLocaleString()} XP`;
    gainEl.classList.toggle('hidden', after === before);

    document.getElementById('xp-rank-img').src = `PerformanceSymbols/${standing.rank.img}`;
    const nameEl = document.getElementById('xp-rank-name');
    nameEl.textContent = standing.rank.name;
    nameEl.classList.toggle('rank-gold-text', !!standing.rank.gold);
    document.getElementById('xp-bar-caption').textContent = rankProgressCaption(after, standing);

    // Start the bar at the old position (or empty, after a promotion), then fill
    const fill = document.getElementById('xp-bar-fill');
    const startFraction = promoted ? 0 : getCareerStanding(before).fraction;
    fill.style.transition = 'none';
    fill.style.width = `${(startFraction * 100).toFixed(1)}%`;
    void fill.offsetWidth; // commit the start position before animating
    fill.style.transition = '';
    setTimeout(() => { fill.style.width = `${(standing.fraction * 100).toFixed(1)}%`; }, 600);

    if (promoted) {
        setTimeout(() => showRankOverlay('PROMOTED', 'You have been promoted to', standing.rank), 1900);
    }
}

document.getElementById('rank-overlay-btn')?.addEventListener('click', () => {
    document.getElementById('rank-overlay').classList.add('hidden');
});

updateRankDisplays();
updateMistakeCounts();
updateSpecialOpsStatus();
readChallengeFromUrl();
// Fallback for when Firebase never reports an auth state (offline / blocked):
// the auth listener normally triggers the back-fill once any cloud merge is done.
setTimeout(ensureXpBackfill, 6000);

/* ===================================================================== */
/* RADAR LOGO SCAN + INTEL BRIEF                                          */
/* ===================================================================== */

const RADAR_SCAN_MS = 1250; // sweep length before the Intel Brief opens
let lastIntelId = null;

function playRadarPing() {
    // Sonar ping with a quieter echo, then a short contact blip as the beam hits
    playTone(1320, 0.55, 'sine', 0.2);
    setTimeout(() => playTone(1320, 0.4, 'sine', 0.07), 420);
    setTimeout(() => playTone(1760, 0.07, 'square', 0.05), 500);
}

// Random equipment for the brief: prefer entries with a written fact, never
// the same one twice in a row
function pickIntelEquipment() {
    const pool = equipmentData.filter(e => e.fact && e.id !== lastIntelId);
    const list = pool.length ? pool : equipmentData;
    const eq = list[Math.floor(Math.random() * list.length)];
    lastIntelId = eq.id;
    return eq;
}

// What the IN SERVICE line says. Equipment that never entered service, or hasn't yet,
// says so in notInService; its inService year is then only used to sort it into an era.
function serviceText(eq) {
    return eq.notInService || eq.inService + (eq.inServiceEstimated ? ' (estimated)' : '');
}

// Fallback line for the few entries without a written fact
function intelFallbackFact(eq) {
    const s = eq.specs || {};
    const bits = [];
    if (s.armament) bits.push(`armed with ${s.armament}`);
    if (s.speed) bits.push(`top speed ${s.speed}`);
    return bits.length ? `${eq.name}: ${bits.join(', ')}.` : `${eq.name} — in service: ${serviceText(eq)}.`;
}

function showIntelBrief() {
    const eq = pickIntelEquipment();
    const img = (eq.images && eq.images[0]) || eq.image || '';

    const imgEl = document.getElementById('intel-img');
    imgEl.src = img;
    imgEl.alt = eq.name;
    imgEl.classList.toggle('hidden', !img);

    document.getElementById('intel-name').textContent = eq.name;
    const year = eq.notInService || (eq.inService ? `In service ${eq.inServiceEstimated ? 'c. ' : ''}${eq.inService}` : '');
    document.getElementById('intel-meta').innerHTML = [
        `<span>${getCountryFlagHTML(eq.origin)} ${escapeHtml(eq.origin)}</span>`,
        `<span>${escapeHtml(eq.type)}</span>`,
        year ? `<span>${escapeHtml(year)}</span>` : ''
    ].filter(Boolean).join('<span aria-hidden="true">·</span>');
    document.getElementById('intel-fact').textContent = eq.fact || intelFallbackFact(eq);

    document.getElementById('intel-view-btn').onclick = () => {
        closeIntelBrief();
        openPracticeHub();
        openPracticeModal(eq);
    };

    const modal = document.getElementById('intel-modal');
    // Restart the card's entrance animation on every brief (incl. Scan Again)
    const content = modal.querySelector('.intel-content');
    content.style.animation = 'none';
    void content.offsetWidth;
    content.style.animation = '';
    modal.classList.remove('hidden');
}

function closeIntelBrief() {
    document.getElementById('intel-modal')?.classList.add('hidden');
}

function runRadarScan() {
    const logo = document.getElementById('radar-logo');
    if (!logo || logo.classList.contains('scanning')) return; // one scan at a time
    void logo.offsetWidth;
    logo.classList.add('scanning');
    playRadarPing();
    setTimeout(() => {
        logo.classList.remove('scanning');
        showIntelBrief();
    }, RADAR_SCAN_MS);
}

document.getElementById('radar-logo')?.addEventListener('click', runRadarScan);
document.getElementById('intel-close-btn')?.addEventListener('click', closeIntelBrief);
document.getElementById('intel-again-btn')?.addEventListener('click', () => {
    playRadarPing();
    showIntelBrief();
});
// Tap outside the card to dismiss
document.getElementById('intel-modal')?.addEventListener('click', e => {
    if (e.target.id === 'intel-modal') closeIntelBrief();
});
