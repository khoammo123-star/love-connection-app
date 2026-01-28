/* ============================================
   WOULD YOU RATHER GAME
   ============================================ */

const WouldYouRatherGame = {
    currentQuestionIndex: -1,
    player1Choice: null,
    player2Choice: null,
    currentPlayer: 1,
    usedQuestions: [],
    matchCount: 0,
    playedCount: 0,

    // ============================================
    // INITIALIZATION
    // ============================================

    init() {
        this.currentQuestionIndex = -1;
        this.player1Choice = null;
        this.player2Choice = null;
        this.currentPlayer = 1;
        this.usedQuestions = [];
        this.matchCount = 0;
        this.playedCount = 0;
    },

    // ============================================
    // GET HTML TEMPLATE
    // ============================================

    getHTML() {
        const coupleData = Storage.getCoupleData();
        return `
            <div class="game-header">
                <button class="back-btn" onclick="App.showGamesMenu()">←</button>
                <h2 class="game-header-title">🤔 Bạn Chọn Gì?</h2>
            </div>

            <!-- Score Display -->
            <div class="score-display" id="scoreDisplay">
                <div class="score-item">
                    <div class="score-name">${coupleData.player1 || 'Người 1'}</div>
                    <div class="score-value" id="player1Score">0</div>
                </div>
                <div class="score-item">
                    <div class="score-name">Giống nhau</div>
                    <div class="score-value" id="matchScore">0</div>
                </div>
                <div class="score-item">
                    <div class="score-name">${coupleData.player2 || 'Người 2'}</div>
                    <div class="score-value" id="player2Score">0</div>
                </div>
            </div>

            <!-- Player Turn -->
            <div class="player-turn">
                <div class="current-player">
                    <span class="player-icon">🤔</span>
                    <span id="currentPlayerName">${coupleData.player1 || 'Người chơi 1'}</span>
                    <span>đang chọn...</span>
                </div>
            </div>

            <!-- Question Card -->
            <div id="questionContainer">
                <div class="question-card glass-card" style="min-height: auto; padding: 1.5rem;">
                    <p class="question-text" style="font-size: 1.1rem; color: var(--text-muted)">
                        Nhấn "Câu tiếp theo" để bắt đầu!
                    </p>
                </div>
            </div>

            <!-- Choice Container (hidden initially) -->
            <div class="choice-container" id="choiceContainer" style="display: none;">
                <button class="choice-btn option-a" id="optionA" onclick="WouldYouRatherGame.selectChoice('A')">
                    <!-- Option A -->
                </button>
                <div class="vs-divider">HAY</div>
                <button class="choice-btn option-b" id="optionB" onclick="WouldYouRatherGame.selectChoice('B')">
                    <!-- Option B -->
                </button>
            </div>

            <!-- Result Card (hidden initially) -->
            <div id="resultContainer" style="display: none;"></div>

            <!-- Game Actions -->
            <div class="game-actions">
                <button class="btn btn-primary" id="nextQuestionBtn" onclick="WouldYouRatherGame.nextQuestion()">
                    Câu tiếp theo →
                </button>
            </div>
        `;
    },

    // ============================================
    // GAME LOGIC
    // ============================================

    nextQuestion() {
        const questions = QuestionsDB.wouldYouRather;

        // Filter unused
        const availableIndices = questions
            .map((_, i) => i)
            .filter(i => !this.usedQuestions.includes(i));

        if (availableIndices.length === 0) {
            this.usedQuestions = [];
            availableIndices.push(...questions.map((_, i) => i));
        }

        // Pick random
        this.currentQuestionIndex = availableIndices[Math.floor(Math.random() * availableIndices.length)];
        this.usedQuestions.push(this.currentQuestionIndex);

        const question = questions[this.currentQuestionIndex];

        // Reset choices
        this.player1Choice = null;
        this.player2Choice = null;
        this.currentPlayer = 1;

        // Update UI
        const coupleData = Storage.getCoupleData();
        document.getElementById('currentPlayerName').textContent = coupleData.player1 || 'Người chơi 1';

        document.getElementById('questionContainer').innerHTML = `
            <div class="question-card glass-card" style="min-height: auto; padding: 1.5rem;">
                <p class="question-text" style="font-size: 1.1rem;">Bạn thà...</p>
            </div>
        `;

        document.getElementById('optionA').textContent = question.optionA;
        document.getElementById('optionB').textContent = question.optionB;

        // Reset button styles
        document.getElementById('optionA').classList.remove('selected');
        document.getElementById('optionB').classList.remove('selected');

        // Show choices
        document.getElementById('choiceContainer').style.display = 'flex';
        document.getElementById('resultContainer').style.display = 'none';
        document.getElementById('nextQuestionBtn').style.display = 'none';
    },

    selectChoice(choice) {
        const coupleData = Storage.getCoupleData();

        if (this.currentPlayer === 1) {
            this.player1Choice = choice;
            this.currentPlayer = 2;

            // Visual feedback
            const btn = choice === 'A' ? document.getElementById('optionA') : document.getElementById('optionB');
            btn.classList.add('selected');

            // Short delay then switch to player 2
            setTimeout(() => {
                document.getElementById('currentPlayerName').textContent = coupleData.player2 || 'Người chơi 2';
                document.getElementById('optionA').classList.remove('selected');
                document.getElementById('optionB').classList.remove('selected');
            }, 500);

        } else {
            this.player2Choice = choice;
            this.showResult();
        }
    },

    showResult() {
        const question = QuestionsDB.wouldYouRather[this.currentQuestionIndex];
        const coupleData = Storage.getCoupleData();
        const isMatch = this.player1Choice === this.player2Choice;

        this.playedCount += 1;
        if (isMatch) this.matchCount += 1;

        // Update scores
        document.getElementById('matchScore').textContent = this.matchCount;

        // Show result
        const p1Choice = this.player1Choice === 'A' ? question.optionA : question.optionB;
        const p2Choice = this.player2Choice === 'A' ? question.optionA : question.optionB;

        document.getElementById('choiceContainer').style.display = 'none';
        document.getElementById('resultContainer').style.display = 'block';
        document.getElementById('resultContainer').innerHTML = `
            <div class="result-card glass-card ${isMatch ? '' : ''}" style="background: ${isMatch ? 'var(--gradient-love)' : 'var(--bg-card)'}; color: ${isMatch ? 'white' : 'var(--text-primary)'}">
                <span class="result-icon">${isMatch ? '💕' : '🤷'}</span>
                <h3 class="result-title">${isMatch ? 'Giống nhau!' : 'Khác nhau!'}</h3>
                <p style="margin-top: 1rem;">
                    <strong>${coupleData.player1 || 'Người 1'}:</strong> ${p1Choice}
                </p>
                <p style="margin-top: 0.5rem;">
                    <strong>${coupleData.player2 || 'Người 2'}:</strong> ${p2Choice}
                </p>
            </div>
        `;

        document.getElementById('nextQuestionBtn').style.display = 'flex';

        // Hide player turn
        document.querySelector('.player-turn').style.display = 'none';

        // Update stats
        Storage.updateGameStats('wouldYouRather', {
            played: this.playedCount,
            matchCount: this.matchCount
        });
    }
};

// Make globally available
window.WouldYouRatherGame = WouldYouRatherGame;
