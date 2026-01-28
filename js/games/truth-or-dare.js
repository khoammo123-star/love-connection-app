/* ============================================
   TRUTH OR DARE GAME
   ============================================ */

const TruthOrDareGame = {
    currentPlayer: 1,
    currentCategory: 'romantic',
    currentType: 'truth', // or 'dare'
    usedQuestions: { truth: [], dare: [] },

    // ============================================
    // INITIALIZATION
    // ============================================

    init() {
        this.currentPlayer = 1;
        this.usedQuestions = { truth: [], dare: [] };
    },

    // ============================================
    // GET HTML TEMPLATE
    // ============================================

    getHTML() {
        const coupleData = Storage.getCoupleData();
        return `
            <div class="game-header">
                <button class="back-btn" onclick="App.showGamesMenu()">←</button>
                <h2 class="game-header-title">🔥 Thật Hay Thách</h2>
            </div>

            <!-- Category Selector -->
            <div class="category-selector">
                <button class="category-btn active" data-category="romantic" onclick="TruthOrDareGame.setCategory('romantic', this)">💕 Lãng mạn</button>
                <button class="category-btn" data-category="fun" onclick="TruthOrDareGame.setCategory('fun', this)">😂 Vui nhộn</button>
                <button class="category-btn" data-category="deep" onclick="TruthOrDareGame.setCategory('deep', this)">💭 Sâu sắc</button>
            </div>

            <!-- Player Turn -->
            <div class="player-turn">
                <div class="current-player">
                    <span class="player-icon">💜</span>
                    <span id="currentPlayerName">${coupleData.player1 || 'Người chơi 1'}</span>
                </div>
            </div>

            <!-- Question Card -->
            <div class="question-card glass-card" id="questionCard">
                <p class="question-text" style="color: var(--text-muted)">
                    Chọn "Thật" hoặc "Thách" để bắt đầu!
                </p>
            </div>

            <!-- Game Actions -->
            <div class="game-actions">
                <button class="btn btn-primary" onclick="TruthOrDareGame.getQuestion('truth')">
                    💬 Thật
                </button>
                <button class="btn btn-secondary" onclick="TruthOrDareGame.getQuestion('dare')">
                    ⚡ Thách
                </button>
            </div>

            <!-- Next Turn Button (hidden initially) -->
            <div class="game-actions" style="margin-top: 1rem;">
                <button class="btn btn-primary" id="nextTurnBtn" style="display: none;" onclick="TruthOrDareGame.nextTurn()">
                    Lượt tiếp theo →
                </button>
            </div>
        `;
    },

    // ============================================
    // GAME LOGIC
    // ============================================

    setCategory(category, btn) {
        this.currentCategory = category;

        // Update active button
        document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        // Reset used questions for new category
        this.usedQuestions = { truth: [], dare: [] };
    },

    getQuestion(type) {
        this.currentType = type;
        const questions = QuestionsDB.truthOrDare[this.currentCategory][type];

        // Filter out used questions
        const availableIndices = questions
            .map((_, i) => i)
            .filter(i => !this.usedQuestions[type].includes(i));

        // Reset if all used
        if (availableIndices.length === 0) {
            this.usedQuestions[type] = [];
            availableIndices.push(...questions.map((_, i) => i));
        }

        // Pick random
        const randomIndex = availableIndices[Math.floor(Math.random() * availableIndices.length)];
        const question = questions[randomIndex];

        // Mark as used
        this.usedQuestions[type].push(randomIndex);

        // Update UI
        const card = document.getElementById('questionCard');
        card.innerHTML = `
            <span class="question-type ${type === 'dare' ? 'dare' : ''}">${type === 'truth' ? '💬 THẬT' : '⚡ THÁCH'}</span>
            <p class="question-text">${question}</p>
        `;
        card.classList.add('slide-up');

        // Show next turn button
        document.getElementById('nextTurnBtn').style.display = 'flex';

        // Update stats
        const stats = Storage.getGameStats();
        stats.truthOrDare.played += 1;
        if (type === 'truth') {
            stats.truthOrDare.truthCount += 1;
        } else {
            stats.truthOrDare.dareCount += 1;
        }
        Storage.updateGameStats('truthOrDare', stats.truthOrDare);
    },

    nextTurn() {
        const coupleData = Storage.getCoupleData();

        // Switch player
        this.currentPlayer = this.currentPlayer === 1 ? 2 : 1;
        const playerName = this.currentPlayer === 1
            ? (coupleData.player1 || 'Người chơi 1')
            : (coupleData.player2 || 'Người chơi 2');

        // Update UI
        document.getElementById('currentPlayerName').textContent = playerName;
        document.getElementById('questionCard').innerHTML = `
            <p class="question-text" style="color: var(--text-muted)">
                Chọn "Thật" hoặc "Thách"!
            </p>
        `;
        document.getElementById('nextTurnBtn').style.display = 'none';
    }
};

// Make globally available
window.TruthOrDareGame = TruthOrDareGame;
