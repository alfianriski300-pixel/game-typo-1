const WORD_BANK = {
    easy: {
        makanan: [
            "sate", "bakso", "soto", "rendang", "tempe", "tahu", "seblak", "pempek", "gudeg", "rawon",
            "lontong", "ketoprak", "martabak", "siomay", "nasi", "ayam", "mie", "telur", "ikan", "udang",
            "cumi", "kerupuk", "cilok", "cimol", "batagor", "dimsum", "risol", "lemper", "klepon", "onde",
            "serabi", "bika", "dodol", "wajik"
        ],
        minuman: [
            "kopi", "teh", "susu", "sirup", "cendol", "dawet", "bajigur", "bandrek", "jus", "air",
            "soda", "matcha", "latte", "boba", "es", "jahe", "kelapa", "alpukat", "mangga", "jeruk",
            "jambu", "melon", "leci", "anggur", "cincau", "sekoteng", "wedang", "madu", "kunyit", "asam",
            "apel", "melon", "santan", "sereh"
        ],
        wilayah: [
            "jakarta", "bandung", "medan", "riau", "bali", "papua", "aceh", "solo", "bogor", "depok",
            "malang", "padang", "batam", "jambi", "bekasi", "tangerang", "cirebon", "surabaya", "semarang",
            "jogja", "kediri", "madiun", "palembang", "lampung", "bengkulu", "gorontalo", "manado", "kupang",
            "ambon", "sorong", "bima", "mataram", "denpasar", "pontianak"
        ],
        nama: [
            "budi", "siti", "andi", "rizki", "putri", "dewi", "agus", "fajar", "nina", "dimas",
            "tari", "eka", "indah", "alfian", "rani", "riko", "rama", "sinta", "bima", "arka",
            "nadia", "fitri", "rina", "joko", "wahyu", "bayu", "sari", "lina", "maya", "tono",
            "rudi", "ani", "yudi", "dedi"
        ]
    },
    medium: {
        makanan: [
            "nasi goreng", "ayam geprek", "mie ayam bakso", "sate padang", "ikan bakar", "bubur ayam",
            "kerak telor", "opor ayam", "pecel lele", "ayam bakar", "soto betawi", "mie goreng",
            "gado gado", "nasi uduk", "ayam penyet", "sate ayam", "bakso urat", "nasi kuning", "tahu goreng"
        ],
        minuman: [
            "es teh manis", "kopi susu gula", "es kelapa muda", "jus alpukat", "es campur buah",
            "wedang jahe", "es cendol dawet", "cokelat panas", "es buah segar", "kopi hitam",
            "teh tarik", "jus jambu", "es jeruk manis", "susu cokelat", "kopi tubruk", "es susu soda",
            "teh melati", "jus mangga"
        ],
        wilayah: [
            "pekanbaru riau", "yogyakarta", "kalimantan", "sulawesi utara", "sumatera barat", "jawa tengah",
            "lombok timur", "raja ampat", "jawa barat", "sumatera utara", "bali utara", "papua barat",
            "aceh besar", "nusa tenggara", "sulawesi tengah", "maluku utara", "bangka belitung", "kepulauan riau"
        ],
        nama: [
            "muhammad rizki", "putri ayu sari", "ahmad fauzan", "siti nurhaliza", "budi santoso",
            "dimas anggara", "citra kirana", "alfian riski", "rizki pratama", "ayu lestari",
            "fauzan ramadhan", "dewi sartika", "andi wijaya", "nina kartika", "agus setiawan",
            "rara anindita", "bayu saputra", "maya anggraini"
        ]
    },
    hard: {
        makanan: [
            "nasi goreng spesial pedas", "rendang daging sapi padang", "martabak manis keju coklat",
            "sate kambing bumbu kecap", "pempek kapal selam palembang", "ayam goreng kalasan pedas",
            "soto ayam lamongan spesial", "nasi padang rendang sapi", "mie aceh kepiting kuah pedas",
            "bebek goreng sambal ijo pedas", "ikan gurame bakar madu pedas", "sate ayam madura bumbu kacang",
            "tahu tek telur surabaya enak", "lontong sayur padang spesial", "nasi liwet solo sambal teri"
        ],
        minuman: [
            "es kopi susu gula aren dingin", "jus mangga harum manis segar", "es teler durian alpukat kelapa",
            "wedang ronde jahe hangat malam", "es kopi aren susu segar dingin", "jus jambu biji merah segar",
            "es teh tarik susu kental manis", "kopi susu aren hangat malam", "wedang uwuh jahe gula batu",
            "es kelapa muda gula merah", "jus alpukat cokelat susu keju", "es buah naga sirup gula batu",
            "teh bunga telang lemon madu", "es cendol gula aren santan"
        ],
        wilayah: [
            "daerah istimewa yogyakarta", "kepulauan bangka belitung", "provinsi kalimantan timur",
            "kota pekanbaru provinsi riau", "nusa tenggara timur indonesia", "provinsi sumatera utara medan",
            "kota surabaya jawa timur indah", "kabupaten bogor jawa barat", "provinsi bali pulau dewata",
            "kota bandung jawa barat sejuk", "kepulauan maluku utara ternate", "provinsi jambi sumatera tengah",
            "kota makassar sulawesi selatan", "kabupaten garut jawa barat", "daerah bekasi jawa barat raya"
        ],
        nama: [
            "muhammad ahmad saputra pratama", "putri cahaya purnama sari", "alexander graham bell junior",
            "raden ajeng kartini jepara", "muhammad fajar ramadhan putra", "siti aisyah putri ramadhani",
            "budi setiawan nugroho jaya", "dewi lestari anggraini putri", "ahmad syafiq maulana pratama",
            "rina wati kusuma dewi sari", "dimas aryaputra wijaya kusuma", "putri anisa rahmawati indah",
            "rizky aditya nugraha pratama", "andini prameswari citra kirana"
        ]
    }
};

const RANDOM_ITEMS = [
    "apel", "jeruk", "mangga", "kucing", "harimau", "elang", "hiu", "panda", "naga", "pisang",
    "singa", "serigala", "anggur", "melon", "durian", "kelapa", "semangka", "stroberi", "gajah", "kuda",
    "sapi", "kambing", "ayam", "bebek", "monyet", "ular", "buaya", "kelinci", "rubah", "beruang"
];
const RANDOM_CHARS = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*!?";
const STORAGE_KEY = "typo_games_records_v1";
const WALLET_KEY = "typo_games_wallet_v1";

// Penyimpanan status game yang sudah dibuka
const UNLOCK_KEY = "typo_games_unlocked_v1";

// Harga untuk membuka setiap game
const GAME_UNLOCK_PRICES = {
    2: 2000,
    3: 2500,
    4: 3000
};

// Game 1 selalu terbuka.
// Game yang sudah dibeli akan disimpan di localStorage.
function loadUnlockedGames() {
    try {
        const saved = localStorage.getItem(UNLOCK_KEY);

        if (saved === null) {
            return ["1"];
        }

        const parsed = JSON.parse(saved);

        if (!Array.isArray(parsed)) {
            return ["1"];
        }

        return [...new Set(["1", ...parsed.map(String)])];

    } catch {
        return ["1"];
    }
}

let unlockedGames = loadUnlockedGames();

// Simpan status unlock secara permanen
function saveUnlockedGames() {
    localStorage.setItem(
        UNLOCK_KEY,
        JSON.stringify(unlockedGames)
    );
}

// Periksa apakah game sudah terbuka
function isGameUnlocked(gameId) {
    return unlockedGames.includes(String(gameId));
}

// Perbarui tampilan tombol game
function updateGameButtons() {
    document.querySelectorAll("[data-game-id]").forEach(button => {

        const gameId = button.dataset.gameId;
        const unlocked = isGameUnlocked(gameId);
        const price = GAME_UNLOCK_PRICES[gameId];

        button.classList.toggle("game-unlocked", unlocked);
        button.classList.toggle("game-locked", !unlocked);

        const label = button.querySelector("small");

        if (unlocked) {
            label.textContent = "TERBUKA";
        } else {
            label.textContent =
                `TERKUNCI 🔒 • ${price.toLocaleString("id-ID")} POIN`;
        }
    });
}

// Saldo awal pemain
function loadWalletPoints() {
    const saved = localStorage.getItem(WALLET_KEY);
    if (saved === null) {
        localStorage.setItem(WALLET_KEY, "1000");
        return 1000;
    }
    const points = Number(saved);
    return Number.isFinite(points) && points >= 0 ? points : 1000;
}

let walletPoints = loadWalletPoints();

// Simpan saldo
function saveWalletPoints() {
    localStorage.setItem(WALLET_KEY, walletPoints);
}

// Tampilkan saldo di halaman
function updateWalletDisplay() {
    const homeWallet = document.getElementById("wallet-home");
    const gamesWallet = document.getElementById("wallet-games");
    homeWallet.textContent = walletPoints.toLocaleString("id-ID");
    gamesWallet.textContent = walletPoints.toLocaleString("id-ID");
}

// Biaya masuk setiap kesulitan
function getEntryFee(difficulty) {
    const fees = { easy: 150, medium: 250, hard: 300 };
    return fees[difficulty];
}

function generateRandomMixedWord(difficulty) {
    let targetLen = difficulty === "easy"
        ? randInt(4, 10)
        : difficulty === "medium"
            ? randInt(10, 15)
            : randInt(16, 22);
    let result = "";
    while (result.length < targetLen) {
        const mode = Math.random();
        if (mode < 0.45) {
            const word = RANDOM_ITEMS[Math.floor(Math.random() * RANDOM_ITEMS.length)];
            result += (result.length > 0 && difficulty === "hard" ? " " : "") + word;
        } else {
            const chunkLen = randInt(2, 5);
            for (let i = 0; i < chunkLen; i++) {
                result += RANDOM_CHARS[Math.floor(Math.random() * RANDOM_CHARS.length)];
            }
        }
    }
    return result.slice(0, targetLen).trim();
}

function getWord(difficulty, category) {
    if (category === "acak") {
        return generateRandomMixedWord(difficulty);
    }
    const list = WORD_BANK[difficulty][category];
    return list[Math.floor(Math.random() * list.length)];
}

function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

// ==========================================
// 2. LOCAL STORAGE & GRADE / NILAI
// ==========================================
function getRecords() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        const parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
}

function saveRecords(records) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
}

function getDefaultTargetForDifficulty(difficulty) {
    return difficulty === "easy" ? 450 : 600;
}

/**
 * Aturan Grade:
 * - Menang / capai target poin maksimal -> "A+"
 * - Jika pakai target poin (bukan unlimited):
 *     >= 80% target -> "A"
 *     >= 75% target -> "B"
 *     >= 50% target -> "D/C"
 *     < 50% target  -> "LOSE"
 * - Jika Unlimited -> "UNLIMITED"
 */
function calculateGrade(score, targetScore, isWin) {
    if (targetScore === null || targetScore === "unlimited") {
        return { code: "UNLIMITED", cssClass: "grade-unlim" };
    }
    const numericTarget = Number(targetScore);
    if (isWin || score >= numericTarget) {
        return { code: "A+", cssClass: "grade-aplus" };
    }
    const ratio = numericTarget > 0 ? (score / numericTarget) * 100 : 0;
    if (ratio >= 80) {
        return { code: "A", cssClass: "grade-a" };
    }
    if (ratio >= 75) {
        return { code: "B", cssClass: "grade-b" };
    }
    if (ratio >= 50) {
        return { code: "D/C", cssClass: "grade-dc" };
    }
    return { code: "LOSE", cssClass: "grade-lose" };
}

function formatDateTime(date = new Date()) {
    const pad = n => String(n).padStart(2, "0");
    const tgl = `${pad(date.getDate())}/${pad(date.getMonth() + 1)}/${date.getFullYear()}`;
    const jam = `${pad(date.getHours())}:${pad(date.getMinutes())}`;
    return `${tgl} ${jam}`;
}

function formatDuration(ms) {
    const totalSec = Math.max(0, Math.floor(ms / 1000));
    const menit = Math.floor(totalSec / 60);
    const detik = totalSec % 60;
    if (menit > 0) {
        return `${menit}m ${detik}d`;
    }
    return `${detik}d`;
}

function recordGameResult(isWin) {
    const elapsedMs = performance.now() - gameState.startTime;
    const gradeInfo = calculateGrade(gameState.score, gameState.targetScore, isWin);

    // Masukkan hasil skor permainan ke saldo pemain
    let pointsEarned = 0;
    if (!gameState.walletSettled) {
        pointsEarned = gameState.score;
        walletPoints += pointsEarned;
        saveWalletPoints();
        updateWalletDisplay();
        gameState.walletSettled = true;
    }

    const entry = {
        id: Date.now() + Math.random(),
        score: gameState.score,
        difficulty: gameState.difficulty,
        category: gameState.category,
        targetScore: gameState.targetScore, // angka atau "unlimited"
        grade: gradeInfo.code,
        cssClass: gradeInfo.cssClass,
        isWin,
        typoCount: gameState.typoCount,
        lifeLostCount: gameState.lifeLostCount,
        comboEarnedCount: gameState.comboEarnedCount,
        durationStr: formatDuration(elapsedMs),
        dateTime: formatDateTime(new Date()),
        entryFee: gameState.entryFee,
        pointsEarned: pointsEarned
    };

    const records = getRecords();
    records.unshift(entry);
    // Simpan maksimal 50 riwayat terbaru
    if (records.length > 50) {
        records.length = 50;
    }
    saveRecords(records);
    return entry;
}

function renderRecordsPage() {
    const records = getRecords();
    const tbody = document.getElementById("records-tbody");
    const banner = document.getElementById("best-score-banner");

    if (records.length === 0) {
        banner.textContent = "Skor Tertinggi: 0 Poin";
        tbody.innerHTML = `<tr><td colspan="6" class="empty-records">Belum ada riwayat skor tersimpan.</td></tr>`;
        return;
    }

    const bestEntry = [...records].sort((a, b) => b.score - a.score)[0];
    banner.textContent = `Skor Tertinggi: ${bestEntry.score} Poin (${bestEntry.difficulty.toUpperCase()} • ${bestEntry.dateTime})`;

    tbody.innerHTML = records
        .map((rec, idx) => {
            const targetLabel = rec.targetScore === "unlimited" ? "Unlimited" : `${rec.targetScore}`;
            return `
                <tr>
                    <td>${idx + 1}</td>
                    <td><strong>${rec.score}</strong></td>
                    <td>${rec.difficulty.toUpperCase()} / ${rec.category}</td>
                    <td>${targetLabel}</td>
                    <td><span class="grade-pill ${rec.cssClass}">${rec.grade}</span></td>
                    <td>${rec.dateTime}</td>
                </tr>
            `;
        })
        .join("");
}

// ==========================================
// 3. STATE PERMAINAN & ELEMEN DOM
// ==========================================
const pages = {
    home: document.getElementById("page-home"),
    games: document.getElementById("page-games"),
    difficulty: document.getElementById("page-difficulty"),
    category: document.getElementById("page-category"),
    target: document.getElementById("page-target"),
    records: document.getElementById("page-records"),
    game: document.getElementById("page-game"),
    game2Duration: document.getElementById("page-game2-duration"),
    game2: document.getElementById("page-game2")
};

const arena = document.getElementById("game-arena");
const dangerLine = document.getElementById("danger-line");
const typingInput = document.getElementById("typing-input");
const livesDisplay = document.getElementById("lives-display");
const scoreDisplay = document.getElementById("score-display");
const targetDisplay = document.getElementById("target-display");
const comboDisplay = document.getElementById("combo-display");
const comboPopup = document.getElementById("combo-popup");
const bonusBanner = document.getElementById("bonus-banner");
const gameoverModal = document.getElementById("gameover-modal");
const winModal = document.getElementById("win-modal");

let gameState = {
    difficulty: "easy",
    category: "makanan",
    targetScore: 450, // angka atau "unlimited"
    lives: 3,
    score: 0,
    combo: 0,
    maxCombo: 0,
    typoCount: 0,
    lifeLostCount: 0,
    comboEarnedCount: 0,
    startTime: 0,
    nextBonusThreshold: 170,
    nextComboThresholdIncrease: 70,
    activeWords: [],
    isRunning: false,
    waveCount: 0,
    lastFrameTime: 0,
    spawnTimers: [],
    entryFee: 0,
    walletSettled: false
};

// ==========================================
// 4. NAVIGASI HALAMAN
// ==========================================
function switchPage(pageName) {
    Object.values(pages).forEach(p => p.classList.remove("active"));
    pages[pageName].classList.add("active");
    if (pageName === "records") {
        renderRecordsPage();
    }
}

function closeAllModals() {
    gameoverModal.classList.add("hidden");
    winModal.classList.add("hidden");
}

// PLAY membuka halaman pilihan game
document.getElementById("btn-play").addEventListener("click", () => {
    switchPage("games");
    updateWalletDisplay();
});

// Game pertama membuka pilihan kesulitan
document.getElementById("btn-open-typing").addEventListener("click", () => {
    switchPage("difficulty");
});

// ==========================================
// TOMBOL GAME 2, 3, DAN 4
// ==========================================

document.querySelectorAll("[data-game-id]").forEach(button => {

    button.addEventListener("click", () => {

        const gameId = button.dataset.gameId;

        // Jika game belum terbuka
        if (!isGameUnlocked(gameId)) {
            openUnlockModal(gameId);
            return;
        }

        // Game 2: Stickman Sword Rush
        if (gameId === "2") {
            if (typeof window.openGame2DurationPage === "function") {
                window.openGame2DurationPage();
            }
            return;
        }

        // Game lain sudah terbuka, tetapi belum dibuat
        alert(`Game ${gameId} belum tersedia. Akan hadir nanti!`);

    });

});

// Perbarui status tombol saat halaman dimuat
updateGameButtons();

// Kembali ke halaman utama
document.getElementById("btn-back-games").addEventListener("click", () => {
    switchPage("home");
});
document.getElementById("btn-home-records").addEventListener("click", () => switchPage("records"));
document.getElementById("btn-diff-records").addEventListener("click", () => switchPage("records"));
document.getElementById("btn-back-from-records").addEventListener("click", () => switchPage("home"));
document.getElementById("btn-back-home").addEventListener("click", () => switchPage("home"));
document.getElementById("btn-back-diff").addEventListener("click", () => switchPage("difficulty"));
document.getElementById("btn-back-category").addEventListener("click", () => switchPage("category"));

document.getElementById("btn-clear-records").addEventListener("click", () => {
    localStorage.removeItem(STORAGE_KEY);
    renderRecordsPage();
});

document.querySelectorAll(".diff-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        gameState.difficulty = btn.dataset.diff;
        document.getElementById("selected-diff-label").textContent = gameState.difficulty.toUpperCase();
        switchPage("category");
    });
});

document.querySelectorAll(".cat-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        gameState.category = btn.dataset.cat;
        openTargetPage();
    });
});

function openTargetPage() {
    const defaultTarget = getDefaultTargetForDifficulty(gameState.difficulty);
    document.getElementById("target-summary-label").textContent =
        `${gameState.difficulty.toUpperCase()} • ${gameState.category.toUpperCase()}`;
    document.querySelectorAll(".target-btn").forEach(btn => {
        const val = btn.dataset.target;
        btn.classList.toggle("recommended", Number(val) === defaultTarget);
    });
    switchPage("target");
}

document.querySelectorAll(".target-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        const rawTarget = btn.dataset.target;
        gameState.targetScore = rawTarget === "unlimited" ? "unlimited" : Number(rawTarget);
        startGame();
    });
});

// Tombol di modal Game Over
document.getElementById("btn-retry-lose").addEventListener("click", () => {
    closeAllModals();
    startGame();
});

document.getElementById("btn-lobby-lose").addEventListener("click", () => {
    closeAllModals();
    switchPage("home");
});

// Tombol di modal Win
document.getElementById("btn-retry-win").addEventListener("click", () => {
    closeAllModals();
    startGame();
});

document.getElementById("btn-lobby-win").addEventListener("click", () => {
    closeAllModals();
    switchPage("home");
});

// ==========================================
// 5. LOGIKA UTAMA PERMAINAN
// ==========================================
function startGame() {
    // Target 250 dan 300 tidak dikenakan biaya masuk
    let biayaMasuk = 0;

    if (
        gameState.targetScore !== 250 &&
        gameState.targetScore !== 300
    ) {
        biayaMasuk = getEntryFee(gameState.difficulty);
    }

    // Periksa saldo pemain
    if (walletPoints < biayaMasuk) {

        alert(
            `Poin tidak cukup! Kamu membutuhkan ${biayaMasuk.toLocaleString("id-ID")} poin. Saldo saat ini: ${walletPoints.toLocaleString("id-ID")} poin.`
        );

        switchPage("games");
        return;
    }

    // Potong saldo hanya jika biaya masuk lebih dari 0
    if (biayaMasuk > 0) {

        walletPoints -= biayaMasuk;

        saveWalletPoints();
        updateWalletDisplay();

    }

    // Simpan biaya masuk permainan
    gameState.entryFee = biayaMasuk;
    gameState.walletSettled = false;

    clearAllTimers();
    closeAllModals();
    document.querySelectorAll(".falling-word").forEach(el => el.remove());

    gameState.lives = 3;
    gameState.score = 0;
    gameState.combo = 0;
    gameState.maxCombo = 0;
    gameState.typoCount = 0;
    gameState.lifeLostCount = 0;
    gameState.comboEarnedCount = 0;
    gameState.startTime = performance.now();
    gameState.nextBonusThreshold = 170;
    gameState.nextComboThresholdIncrease = 70;
    gameState.activeWords = [];
    gameState.waveCount = 0;
    gameState.isRunning = true;

    updateHUD();
    switchPage("game");
    typingInput.value = "";
    typingInput.focus();

    scheduleNextWave(true);

    gameState.lastFrameTime = performance.now();
    requestAnimationFrame(gameLoop);
}

function clearAllTimers() {
    gameState.spawnTimers.forEach(t => clearTimeout(t));
    gameState.spawnTimers = [];
}

function scheduleNextWave(isFirstWave = false) {
    if (!gameState.isRunning) return;
    gameState.waveCount++;
    let count = 1;
    if (!isFirstWave) {
        if (gameState.difficulty === "easy") {
            count = gameState.waveCount === 2 ? 3 : randInt(3, 5);
        } else {
            count = gameState.waveCount === 2 ? 4 : randInt(5, 7);
        }
    }
    const staggerDelay = gameState.difficulty === "easy" ? 1300 : gameState.difficulty === "medium" ? 1500 : 2100;
    for (let i = 0; i < count; i++) {
        const timer = setTimeout(() => {
            if (gameState.isRunning) spawnWord();
        }, i * staggerDelay);
        gameState.spawnTimers.push(timer);
    }
    const nextWaveDelay = count * staggerDelay + 1800;
    const waveTimer = setTimeout(() => {
        if (gameState.isRunning) scheduleNextWave(false);
    }, nextWaveDelay);
    gameState.spawnTimers.push(waveTimer);
}

function spawnWord() {
    const text = getWord(gameState.difficulty, gameState.category);
    const el = document.createElement("div");
    el.className = "falling-word";
    el.innerHTML = `<span class="typed"></span><span class="untyped">${escapeHTML(text)}</span>`;
    arena.appendChild(el);

    const arenaWidth = arena.clientWidth;
    const wordWidth = el.offsetWidth || 120;
    const maxX = Math.max(20, arenaWidth - wordWidth - 30);
    const randomX = randInt(20, maxX);
    el.style.left = `${randomX}px`;

    const isMobile = window.matchMedia("(max-width: 600px)").matches;
    let fallDurationSec;
    if (gameState.difficulty === "easy") {
        fallDurationSec = isMobile ? randInt(10, 12) : randInt(8, 12);
    } else if (gameState.difficulty === "medium") {
        fallDurationSec = isMobile ? randInt(12, 15) : randInt(10, 12);
    } else {
        fallDurationSec = isMobile ? randInt(16, 20) : randInt(12, 14);
    }

    const dangerY = dangerLine.offsetTop;
    const jarakJatuh = dangerY + 35 - el.offsetHeight;
    const speedPxPerSec = jarakJatuh / fallDurationSec;

    gameState.activeWords.push({
        id: Date.now() + Math.random(),
        text,
        typedIndex: 0,
        x: randomX,
        y: -35,
        speed: speedPxPerSec,
        el,
        spawnTime: performance.now(),
        hadTypo: false
    });
}

function gameLoop(now) {
    if (!gameState.isRunning) return;
    const dt = (now - gameState.lastFrameTime) / 1000;
    gameState.lastFrameTime = now;
    const dangerY = dangerLine.offsetTop;
    for (let i = gameState.activeWords.length - 1; i >= 0; i--) {
        const wordObj = gameState.activeWords[i];
        wordObj.y += wordObj.speed * dt;
        wordObj.el.style.top = `${wordObj.y}px`;
        if (wordObj.y + wordObj.el.offsetHeight >= dangerY) {
            handleWordMissed(i);
        }
    }
    if (gameState.isRunning) {
        requestAnimationFrame(gameLoop);
    }
}

function handleWordMissed(index) {
    const wordObj = gameState.activeWords[index];
    createExplosion(wordObj.x + wordObj.el.offsetWidth / 2, wordObj.y, "#ef4444");
    wordObj.el.remove();
    gameState.activeWords.splice(index, 1);
    gameState.combo = 0;
    gameState.lives--;
    gameState.lifeLostCount++;
    typingInput.value = "";
    updateHUD();
    if (gameState.lives <= 0) {
        triggerGameOver();
    }
}

// ==========================================
// 6. DETEKSI KETIKAN, TYPO, COMBO & POIN
// ==========================================
typingInput.addEventListener("input", () => {
    if (!gameState.isRunning) return;
    const currentVal = typingInput.value;
    if (currentVal.length === 0) {
        resetWordProgress();
        return;
    }
    const sortedWords = [...gameState.activeWords].sort((a, b) => b.y - a.y);
    const matchedWord = sortedWords.find(w => w.text.startsWith(currentVal));
    if (matchedWord) {
        typingInput.classList.remove("input-error");
        gameState.activeWords.forEach(w => {
            w.typedIndex = w.id === matchedWord.id ? currentVal.length : 0;
            updateWordHTML(w);
        });
        if (currentVal === matchedWord.text) {
            completeWord(matchedWord);
        }
    } else {
        triggerTypoEffect(sortedWords[0]);
    }
});

function triggerTypoEffect(targetWord) {
    gameState.typoCount++;
    typingInput.classList.add("input-error");
    gameState.combo = 0;
    updateHUD();
    if (targetWord) {
        targetWord.hadTypo = true;
        targetWord.el.classList.add("typo-flash");
        setTimeout(() => {
            if (targetWord.el) targetWord.el.classList.remove("typo-flash");
        }, 220);
    }
    typingInput.value = typingInput.value.slice(0, -1);
    setTimeout(() => typingInput.classList.remove("input-error"), 200);
}

function resetWordProgress() {
    gameState.activeWords.forEach(w => {
        w.typedIndex = 0;
        updateWordHTML(w);
    });
}

function clearAllFallingWords() {
    gameState.activeWords.forEach(wordObj => {
        const centerX = wordObj.x + wordObj.el.offsetWidth / 2;
        const centerY = wordObj.y + wordObj.el.offsetHeight / 2;
        createExplosion(centerX, centerY, "#38bdf8");
        wordObj.el.remove();
    });
    gameState.activeWords = [];
    // Bersihkan input dan progres ketikan
    typingInput.value = "";
    resetWordProgress();
}

function updateWordHTML(wordObj) {
    const typedPart = escapeHTML(wordObj.text.slice(0, wordObj.typedIndex));
    const untypedPart = escapeHTML(wordObj.text.slice(wordObj.typedIndex));
    wordObj.el.innerHTML = `<span class="typed">${typedPart}</span><span class="untyped">${untypedPart}</span>`;
}

function completeWord(wordObj) {
    const idx = gameState.activeWords.findIndex(w => w.id === wordObj.id);
    if (idx === -1) return;
    const centerX = wordObj.x + wordObj.el.offsetWidth / 2;
    const centerY = wordObj.y + wordObj.el.offsetHeight / 2;
    createExplosion(centerX, centerY, "#38bdf8");
    wordObj.el.remove();
    gameState.activeWords.splice(idx, 1);
    typingInput.value = "";
    resetWordProgress();

    const elapsedSec = (performance.now() - wordObj.spawnTime) / 1000;
    const isFast = elapsedSec < 2.2;
    let earnedPoints;
    if (gameState.difficulty === "easy") {
        if (isFast && !wordObj.hadTypo) {
            earnedPoints = 15;
        } else if (wordObj.hadTypo) {
            earnedPoints = 10;
        } else {
            earnedPoints = 5;
        }
    } else {
        const lengthBonus = Math.min(20, Math.floor(wordObj.text.length / 2));
        earnedPoints = 20 + lengthBonus;
        if (isFast && !wordObj.hadTypo) {
            earnedPoints = 25;
        }
    }

    gameState.score += earnedPoints;

    while (gameState.score >= gameState.nextBonusThreshold) {
        gameState.combo++;
        gameState.comboEarnedCount++;
        if (gameState.combo > gameState.maxCombo) {
            gameState.maxCombo = gameState.combo;
        }
        showComboPopup(`${gameState.combo}x COMBO!`);
        clearAllFallingWords();
        gameState.nextBonusThreshold += gameState.nextComboThresholdIncrease;
        gameState.nextComboThresholdIncrease += 50;
        if (gameState.combo > 0 && gameState.combo % 2 === 0) {
            if (gameState.lives < 5) {
                gameState.lives++;
            }
            bonusBanner.classList.add("show");
            setTimeout(() => {
                bonusBanner.classList.remove("show");
            }, 2200);
        }
    }

    updateHUD();

    // Cek kemenangan jika bukan mode unlimited
    if (gameState.targetScore !== "unlimited" && gameState.score >= Number(gameState.targetScore)) {
        triggerWin();
    }
}

// ==========================================
// 7. EFEK VISUAL, WIN & GAME OVER
// ==========================================
function showComboPopup(text) {
    comboPopup.textContent = text;
    comboPopup.classList.remove("show");
    void comboPopup.offsetWidth;
    comboPopup.classList.add("show");
}

function createExplosion(x, y, color) {
    for (let i = 0; i < 16; i++) {
        const particle = document.createElement("div");
        particle.className = "particle";
        particle.style.backgroundColor = color;
        particle.style.left = `${x}px`;
        particle.style.top = `${y}px`;
        const angle = Math.random() * Math.PI * 2;
        const distance = randInt(30, 85);
        particle.style.setProperty("--dx", `${Math.cos(angle) * distance}px`);
        particle.style.setProperty("--dy", `${Math.sin(angle) * distance}px`);
        arena.appendChild(particle);
        setTimeout(() => particle.remove(), 550);
    }
}

function updateHUD() {
    livesDisplay.textContent = "❤️".repeat(Math.max(0, gameState.lives)) + "🖤".repeat(Math.max(0, 5 - gameState.lives));
    scoreDisplay.textContent = gameState.score;
    targetDisplay.textContent = gameState.targetScore === "unlimited" ? "∞" : gameState.targetScore;
    comboDisplay.textContent = `${gameState.combo}x`;
}

function triggerWin() {
    gameState.isRunning = false;
    clearAllTimers();
    const saved = recordGameResult(true);
    const targetText = saved.targetScore === "unlimited" ? "Unlimited" : `${saved.targetScore} Poin`;
    document.getElementById("win-subtitle").textContent =
        `Target ${targetText} pada mode ${saved.difficulty.toUpperCase()} tercapai!`;
    document.getElementById("win-score").textContent = saved.score;
    document.getElementById("win-target-label").textContent = targetText;
    document.getElementById("win-grade").textContent = saved.grade;
    document.getElementById("win-typo-count").textContent = saved.typoCount;
    document.getElementById("win-life-lost").textContent = saved.lifeLostCount;
    document.getElementById("win-combo-earned").textContent = saved.comboEarnedCount;
    document.getElementById("win-duration").textContent = saved.durationStr;
    winModal.classList.remove("hidden");
}

function triggerGameOver() {
    gameState.isRunning = false;
    clearAllTimers();
    const saved = recordGameResult(false);
    const targetText = saved.targetScore === "unlimited" ? "Unlimited" : `${saved.targetScore} Poin`;
    const gradeEl = document.getElementById("lose-grade");
    document.getElementById("final-score").textContent = saved.score;
    document.getElementById("lose-target-label").textContent = targetText;
    document.getElementById("final-combo").textContent = `${gameState.maxCombo}x`;
    document.getElementById("lose-typo-count").textContent = saved.typoCount;
    document.getElementById("lose-life-lost").textContent = saved.lifeLostCount;
    document.getElementById("lose-combo-earned").textContent = saved.comboEarnedCount;
    document.getElementById("lose-duration").textContent = saved.durationStr;
    gradeEl.textContent = saved.grade;
    gradeEl.className = `grade-pill ${saved.cssClass}`;
    gameoverModal.classList.remove("hidden");
}

function escapeHTML(str) {
    return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

arena.addEventListener("click", () => {
    if (gameState.isRunning) typingInput.focus();
});

updateWalletDisplay();

// ==========================================
// SISTEM UNLOCK GAME
// ==========================================

let selectedUnlockGame = null;

// Buka popup konfirmasi
function openUnlockModal(gameId) {

    const price = GAME_UNLOCK_PRICES[gameId];

    // Jika saldo tidak cukup
    if (walletPoints < price) {
        alert("Poin tidak cukup!");
        return;
    }

    selectedUnlockGame = String(gameId);

    document.getElementById("unlock-description").textContent =
        `Apakah kamu yakin ingin membuka Game ${gameId} dengan harga ${price.toLocaleString("id-ID")} poin?`;

    document.getElementById("unlock-modal").classList.remove("hidden");
}

// Tutup popup
function closeUnlockModal() {
    document.getElementById("unlock-modal").classList.add("hidden");
    selectedUnlockGame = null;
}

// Konfirmasi pembelian game
document.getElementById("btn-confirm-unlock").addEventListener("click", () => {

    if (selectedUnlockGame === null) return;

    const gameId = selectedUnlockGame;
    const price = GAME_UNLOCK_PRICES[gameId];

    // Periksa ulang saldo sebelum transaksi
    if (walletPoints < price) {
        alert("Poin tidak cukup!");
        closeUnlockModal();
        return;
    }

    // Jangan membeli game yang sudah terbuka
    if (isGameUnlocked(gameId)) {
        closeUnlockModal();
        return;
    }

    // Potong saldo
    walletPoints -= price;

    // Simpan saldo
    saveWalletPoints();

    // Masukkan game ke daftar game terbuka
    unlockedGames.push(gameId);

    // Simpan status unlock
    saveUnlockedGames();

    // Perbarui tampilan
    updateWalletDisplay();
    updateGameButtons();

    closeUnlockModal();

    alert(`Game ${gameId} berhasil dibuka!`);
});

// Batalkan pembelian
document.getElementById("btn-cancel-unlock").addEventListener("click", () => {
    closeUnlockModal();
});

// Klik area luar popup untuk menutup
document.getElementById("unlock-modal").addEventListener("click", event => {

    if (event.target.id === "unlock-modal") {
        closeUnlockModal();
    }

});

// ============================================================================
// GAME 2: STICKMAN SWORD RUSH (MODULAR & TERISOLASI PENUH)
// ============================================================================
(() => {
    const G2_DURATION_FEES = {
        "20": 0,
        "40": 150,
        "60": 150,
        "80": 250,
        "100": 250,
        "120": 250,
        "unlimited": 300
    };

    const G2_TERRAIN_SEQUENCE = [
        { id: "flat", name: "Datar", slope: 0 },
        { id: "stairs_up", name: "Tangga Naik", slope: -0.22 },
        { id: "incline", name: "Tanjakan Terjal", slope: -0.30 },
        { id: "pit", name: "Area Lubang", slope: 0 },
        { id: "spikes", name: "Jalur Duri-Duri", slope: 0 },
        { id: "stairs_down", name: "Tangga Turun", slope: 0.20 }
    ];

    const G2_ENEMY_ATTACK_TYPES = ["gun", "fire_magic", "ice_magic", "spear", "arrow"];
    const G2_SWORD_ELEMENTS = [
        { id: "normal", label: "Tebasan Hitam", color: "#0f172a", glow: "#94a3b8" },
        { id: "fire", label: "Tebasan Api", color: "#f97316", glow: "#ef4444" },
        { id: "ice", label: "Tebasan Es", color: "#38bdf8", glow: "#bae6fd" }
    ];

    const g2Dom = {
        canvas: document.getElementById("game2-canvas"),
        arena: document.getElementById("game2-arena"),
        input: document.getElementById("game2-typing-input"),
        preview: document.getElementById("game2-target-preview"),
        lives: document.getElementById("game2-lives-display"),
        hpText: document.getElementById("game2-hp-text"),
        hpBar: document.getElementById("game2-hp-bar-fill"),
        score: document.getElementById("game2-score-display"),
        time: document.getElementById("game2-time-display"),
        combo: document.getElementById("game2-combo-display"),
        weaponBadge: document.getElementById("game2-weapon-badge"),
        terrainBadge: document.getElementById("game2-terrain-badge"),
        hordePanel: document.getElementById("game2-horde-panel"),
        hordeWord: document.getElementById("game2-horde-word"),
        comboPopup: document.getElementById("game2-combo-popup"),
        bonusBanner: document.getElementById("game2-bonus-banner"),
        walletLabel: document.getElementById("game2-wallet-label"),
        resultModal: document.getElementById("game2-result-modal"),
        resultCard: document.getElementById("game2-result-card")
    };

    const g2Ctx = g2Dom.canvas.getContext("2d");

    const g2State = {
        isRunning: false,
        durationSetting: 20, // angka detik atau "unlimited"
        remainingTime: 20,
        entryFee: 0,
        walletSettled: false,
        startTime: 0,
        lastFrameTime: 0,
        rafId: null,

        // Statistik pemain
        lives: 3,
        hp: 100,
        score: 0,
        combo: 0,
        maxCombo: 0,
        typoCount: 0,
        lifeLostCount: 0,
        comboEarnedCount: 0,
        nextBonusThreshold: 170,
        nextComboThresholdIncrease: 70,
        nextHordeMilestone: 200,

        // Status Stickman Pemain
        player: {
            xRatio: 0.16,
            yOffset: 0,
            jumpVel: 0,
            isJumping: false,
            swordCount: 1, // 1 atau 2 pedang
            element: G2_SWORD_ELEMENTS[0],
            attackAnimTimer: 0,
            attackStyle: "slash", // "slash" | "ranged" | "brutal"
            runCycle: 0,
            hurtFlash: 0
        },

        // Medan & Lingkungan
        terrainIndex: 0,
        terrainTimer: 0,
        scrollOffset: 0,

        // Entitas Aktif
        lastUsedWord: "",
        normalWave: null, // { word, enemies: [...], noTypo: true, nextLetterIndex: 0 }
        traps: [],        // { id, type: 'pit'|'spikes'|'blade_trap', code, typedIndex, x, cleared, hit }
        horde: null,      // { word, typedIndex, members: [...], startTime, travelDuration, x }
        playerSlashes: [],
        enemyProjectiles: [],
        particles: [],
        brutalEffects: [],

        // Timer kemunculan
        nextWaveCooldown: 0.6,
        nextTrapCooldown: 4.5
    };

    // ==========================================
    // NAVIGASI & PILIHAN DURASI GAME 2
    // ==========================================
    function openGame2DurationPage() {
        stopGame2Loop();
        g2Dom.resultModal.classList.add("hidden");
        g2Dom.walletLabel.textContent = walletPoints.toLocaleString("id-ID");
        switchPage("game2Duration");
    }
    window.openGame2DurationPage = openGame2DurationPage;

    document.getElementById("btn-game2-back-games").addEventListener("click", () => {
        stopGame2Loop();
        switchPage("games");
        updateWalletDisplay();
    });

    document.getElementById("btn-game2-records").addEventListener("click", () => {
        switchPage("records");
    });

    document.getElementById("btn-game2-quit").addEventListener("click", () => {
        stopGame2Loop();
        switchPage("game2Duration");
        g2Dom.walletLabel.textContent = walletPoints.toLocaleString("id-ID");
    });

    document.getElementById("btn-game2-retry").addEventListener("click", () => {
        g2Dom.resultModal.classList.add("hidden");
        startGame2(g2State.durationSetting);
    });

    document.getElementById("btn-game2-lobby").addEventListener("click", () => {
        g2Dom.resultModal.classList.add("hidden");
        stopGame2Loop();
        switchPage("home");
    });

    document.querySelectorAll(".game2-dur-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            const rawDur = btn.dataset.g2Duration;
            const parsedDur = rawDur === "unlimited" ? "unlimited" : Number(rawDur);
            startGame2(parsedDur);
        });
    });

    // ==========================================
    // GENERATOR KATA DARI WORD_BANK (TANPA SIMBOL / PENGULANGAN)
    // ==========================================
    function getAllCleanWordsFromBank() {
        const pool = [];
        ["easy", "medium", "hard"].forEach(diff => {
            const cats = WORD_BANK[diff];
            Object.keys(cats).forEach(cat => {
                cats[cat].forEach(item => {
                    // Ambil kata bersih huruf saja tanpa spasi/simbol agar 1 musuh = 1 huruf akurat
                    const cleanSingle = item.replace(/[^a-zA-Z]/g, "").toLowerCase();
                    if (cleanSingle.length >= 3) {
                        pool.push(cleanSingle);
                    }
                    // Juga pecah frasa menjadi kata-kata individual
                    item.split(/\s+/).forEach(part => {
                        const w = part.replace(/[^a-zA-Z]/g, "").toLowerCase();
                        if (w.length >= 3) {
                            pool.push(w);
                        }
                    });
                });
            });
        });
        return [...new Set(pool)];
    }

    const CLEAN_WORD_POOL = getAllCleanWordsFromBank();

    function pickGame2Word(minLen, maxLen) {
        let candidates = CLEAN_WORD_POOL.filter(
            w => w.length >= minLen && w.length <= maxLen && w !== g2State.lastUsedWord
        );

        // Jika butuh kata panjang (mis. 10-18 atau 10-20 huruf) dan pool tunggal kurang panjang,
        // gabungkan 2 kata dari WORD_BANK secara alami tanpa spasi/simbol
        if (candidates.length === 0) {
            for (let attempt = 0; attempt < 25; attempt++) {
                const w1 = CLEAN_WORD_POOL[Math.floor(Math.random() * CLEAN_WORD_POOL.length)];
                const w2 = CLEAN_WORD_POOL[Math.floor(Math.random() * CLEAN_WORD_POOL.length)];
                const combined = (w1 + w2).slice(0, maxLen);
                if (combined.length >= minLen && combined !== g2State.lastUsedWord) {
                    candidates.push(combined);
                    break;
                }
            }
        }

        if (candidates.length === 0) {
            candidates = CLEAN_WORD_POOL.filter(w => w !== g2State.lastUsedWord);
        }

        const chosen = candidates[Math.floor(Math.random() * candidates.length)] || "pendekar";
        g2State.lastUsedWord = chosen;
        return chosen;
    }

    function generateTrapDigits() {
        const len = randInt(1, 3);
        let digits = "";
        for (let i = 0; i < len; i++) {
            digits += String(randInt(0, 9));
        }
        return digits;
    }

    // ==========================================
    // MULAI & RESET SESI GAME 2
    // ==========================================
    function startGame2(durationSetting) {
        const key = String(durationSetting);
        const fee = G2_DURATION_FEES[key] ?? 0;

        if (walletPoints < fee) {
            alert(
                `Poin tidak cukup! Biaya masuk mode ini adalah ${fee.toLocaleString("id-ID")} poin. Saldo kamu saat ini: ${walletPoints.toLocaleString("id-ID")} poin.`
            );
            openGame2DurationPage();
            return;
        }

        if (fee > 0) {
            walletPoints -= fee;
            saveWalletPoints();
            updateWalletDisplay();
        }

        stopGame2Loop();

        g2State.isRunning = true;
        g2State.durationSetting = durationSetting;
        g2State.remainingTime = durationSetting === "unlimited" ? Infinity : Number(durationSetting);
        g2State.entryFee = fee;
        g2State.walletSettled = false;
        g2State.startTime = performance.now();
        g2State.lastFrameTime = performance.now();

        g2State.lives = 3;
        g2State.hp = 100;
        g2State.score = 0;
        g2State.combo = 0;
        g2State.maxCombo = 0;
        g2State.typoCount = 0;
        g2State.lifeLostCount = 0;
        g2State.comboEarnedCount = 0;
        g2State.nextBonusThreshold = 170;
        g2State.nextComboThresholdIncrease = 70;
        g2State.nextHordeMilestone = 200;

        g2State.player.yOffset = 0;
        g2State.player.jumpVel = 0;
        g2State.player.isJumping = false;
        g2State.player.swordCount = Math.random() < 0.5 ? 1 : 2;
        g2State.player.element = G2_SWORD_ELEMENTS[Math.floor(Math.random() * G2_SWORD_ELEMENTS.length)];
        g2State.player.attackAnimTimer = 0;
        g2State.player.hurtFlash = 0;

        g2State.terrainIndex = 0;
        g2State.terrainTimer = 0;
        g2State.scrollOffset = 0;

        g2State.normalWave = null;
        g2State.traps = [];
        g2State.horde = null;
        g2State.playerSlashes = [];
        g2State.enemyProjectiles = [];
        g2State.particles = [];
        g2State.brutalEffects = [];

        g2State.nextWaveCooldown = 0.4;
        g2State.nextTrapCooldown = 4.2;

        g2Dom.hordePanel.classList.add("hidden");
        g2Dom.resultModal.classList.add("hidden");
        g2Dom.input.value = "";
        g2Dom.input.classList.remove("input-error");

        switchPage("game2");
        resizeGame2Canvas();
        updateGame2HUD();
        updateGame2WeaponAndTerrainUI();
        updateGame2Preview();

        setTimeout(() => g2Dom.input.focus(), 50);

        g2State.rafId = requestAnimationFrame(game2Loop);
    }

    function stopGame2Loop() {
        g2State.isRunning = false;
        if (g2State.rafId !== null) {
            cancelAnimationFrame(g2State.rafId);
            g2State.rafId = null;
        }
    }

    function resizeGame2Canvas() {
        if (!g2Dom.canvas || !g2Dom.arena) return;
        const rect = g2Dom.arena.getBoundingClientRect();
        g2Dom.canvas.width = Math.max(300, Math.floor(rect.width));
        g2Dom.canvas.height = Math.max(220, Math.floor(rect.height));
    }

    window.addEventListener("resize", () => {
        if (pages.game2.classList.contains("active")) {
            resizeGame2Canvas();
        }
    });

    g2Dom.arena.addEventListener("click", () => {
        if (g2State.isRunning) g2Dom.input.focus();
    });

    // ==========================================
    // SPAWN MUSUH NORMAL (1 MUSUH = 1 HURUF, 8 DETIK SAMPAI)
    // ==========================================
    function spawnNormalEnemyWave() {
        const elapsedSec = (performance.now() - g2State.startTime) / 1000;
        // Menit ke-1: 3-10 huruf; Menit ke-2+: 10-18 huruf
        const isMinuteTwoOrMore = elapsedSec >= 60;
        const word = isMinuteTwoOrMore ? pickGame2Word(10, 18) : pickGame2Word(3, 10);

        const canvasW = g2Dom.canvas.width;
        const playerX = canvasW * g2State.player.xRatio;
        const spawnStartX = canvasW + 36;
        // Jarak antar stickman cukup lebar agar huruf terbaca jelas dan tidak berdempetan
        const spacing = canvasW < 520 ? 36 : 46;
        const isMobileScreen = canvasW < 640 || window.innerWidth < 640;
        const travelTime = isMobileScreen ? Math.max(12.0, 14.0) : 10.0; // Minimal 7 detik di layar HP
        const distanceToPlayer = Math.max(120, spawnStartX - (playerX + 42));
        const speedPxPerSec = distanceToPlayer / travelTime;

        const enemies = [];
        for (let i = 0; i < word.length; i++) {
            const isBig = Math.random() < 0.28;
            const isShooter = Math.random() < 0.35;
            const attackType = isShooter
                ? G2_ENEMY_ATTACK_TYPES[Math.floor(Math.random() * G2_ENEMY_ATTACK_TYPES.length)]
                : "melee";

            enemies.push({
                id: `${Date.now()}_${i}_${Math.random()}`,
                letter: word[i],
                index: i,
                x: spawnStartX + i * spacing,
                speed: speedPxPerSec,
                isBig,
                isShooter,
                attackType,
                alive: true,
                spawnTimestamp: performance.now(),
                hasShot: false,
                meleeCooldown: 0,
                walkPhase: i * 0.7
            });
        }

        g2State.normalWave = {
            word,
            enemies,
            nextLetterIndex: 0,
            noTypo: true
        };
    }

    // ==========================================
    // SPAWN JEBAKAN MEDAN (1-3 DIGIT ANGKA)
    // ==========================================
    function spawnTerrainTrap() {
        const isMobileScreen = g2Dom.canvas.width < 640 || window.innerWidth < 640;
        if (isMobileScreen) return;

        const trapTypes = [
            { type: "pit", label: "LUBANG" },
            { type: "spikes", label: "DURI" },
            { type: "blade_trap", label: "PERANGKAP" }
        ];
        const chosen = trapTypes[Math.floor(Math.random() * trapTypes.length)];
        const code = generateTrapDigits();
        const canvasW = g2Dom.canvas.width;

        g2State.traps.push({
            id: Date.now() + Math.random(),
            type: chosen.type,
            label: chosen.label,
            code,
            typedIndex: 0,
            x: canvasW + 55,
            width: chosen.type === "pit" ? 54 : 44,
            cleared: false,
            triggeredDamage: false
        });
    }

    // ==========================================
    // SPAWN GEROMBOLAN KELIPATAN 200 POIN (10-14 DETIK, 10-20 HURUF)
    // ==========================================
    function spawnHordeWave() {
        const word = pickGame2Word(10, 20);
        const canvasW = g2Dom.canvas.width;
        const playerX = canvasW * g2State.player.xRatio;
        const leadX = canvasW + 50;
        const travelDuration = randInt(14, 18); // Ubah dari randInt(10, 14) menjadi 14 - 18 detik
        const speed = Math.max(30, (leadX - (playerX + 45)) / travelDuration);

        const members = [];
        const totalMembers = randInt(9, 14);
        for (let i = 0; i < totalMembers; i++) {
            members.push({
                offsetX: (i % 5) * 28 + randInt(0, 14),
                offsetY: Math.floor(i / 5) * -6,
                isBig: i % 3 === 0,
                phase: Math.random() * Math.PI * 2
            });
        }

        g2State.horde = {
            word,
            typedIndex: 0,
            x: leadX,
            speed,
            travelDuration,
            members
        };

        g2Dom.hordePanel.classList.remove("hidden");
        renderHordeWordHTML();
    }

    function renderHordeWordHTML() {
        if (!g2State.horde) return;
        const w = g2State.horde.word;
        const idx = g2State.horde.typedIndex;
        g2Dom.hordeWord.innerHTML =
            `<span class="typed">${escapeHTML(w.slice(0, idx))}</span>` +
            `<span class="untyped">${escapeHTML(w.slice(idx))}</span>`;
    }

    // ==========================================
    // INPUT KETIKAN OTOMATIS (JEBAKAN, GEROMBOLAN, MUSUH)
    // ==========================================
    g2Dom.input.addEventListener("input", () => {
        if (!g2State.isRunning) return;

        const val = g2Dom.input.value;
        if (val.length === 0) {
            resetGame2TypedProgress();
            updateGame2Preview();
            return;
        }

        const cleanLower = val.toLowerCase();

        // 1. Cek apakah input cocok dengan JEBAKAN ANGKA yang aktif
        const activeTrap = g2State.traps.find(t => !t.cleared && !t.triggeredDamage);
        if (activeTrap && /^\d+$/.test(val)) {
            if (activeTrap.code.startsWith(val)) {
                g2Dom.input.classList.remove("input-error");
                activeTrap.typedIndex = val.length;
                updateGame2Preview();

                if (val === activeTrap.code) {
                    completeTrap(activeTrap);
                }
                return;
            } else {
                handleGame2Typo();
                return;
            }
        }

        // 2. Cek apakah GEROMBOLAN (kelipatan 200 poin) sedang aktif
        if (g2State.horde) {
            if (g2State.horde.word.startsWith(cleanLower)) {
                g2Dom.input.classList.remove("input-error");
                g2State.horde.typedIndex = cleanLower.length;
                renderHordeWordHTML();
                updateGame2Preview();

                // Karakter menebas untuk memberi tekanan visual saat mengetik gerombolan
                triggerPlayerAutoSlash(g2State.horde.x, false);

                if (cleanLower === g2State.horde.word) {
                    completeHordeBrutalAttack();
                }
                return;
            } else {
                handleGame2Typo();
                return;
            }
        }

        // 3. Cek BARISAN MUSUH NORMAL (1 musuh = 1 huruf)
        if (g2State.normalWave) {
            const wave = g2State.normalWave;
            if (wave.word.startsWith(cleanLower)) {
                g2Dom.input.classList.remove("input-error");

                // Setiap huruf baru yang terketik langsung mengeksekusi serangan ke musuh huruf tersebut
                while (wave.nextLetterIndex < cleanLower.length) {
                    const targetEnemy = wave.enemies[wave.nextLetterIndex];
                    if (targetEnemy && targetEnemy.alive) {
                        executeAttackOnEnemy(targetEnemy);
                    }
                    wave.nextLetterIndex++;
                }

                updateGame2Preview();

                // Jika seluruh kata musuh selesai diketik
                if (cleanLower === wave.word) {
                    completeNormalWordWave(wave);
                }
                return;
            } else {
                wave.noTypo = false;
                handleGame2Typo();
                return;
            }
        }

        // Jika belum ada target di layar
        g2Dom.input.value = "";
    });

    function resetGame2TypedProgress() {
        g2State.traps.forEach(t => {
            if (!t.cleared) t.typedIndex = 0;
        });
        if (g2State.horde) {
            g2State.horde.typedIndex = 0;
            renderHordeWordHTML();
        }
    }

    function handleGame2Typo() {
        g2State.typoCount++;
        g2State.combo = 0;
        g2Dom.input.classList.add("input-error");
        g2Dom.input.value = g2Dom.input.value.slice(0, -1);
        updateGame2HUD();
        updateGame2Preview();
        setTimeout(() => g2Dom.input.classList.remove("input-error"), 200);
    }

    // ==========================================
    // EKSEKUSI AKSI STICKMAN OTOMATIS & POIN
    // ==========================================
    function triggerPlayerAutoSlash(targetX, isBrutal = false) {
        const canvasW = g2Dom.canvas.width;
        const playerX = canvasW * g2State.player.xRatio;
        const dist = targetX - playerX;
        const isFar = dist > 140;

        // Berganti-ganti elemen / jumlah pedang secara dinamis agar terasa hidup
        if (Math.random() < 0.22) {
            g2State.player.swordCount = g2State.player.swordCount === 1 ? 2 : 1;
            g2State.player.element = G2_SWORD_ELEMENTS[Math.floor(Math.random() * G2_SWORD_ELEMENTS.length)];
            updateGame2WeaponAndTerrainUI();
        }

        g2State.player.attackAnimTimer = 0.26;
        g2State.player.attackStyle = isBrutal ? "brutal" : (isFar ? "ranged" : "slash");

        // Lemparan tebasan (tidak bisa dihancurkan serangan musuh)
        const slashCount = g2State.player.swordCount;
        for (let s = 0; s < slashCount; s++) {
            g2State.playerSlashes.push({
                x: playerX + 34,
                yOffset: -26 - s * 16,
                targetX: Math.max(playerX + 60, targetX),
                speed: isFar ? 780 : 620,
                element: g2State.player.element,
                size: isBrutal ? 34 : (isFar ? 22 : 26),
                life: 0.75
            });
        }
    }

    function executeAttackOnEnemy(enemy) {
        enemy.alive = false;
        triggerPlayerAutoSlash(enemy.x, false);
        spawnCanvasParticles(enemy.x, getGroundY(enemy.x) - 26, g2State.player.element.color, 14);

        // Poin per huruf benar: 2-5 poin
        const pts = randInt(2, 5);
        addGame2Score(pts);
    }

    function completeNormalWordWave(wave) {
        // Bonus +5 poin jika kata selesai tanpa typo
        if (wave.noTypo) {
            addGame2Score(5);
        }
        g2State.normalWave = null;
        g2Dom.input.value = "";
        g2State.nextWaveCooldown = 0.45;
        updateGame2Preview();
    }

    function completeTrap(trap) {
        trap.cleared = true;
        g2Dom.input.value = "";

        // Karakter stickman melompat otomatis melewati lubang / duri
        g2State.player.isJumping = true;
        g2State.player.jumpVel = -410;

        spawnCanvasParticles(trap.x, getGroundY(trap.x) - 10, "#22c55e", 14);
        addGame2Score(randInt(3, 7));
        updateGame2Preview();
    }

    function completeHordeBrutalAttack() {
        const horde = g2State.horde;
        if (!horde) return;

        const canvasW = g2Dom.canvas.width;
        const playerX = canvasW * g2State.player.xRatio;

        // Serangan Brutal: Tebasan besar beruntun, mata laser, hujan api, hantaman petir
        g2State.player.swordCount = 2;
        g2State.player.attackAnimTimer = 0.75;
        g2State.player.attackStyle = "brutal";

        g2State.brutalEffects.push({
            startX: playerX + 26,
            endX: horde.x + 90,
            timer: 0.85,
            maxTimer: 0.85
        });

        horde.members.forEach(m => {
            const mx = horde.x + m.offsetX;
            const my = getGroundY(mx) - 24;
            spawnCanvasParticles(mx, my, "#f97316", 12);
            spawnCanvasParticles(mx, my, "#38bdf8", 10);
        });

        const bonusPts = horde.word.length * 3 + 20;
        g2State.horde = null;
        g2Dom.hordePanel.classList.add("hidden");
        g2Dom.input.value = "";

        /*Karena di Game 2 teks gerombolan dibuat dengan panjang 10 sampai 20 huruf (pickGame2Word(10, 20)),
         perhitungannya menjadi:
         10 huruf (minimum): (10 × 3) + 20 = 50 poin
         15 huruf (tengah): (15 × 3) + 20 = 140 poin
         20 huruf (maksimum): (20 × 3) + 20 = 180 poin */

        addGame2Score(bonusPts);
        updateGame2Preview();
    }

    function addGame2Score(points) {
        g2State.score += points;

        // Cek Combo setiap mencapai 170 poin (mengikuti pola kenaikan Game 1)
        while (g2State.score >= g2State.nextBonusThreshold) {
            g2State.combo++;
            g2State.comboEarnedCount++;
            if (g2State.combo > g2State.maxCombo) {
                g2State.maxCombo = g2State.combo;
            }

            // Hancurkan musuh yang sedang terlihat untuk memberi ruang napas
            shatterVisibleNormalEnemies();
            showGame2ComboPopup(`${g2State.combo}x COMBO!`);

            g2State.nextBonusThreshold += g2State.nextComboThresholdIncrease;
            g2State.nextComboThresholdIncrease += 50;

            // Nyawa bertambah +1 setiap 2 kali combo (maksimal 5)
            if (g2State.combo > 0 && g2State.combo % 2 === 0) {
                if (g2State.lives < 5) {
                    g2State.lives++;
                }
                g2Dom.bonusBanner.classList.add("show");
                setTimeout(() => {
                    g2Dom.bonusBanner.classList.remove("show");
                }, 2200);
            }
        }

        // Cek Momen Gerombolan setiap kelipatan 200 poin (200, 400, 600, dst.)
        if (g2State.score >= g2State.nextHordeMilestone) {
            while (g2State.score >= g2State.nextHordeMilestone) {
                g2State.nextHordeMilestone += 200;
            }
            if (!g2State.horde) {
                spawnHordeWave();
            }
        }

        updateGame2HUD();
    }

    function shatterVisibleNormalEnemies() {
        if (!g2State.normalWave) return;
        g2State.normalWave.enemies.forEach(en => {
            if (en.alive) {
                en.alive = false;
                spawnCanvasParticles(en.x, getGroundY(en.x) - 24, "#fbbf24", 12);
            }
        });
        g2State.normalWave = null;
        g2Dom.input.value = "";
        g2State.nextWaveCooldown = 0.8;
        updateGame2Preview();
    }

    // ==========================================
    // KERUSAKAN DARAH & NYAWA PECAH
    // ==========================================
    function damagePlayerHP(amount) {
        g2State.hp = Math.max(0, g2State.hp - amount);
        g2State.player.hurtFlash = 0.25;
        g2State.combo = 0;

        if (g2State.hp <= 0) {
            loseOneLife();
        }
        updateGame2HUD();
    }

    function loseOneLife() {
        g2State.lives--;
        g2State.lifeLostCount++;
        g2State.combo = 0;
        g2State.player.hurtFlash = 0.4;

        const playerX = g2Dom.canvas.width * g2State.player.xRatio;
        spawnCanvasParticles(playerX, getGroundY(playerX) - 30, "#f43f5e", 22);

        if (g2State.lives <= 0) {
            g2State.hp = 0;
            updateGame2HUD();
            finishGame2(false, "Nyawa Habis");
            return;
        }

        // Darah kembali penuh 100 setelah 1 nyawa pecah
        g2State.hp = 100;
        updateGame2HUD();
    }

    // ==========================================
    // UPDATE LOOP UTAMA GAME 2
    // ==========================================
    function game2Loop(now) {
        if (!g2State.isRunning) return;

        const dt = Math.min(0.05, (now - g2State.lastFrameTime) / 1000);
        g2State.lastFrameTime = now;

        updateGame2Simulation(dt, now);
        renderGame2Canvas();

        if (g2State.isRunning) {
            g2State.rafId = requestAnimationFrame(game2Loop);
        }
    }

    function updateGame2Simulation(dt, now) {
        // 1. Update Timer Mode Berwaktu
        if (g2State.durationSetting !== "unlimited") {
            g2State.remainingTime -= dt;
            if (g2State.remainingTime <= 0) {
                g2State.remainingTime = 0;
                updateGame2HUD();
                finishGame2(true, "Waktu Habis");
                return;
            }
        }

        const canvasW = g2Dom.canvas.width;
        const playerX = canvasW * g2State.player.xRatio;

        // 2. Rotasi Medan Bertingkat (Tangga, Tanjakan, Lubang, Duri)
        g2State.scrollOffset += 95 * dt;
        g2State.terrainTimer += dt;
        if (g2State.terrainTimer >= 9.0) {
            g2State.terrainTimer = 0;
            g2State.terrainIndex = (g2State.terrainIndex + 1) % G2_TERRAIN_SEQUENCE.length;
            updateGame2WeaponAndTerrainUI();
        }

        // 3. Animasi Stickman Pemain & Lompatan Otomatis
        g2State.player.runCycle += dt * 10;
        if (g2State.player.attackAnimTimer > 0) {
            g2State.player.attackAnimTimer = Math.max(0, g2State.player.attackAnimTimer - dt);
        }
        if (g2State.player.hurtFlash > 0) {
            g2State.player.hurtFlash = Math.max(0, g2State.player.hurtFlash - dt);
        }
        if (g2State.player.isJumping) {
            g2State.player.yOffset += g2State.player.jumpVel * dt;
            g2State.player.jumpVel += 1150 * dt;
            if (g2State.player.yOffset >= 0) {
                g2State.player.yOffset = 0;
                g2State.player.jumpVel = 0;
                g2State.player.isJumping = false;
            }
        }

        // 4. Spawn Gelombang Musuh Normal & Jebakan
        if (!g2State.normalWave) {
            g2State.nextWaveCooldown -= dt;
            if (g2State.nextWaveCooldown <= 0) {
                spawnNormalEnemyWave();
            }
        }

        g2State.nextTrapCooldown -= dt;
        if (g2State.nextTrapCooldown <= 0) {
            spawnTerrainTrap();
            g2State.nextTrapCooldown = randInt(6, 9);
        }

        // 5. Update Jebakan Medan
        const trapSpeed = 125;
        for (let i = g2State.traps.length - 1; i >= 0; i--) {
            const trap = g2State.traps[i];
            trap.x -= trapSpeed * dt;

            // Jika belum diketik angkanya dan menabrak karakter pemain
            if (!trap.cleared && !trap.triggeredDamage && trap.x <= playerX + 18) {
                trap.triggeredDamage = true;
                g2Dom.input.value = "";
                damagePlayerHP(10);
                if (!g2State.isRunning) return;
                updateGame2Preview();
            }

            if (trap.x < -90) {
                g2State.traps.splice(i, 1);
            }
        }

        // 6. Update Barisan Musuh Normal (1 musuh = 1 huruf)
        if (g2State.normalWave) {
            const wave = g2State.normalWave;
            let anyAlive = false;

            for (let i = 0; i < wave.enemies.length; i++) {
                const en = wave.enemies[i];
                if (!en.alive) continue;
                anyAlive = true;

                en.walkPhase += dt * 8;
                const stopX = playerX + 36 + (i - wave.nextLetterIndex) * 14;

                if (en.x > stopX) {
                    en.x -= en.speed * dt;
                } else {
                    // Musuh sudah dekat dengan karakter -> menyerang jarak dekat
                    en.meleeCooldown -= dt;
                    if (en.meleeCooldown <= 0) {
                        en.meleeCooldown = 1.45;
                        const dmg = en.isBig ? 10 : 5;
                        damagePlayerHP(dmg);
                        if (!g2State.isRunning) return;
                    }
                }

                // Musuh penembak menembak setelah detik ke-2 kemunculan
                const aliveSec = (now - en.spawnTimestamp) / 1000;
                if (en.isShooter && !en.hasShot && aliveSec >= 2.0 && en.x > playerX + 90) {
                    en.hasShot = true;
                    g2State.enemyProjectiles.push({
                        x: en.x - 14,
                        yOffset: en.isBig ? -34 : -24,
                        speed: 250,
                        type: en.attackType,
                        damage: en.isBig ? 10 : 5
                    });
                }
            }

            if (!anyAlive) {
                g2State.normalWave = null;
                g2Dom.input.value = "";
                g2State.nextWaveCooldown = 0.5;
                updateGame2Preview();
            }
        }

        // 7. Update Gerombolan Kelipatan 200 Poin
        if (g2State.horde) {
            const horde = g2State.horde;
            horde.x -= horde.speed * dt;
            horde.members.forEach(m => {
                m.phase += dt * 9;
            });

            // Jika terlambat mengetik hingga gerombolan menyentuh karakter -> langsung hangus 1 nyawa
            if (horde.x <= playerX + 34) {
                g2State.horde = null;
                g2Dom.hordePanel.classList.add("hidden");
                g2Dom.input.value = "";
                loseOneLife();
                if (!g2State.isRunning) return;
                updateGame2Preview();
            }
        }

        // 8. Update Tebasan Pemain (Tak Terhancurkan) & Proyektil Musuh (Hancur saat tabrakan)
        for (let i = g2State.playerSlashes.length - 1; i >= 0; i--) {
            const sl = g2State.playerSlashes[i];
            sl.x += sl.speed * dt;
            sl.life -= dt;
            if (sl.x >= sl.targetX || sl.life <= 0) {
                g2State.playerSlashes.splice(i, 1);
            }
        }

        for (let i = g2State.enemyProjectiles.length - 1; i >= 0; i--) {
            const proj = g2State.enemyProjectiles[i];
            proj.x -= proj.speed * dt;

            // Cek tabrakan dengan tebasan pedang pemain -> proyektil musuh hancur!
            const intercepted = g2State.playerSlashes.some(sl => Math.abs(sl.x - proj.x) < 34);
            if (intercepted) {
                spawnCanvasParticles(proj.x, getGroundY(proj.x) + proj.yOffset, "#38bdf8", 10);
                g2State.enemyProjectiles.splice(i, 1);
                continue;
            }

            // Cek mengenai karakter pemain
            if (proj.x <= playerX + 16) {
                spawnCanvasParticles(playerX + 10, getGroundY(playerX) + proj.yOffset, "#ef4444", 10);
                g2State.enemyProjectiles.splice(i, 1);
                damagePlayerHP(proj.damage);
                if (!g2State.isRunning) return;
            }
        }

        // 9. Update Partikel & Efek Serangan Brutal
        for (let i = g2State.particles.length - 1; i >= 0; i--) {
            const p = g2State.particles[i];
            p.x += p.vx * dt;
            p.y += p.vy * dt;
            p.vy += 320 * dt;
            p.life -= dt;
            if (p.life <= 0) g2State.particles.splice(i, 1);
        }

        for (let i = g2State.brutalEffects.length - 1; i >= 0; i--) {
            g2State.brutalEffects[i].timer -= dt;
            if (g2State.brutalEffects[i].timer <= 0) {
                g2State.brutalEffects.splice(i, 1);
            }
        }

        updateGame2HUD();
    }

    // ==========================================
    // RENDER VISUAL CANVAS (MEDAN BERTINGKAT & STICKMAN)
    // ==========================================
    function getGroundY(x) {
        const h = g2Dom.canvas.height;
        const baseY = h * 0.74;
        const terrain = G2_TERRAIN_SEQUENCE[g2State.terrainIndex];
        const playerX = g2Dom.canvas.width * g2State.player.xRatio;
        const relX = x - playerX;

        if (terrain.id === "stairs_up") {
            const step = Math.floor(Math.max(0, relX) / 55) * 14;
            return Math.max(h * 0.42, baseY - step);
        }
        if (terrain.id === "stairs_down") {
            const step = Math.floor(Math.max(0, relX) / 55) * 12;
            return Math.min(h * 0.86, baseY + step * 0.7);
        }
        if (terrain.id === "incline") {
            return Math.max(h * 0.42, baseY - Math.max(0, relX) * 0.22);
        }
        return baseY;
    }

    function renderGame2Canvas() {
        const w = g2Dom.canvas.width;
        const h = g2Dom.canvas.height;
        g2Ctx.clearRect(0, 0, w, h);

        // Gambar Latar Medan Bertingkat (Tanah, Tangga, Tanjakan)
        drawTerrain(w, h);

        // Gambar Jebakan (Lubang, Duri, Perangkap) + Angka 1-3 Digit
        g2State.traps.forEach(trap => drawTrap(trap));

        // Gambar Karakter Stickman Utama
        const playerX = w * g2State.player.xRatio;
        const playerGroundY = getGroundY(playerX) + g2State.player.yOffset;
        drawPlayerStickman(playerX, playerGroundY);

        // Gambar Musuh Normal (1 Musuh = 1 Huruf di Atas Kepala)
        if (g2State.normalWave) {
            const wave = g2State.normalWave;
            wave.enemies.forEach((en, idx) => {
                if (!en.alive) return;
                const ey = getGroundY(en.x);
                const isNextTarget = idx === wave.nextLetterIndex;
                drawEnemyStickman(en.x, ey, en.isBig, en.letter, isNextTarget, en.isShooter, en.walkPhase);
            });
        }

        // Gambar Gerombolan Kelipatan 200 Poin (Tanpa Huruf di Atas Kepala)
        if (g2State.horde) {
            g2State.horde.members.forEach(m => {
                const mx = g2State.horde.x + m.offsetX;
                const my = getGroundY(mx) + m.offsetY;
                drawEnemyStickman(mx, my, m.isBig, null, false, false, m.phase);
            });
        }

        // Gambar Lemparan Tebasan Pemain
        g2State.playerSlashes.forEach(sl => drawPlayerSlash(sl));

        // Gambar Proyektil Serangan Musuh
        g2State.enemyProjectiles.forEach(proj => drawEnemyProjectile(proj));

        // Gambar Efek Serangan Brutal (Mata Laser, Hujan Api, Petir, Tebasan Raksasa)
        g2State.brutalEffects.forEach(eff => drawBrutalEffect(eff));

        // Gambar Partikel Ledakan
        g2State.particles.forEach(p => {
            g2Ctx.save();
            g2Ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
            g2Ctx.fillStyle = p.color;
            g2Ctx.beginPath();
            g2Ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            g2Ctx.fill();
            g2Ctx.restore();
        });
    }

    function drawTerrain(w, h) {
        g2Ctx.save();
        g2Ctx.beginPath();
        g2Ctx.moveTo(0, h);
        for (let x = 0; x <= w; x += 20) {
            g2Ctx.lineTo(x, getGroundY(x));
        }
        g2Ctx.lineTo(w, h);
        g2Ctx.closePath();

        const grad = g2Ctx.createLinearGradient(0, h * 0.45, 0, h);
        grad.addColorStop(0, "#1e293b");
        grad.addColorStop(1, "#090f1d");
        g2Ctx.fillStyle = grad;
        g2Ctx.fill();

        // Garis permukaan medan
        g2Ctx.beginPath();
        for (let x = 0; x <= w; x += 20) {
            const gy = getGroundY(x);
            if (x === 0) g2Ctx.moveTo(x, gy);
            else g2Ctx.lineTo(x, gy);
        }
        g2Ctx.strokeStyle = "#38bdf8";
        g2Ctx.lineWidth = 3;
        g2Ctx.stroke();
        g2Ctx.restore();
    }

    function drawTrap(trap) {
        if (trap.cleared) return;
        const gy = getGroundY(trap.x);
        g2Ctx.save();

        if (trap.type === "pit") {
            // Lubang jurang gelap
            g2Ctx.fillStyle = "#030712";
            g2Ctx.fillRect(trap.x - trap.width / 2, gy - 2, trap.width, 65);
            g2Ctx.strokeStyle = "#f43f5e";
            g2Ctx.lineWidth = 2;
            g2Ctx.strokeRect(trap.x - trap.width / 2, gy - 2, trap.width, 65);
        } else {
            // Duri-duri tajam
            g2Ctx.fillStyle = "#f43f5e";
            const spikes = 4;
            const step = trap.width / spikes;
            for (let i = 0; i < spikes; i++) {
                const sx = trap.x - trap.width / 2 + i * step;
                g2Ctx.beginPath();
                g2Ctx.moveTo(sx, gy);
                g2Ctx.lineTo(sx + step / 2, gy - 20);
                g2Ctx.lineTo(sx + step, gy);
                g2Ctx.closePath();
                g2Ctx.fill();
            }
        }

        // Kotak Angka 1-3 Digit di atas jebakan
        const boxW = 48;
        const boxH = 26;
        const bx = trap.x - boxW / 2;
        const by = gy - 58;

        g2Ctx.fillStyle = "rgba(15, 23, 42, 0.94)";
        g2Ctx.strokeStyle = "#facc15";
        g2Ctx.lineWidth = 2;
        g2Ctx.beginPath();
        g2Ctx.roundRect(bx, by, boxW, boxH, 6);
        g2Ctx.fill();
        g2Ctx.stroke();

        g2Ctx.font = "900 14px 'Segoe UI', sans-serif";
        g2Ctx.textAlign = "center";
        g2Ctx.textBaseline = "middle";
        g2Ctx.fillStyle = "#fde047";
        g2Ctx.fillText(trap.code, trap.x, by + boxH / 2);

        g2Ctx.restore();
    }

    function drawPlayerStickman(x, groundY) {
        const p = g2State.player;
        const swing = Math.sin(p.runCycle) * 8;
        const isAttacking = p.attackAnimTimer > 0;

        g2Ctx.save();
        g2Ctx.strokeStyle = p.hurtFlash > 0 ? "#f43f5e" : "#f8fafc";
        g2Ctx.lineWidth = 3.5;
        g2Ctx.lineCap = "round";

        // Kepala
        g2Ctx.beginPath();
        g2Ctx.arc(x, groundY - 46, 9, 0, Math.PI * 2);
        g2Ctx.stroke();

        // Ikat kepala pendekar
        g2Ctx.strokeStyle = "#38bdf8";
        g2Ctx.beginPath();
        g2Ctx.moveTo(x - 9, groundY - 49);
        g2Ctx.lineTo(x + 9, groundY - 49);
        g2Ctx.stroke();

        // Badan
        g2Ctx.strokeStyle = p.hurtFlash > 0 ? "#f43f5e" : "#f8fafc";
        g2Ctx.beginPath();
        g2Ctx.moveTo(x, groundY - 37);
        g2Ctx.lineTo(x, groundY - 18);
        g2Ctx.stroke();

        // Kaki berlari otomatis
        g2Ctx.beginPath();
        g2Ctx.moveTo(x, groundY - 18);
        g2Ctx.lineTo(x - 8 + swing, groundY);
        g2Ctx.moveTo(x, groundY - 18);
        g2Ctx.lineTo(x + 8 - swing, groundY);
        g2Ctx.stroke();

        // Tangan & Pedang (1 atau 2 pedang)
        const armAngle = isAttacking ? -0.35 : 0.35;
        const handX = x + Math.cos(armAngle) * 16;
        const handY = groundY - 32 + Math.sin(armAngle) * 14;

        g2Ctx.beginPath();
        g2Ctx.moveTo(x, groundY - 33);
        g2Ctx.lineTo(handX, handY);
        g2Ctx.stroke();

        // Pedang Utama
        g2Ctx.strokeStyle = p.element.glow;
        g2Ctx.lineWidth = 3.5;
        g2Ctx.beginPath();
        g2Ctx.moveTo(handX, handY);
        g2Ctx.lineTo(handX + (isAttacking ? 30 : 20), handY - (isAttacking ? 8 : 22));
        g2Ctx.stroke();

        // Pedang Kedua (jika 2 pedang aktif)
        if (p.swordCount === 2) {
            const hand2X = x - 12;
            const hand2Y = groundY - 30;
            g2Ctx.strokeStyle = "#f8fafc";
            g2Ctx.beginPath();
            g2Ctx.moveTo(x, groundY - 33);
            g2Ctx.lineTo(hand2X, hand2Y);
            g2Ctx.stroke();

            g2Ctx.strokeStyle = p.element.color === "#0f172a" ? "#cbd5e1" : p.element.color;
            g2Ctx.beginPath();
            g2Ctx.moveTo(hand2X, hand2Y);
            g2Ctx.lineTo(hand2X + (isAttacking ? 28 : -16), hand2Y - (isAttacking ? 20 : 18));
            g2Ctx.stroke();
        }

        g2Ctx.restore();
    }

    function drawEnemyStickman(x, groundY, isBig, letter, isNextTarget, isShooter, walkPhase) {
        const scale = isBig ? 1.42 : 0.95;
        const headR = 8 * scale;
        const bodyTop = groundY - 34 * scale;
        const hipY = groundY - 16 * scale;
        const step = Math.sin(walkPhase) * 6 * scale;

        g2Ctx.save();
        g2Ctx.strokeStyle = isBig ? "#fb7185" : "#cbd5e1";
        g2Ctx.lineWidth = isBig ? 4 : 2.8;
        g2Ctx.lineCap = "round";

        // Kepala
        g2Ctx.beginPath();
        g2Ctx.arc(x, bodyTop - headR, headR, 0, Math.PI * 2);
        g2Ctx.stroke();

        // Badan
        g2Ctx.beginPath();
        g2Ctx.moveTo(x, bodyTop);
        g2Ctx.lineTo(x, hipY);
        g2Ctx.stroke();

        // Kaki
        g2Ctx.beginPath();
        g2Ctx.moveTo(x, hipY);
        g2Ctx.lineTo(x - 6 * scale + step, groundY);
        g2Ctx.moveTo(x, hipY);
        g2Ctx.lineTo(x + 6 * scale - step, groundY);
        g2Ctx.stroke();

        // Tangan & Senjata Musuh
        g2Ctx.beginPath();
        g2Ctx.moveTo(x, bodyTop + 5 * scale);
        g2Ctx.lineTo(x - 13 * scale, bodyTop + 10 * scale);
        g2Ctx.stroke();

        if (isShooter) {
            g2Ctx.strokeStyle = "#facc15";
            g2Ctx.beginPath();
            g2Ctx.moveTo(x - 13 * scale, bodyTop + 10 * scale);
            g2Ctx.lineTo(x - 24 * scale, bodyTop + 8 * scale);
            g2Ctx.stroke();
        }

        // Huruf di atas kepala (hanya untuk musuh normal, TIDAK untuk gerombolan)
        if (letter !== null) {
            const boxSize = 26;
            const bx = x - boxSize / 2;
            const by = bodyTop - headR * 2 - 34;

            g2Ctx.fillStyle = isNextTarget ? "rgba(34, 197, 94, 0.92)" : "rgba(15, 23, 42, 0.9)";
            g2Ctx.strokeStyle = isNextTarget ? "#ffffff" : "#38bdf8";
            g2Ctx.lineWidth = 2;
            g2Ctx.beginPath();
            g2Ctx.roundRect(bx, by, boxSize, boxSize, 6);
            g2Ctx.fill();
            g2Ctx.stroke();

            g2Ctx.font = "900 15px 'Segoe UI', sans-serif";
            g2Ctx.textAlign = "center";
            g2Ctx.textBaseline = "middle";
            g2Ctx.fillStyle = isNextTarget ? "#052e16" : "#f8fafc";
            g2Ctx.fillText(letter.toUpperCase(), x, by + boxSize / 2);
        }

        g2Ctx.restore();
    }

    function drawPlayerSlash(sl) {
        const gy = getGroundY(sl.x) + sl.yOffset;
        g2Ctx.save();
        g2Ctx.strokeStyle = sl.element.color;
        g2Ctx.shadowColor = sl.element.glow;
        g2Ctx.shadowBlur = 14;
        g2Ctx.lineWidth = 5;

        g2Ctx.beginPath();
        g2Ctx.arc(sl.x - 10, gy, sl.size, -Math.PI * 0.42, Math.PI * 0.42);
        g2Ctx.stroke();

        g2Ctx.strokeStyle = sl.element.glow;
        g2Ctx.lineWidth = 2;
        g2Ctx.beginPath();
        g2Ctx.arc(sl.x - 6, gy, sl.size * 0.85, -Math.PI * 0.36, Math.PI * 0.36);
        g2Ctx.stroke();
        g2Ctx.restore();
    }

    function drawEnemyProjectile(proj) {
        const py = getGroundY(proj.x) + proj.yOffset;
        g2Ctx.save();

        if (proj.type === "fire_magic") {
            g2Ctx.fillStyle = "#f97316";
            g2Ctx.beginPath();
            g2Ctx.arc(proj.x, py, 7, 0, Math.PI * 2);
            g2Ctx.fill();
        } else if (proj.type === "ice_magic") {
            g2Ctx.fillStyle = "#38bdf8";
            g2Ctx.beginPath();
            g2Ctx.arc(proj.x, py, 7, 0, Math.PI * 2);
            g2Ctx.fill();
        } else if (proj.type === "spear" || proj.type === "arrow") {
            g2Ctx.strokeStyle = "#fde047";
            g2Ctx.lineWidth = 3;
            g2Ctx.beginPath();
            g2Ctx.moveTo(proj.x - 12, py);
            g2Ctx.lineTo(proj.x + 12, py);
            g2Ctx.stroke();
        } else {
            // Peluru senjata api
            g2Ctx.fillStyle = "#f43f5e";
            g2Ctx.fillRect(proj.x - 6, py - 2.5, 12, 5);
        }

        g2Ctx.restore();
    }

    function drawBrutalEffect(eff) {
        const alpha = Math.max(0, eff.timer / eff.maxTimer);
        const startY = getGroundY(eff.startX) - 46;
        const endY = getGroundY(eff.endX) - 24;

        g2Ctx.save();
        g2Ctx.globalAlpha = alpha;

        // 1. Mata Laser Merah-Biru
        g2Ctx.strokeStyle = "#f43f5e";
        g2Ctx.lineWidth = 7;
        g2Ctx.beginPath();
        g2Ctx.moveTo(eff.startX, startY);
        g2Ctx.lineTo(eff.endX, endY);
        g2Ctx.stroke();

        // 2. Hantaman Petir dari Langit
        g2Ctx.strokeStyle = "#fde047";
        g2Ctx.lineWidth = 4;
        for (let b = 0; b < 3; b++) {
            const bx = eff.startX + (eff.endX - eff.startX) * ((b + 1) / 3.5);
            g2Ctx.beginPath();
            g2Ctx.moveTo(bx - 15, 0);
            g2Ctx.lineTo(bx + 12, endY * 0.45);
            g2Ctx.lineTo(bx - 10, endY * 0.7);
            g2Ctx.lineTo(bx + 8, endY);
            g2Ctx.stroke();
        }

        // 3. Hujan Api & Tebasan Raksasa
        for (let f = 0; f < 6; f++) {
            const fx = eff.startX + ((eff.endX - eff.startX) / 6) * f;
            const fy = endY - (1 - alpha) * 80 - f * 18;
            g2Ctx.fillStyle = f % 2 === 0 ? "#f97316" : "#38bdf8";
            g2Ctx.beginPath();
            g2Ctx.arc(fx, Math.max(20, fy), 11, 0, Math.PI * 2);
            g2Ctx.fill();
        }

        g2Ctx.restore();
    }

    function spawnCanvasParticles(x, y, color, count = 12) {
        for (let i = 0; i < count; i++) {
            const angle = Math.random() * Math.PI * 2;
            const speed = randInt(50, 190);
            const maxLife = 0.45 + Math.random() * 0.25;
            g2State.particles.push({
                x,
                y,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed - 60,
                color,
                size: randInt(3, 6),
                life: maxLife,
                maxLife
            });
        }
    }

    // ==========================================
    // HUD, PREVIEW & POPUP COMBO GAME 2
    // ==========================================
    function updateGame2HUD() {
        g2Dom.lives.textContent =
            "❤️".repeat(Math.max(0, g2State.lives)) +
            "🖤".repeat(Math.max(0, 5 - g2State.lives));

        g2Dom.hpText.textContent = g2State.hp;
        g2Dom.hpBar.style.width = `${Math.max(0, Math.min(100, g2State.hp))}%`;
        g2Dom.score.textContent = g2State.score;
        g2Dom.combo.textContent = `${g2State.combo}x`;

        if (g2State.durationSetting === "unlimited") {
            g2Dom.time.textContent = "∞";
        } else {
            g2Dom.time.textContent = `${Math.ceil(g2State.remainingTime)}d`;
        }
    }

    function updateGame2WeaponAndTerrainUI() {
        const terrain = G2_TERRAIN_SEQUENCE[g2State.terrainIndex];
        g2Dom.weaponBadge.textContent =
            `⚔️ ${g2State.player.swordCount} Pedang • ${g2State.player.element.label}`;
        g2Dom.terrainBadge.textContent = `Medan: ${terrain.name}`;
    }

    function updateGame2Preview() {
        const activeTrap = g2State.traps.find(t => !t.cleared && !t.triggeredDamage);

        if (g2State.horde) {
            const w = g2State.horde.word;
            const idx = g2State.horde.typedIndex;
            g2Dom.preview.innerHTML =
                `<span class="trap-tag">[GEROMBOLAN]</span> ` +
                `<span class="typed">${escapeHTML(w.slice(0, idx))}</span>` +
                `<span class="untyped">${escapeHTML(w.slice(idx))}</span>`;
            return;
        }

        if (activeTrap) {
            const c = activeTrap.code;
            const idx = activeTrap.typedIndex;
            g2Dom.preview.innerHTML =
                `<span class="trap-tag">[${activeTrap.label}] Ketik Angka: </span>` +
                `<span class="typed">${escapeHTML(c.slice(0, idx))}</span>` +
                `<span class="untyped">${escapeHTML(c.slice(idx))}</span>`;
            return;
        }

        if (g2State.normalWave) {
            const w = g2State.normalWave.word;
            const idx = g2State.normalWave.nextLetterIndex;
            g2Dom.preview.innerHTML =
                `Musuh (${w.length} huruf): ` +
                `<span class="typed">${escapeHTML(w.slice(0, idx))}</span>` +
                `<span class="untyped">${escapeHTML(w.slice(idx))}</span>`;
            return;
        }

        g2Dom.preview.textContent = "Menunggu musuh atau jebakan berikutnya...";
    }

    function showGame2ComboPopup(text) {
        g2Dom.comboPopup.textContent = text;
        g2Dom.comboPopup.classList.remove("show");
        void g2Dom.comboPopup.offsetWidth;
        g2Dom.comboPopup.classList.add("show");
    }

    // ==========================================
    // PENYELESAIAN GAME 2, GRADE, HISTORI & WALLET
    // ==========================================
    function calculateGame2Grade(score, isCompleted) {
        if (!isCompleted && g2State.lives <= 0) {
            return { code: "LOSE", cssClass: "grade-lose" };
        }
        if (g2State.durationSetting === "unlimited") {
            return score >= 400
                ? { code: "A+", cssClass: "grade-aplus" }
                : { code: "UNLIMITED", cssClass: "grade-unlim" };
        }
        const dur = Number(g2State.durationSetting);
        const benchmark = dur * 5;
        if (score >= benchmark * 1.25) return { code: "A+", cssClass: "grade-aplus" };
        if (score >= benchmark) return { code: "A", cssClass: "grade-a" };
        if (score >= benchmark * 0.7) return { code: "B", cssClass: "grade-b" };
        return { code: "D/C", cssClass: "grade-dc" };
    }

    function finishGame2(isWin, reasonLabel) {
        if (!g2State.isRunning) return;
        stopGame2Loop();
        g2Dom.hordePanel.classList.add("hidden");

        const elapsedMs = performance.now() - g2State.startTime;
        const gradeInfo = calculateGame2Grade(g2State.score, isWin);

        // Tambahkan skor akhir ke saldo wallet pemain
        let pointsEarned = 0;
        if (!g2State.walletSettled) {
            pointsEarned = g2State.score;
            walletPoints += pointsEarned;
            saveWalletPoints();
            updateWalletDisplay();
            g2State.walletSettled = true;
        }

        const modeLabel = g2State.durationSetting === "unlimited"
            ? "Unlimited"
            : `${g2State.durationSetting}d`;

        // Simpan ke papan rekor utama (typo_games_records_v1)
        const entry = {
            id: Date.now() + Math.random(),
            score: g2State.score,
            difficulty: "game 2",
            category: "stickman",
            targetScore: modeLabel,
            grade: gradeInfo.code,
            cssClass: gradeInfo.cssClass,
            isWin,
            typoCount: g2State.typoCount,
            lifeLostCount: g2State.lifeLostCount,
            comboEarnedCount: g2State.comboEarnedCount,
            durationStr: formatDuration(elapsedMs),
            dateTime: formatDateTime(new Date()),
            entryFee: g2State.entryFee,
            pointsEarned
        };

        const records = getRecords();
        records.unshift(entry);
        if (records.length > 50) records.length = 50;
        saveRecords(records);

        // Tampilkan Modal Hasil Akhir Game 2
        const resTitle = document.getElementById("game2-result-title");
        const resSub = document.getElementById("game2-result-subtitle");
        const resGrade = document.getElementById("game2-res-grade");

        if (isWin) {
            g2Dom.resultCard.classList.remove("lose-modal");
            g2Dom.resultCard.classList.add("win-modal");
            resTitle.textContent = "WAKTU SELESAI!";
            resSub.textContent = `${reasonLabel} • +${pointsEarned.toLocaleString("id-ID")} Poin masuk ke saldo!`;
        } else {
            g2Dom.resultCard.classList.remove("win-modal");
            g2Dom.resultCard.classList.add("lose-modal");
            resTitle.textContent = "GAME OVER";
            resSub.textContent = `${reasonLabel} • +${pointsEarned.toLocaleString("id-ID")} Poin masuk ke saldo!`;
        }

        document.getElementById("game2-res-mode").textContent =
            g2State.durationSetting === "unlimited" ? "Unlimited" : `${g2State.durationSetting} Detik`;
        document.getElementById("game2-res-score").textContent = g2State.score;
        resGrade.textContent = gradeInfo.code;
        resGrade.className = `grade-pill ${gradeInfo.cssClass}`;
        document.getElementById("game2-res-maxcombo").textContent = `${g2State.maxCombo}x`;
        document.getElementById("game2-res-combo-earned").textContent = g2State.comboEarnedCount;
        document.getElementById("game2-res-typo").textContent = g2State.typoCount;
        document.getElementById("game2-res-lifelost").textContent = g2State.lifeLostCount;
        document.getElementById("game2-res-duration").textContent = entry.durationStr;

        g2Dom.resultModal.classList.remove("hidden");
    }
})();