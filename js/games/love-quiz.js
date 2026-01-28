/* ============================================
   LOVE QUIZ GAME
   "Bạn Hiểu Tôi Bao Nhiêu?"
   ============================================ */

const LoveQuizGame = {
    phase: 'setup', // 'setup', 'answer', 'guess', 'result'
    currentQuestions: [],
    answers: {},
    guesses: {},
    currentQuestionIndex: 0,
    answerer: 1, // Player answering about themselves
    guesser: 2,  // Player guessing

    // ============================================
    // INITIALIZATION
    // ============================================

    init() {
        this.phase = 'setup';
        this.currentQuestions = [];
        this.answers = {};
        this.guesses = {};
        this.currentQuestionIndex = 0;
    },

    // ============================================
    // GET HTML TEMPLATE
    // ============================================

    getHTML() {
        return `
            <div class="game-header">
                <button class="back-btn" onclick="App.showGamesMenu()">←</button>
                <h2 class="game-header-title">💝 Bạn Hiểu Tôi?</h2>
            </div>

            <div id="quizContent">
                ${this.getSetupHTML()}
            </div>
        `;
    },

    getSetupHTML() {
        const coupleData = Storage.getCoupleData();
        return `
            <div class="question-card glass-card">
                <span class="result-icon">🎯</span>
                <h3 style="margin-bottom: 1rem;">Cách chơi</h3>
                <p style="color: var(--text-secondary); margin-bottom: 1.5rem;">
                    1. Một người trả lời câu hỏi về bản thân<br>
                    2. Người còn lại đoán câu trả lời<br>
                    3. Xem kết quả hiểu nhau!
                </p>
                
                <div style="margin-bottom: 1.5rem;">
                    <p style="margin-bottom: 0.5rem; font-weight: 600;">Ai sẽ trả lời trước?</p>
                    <div class="choice-container" style="flex-direction: row; gap: 1rem;">
                        <button class="choice-btn" style="flex: 1;" onclick="LoveQuizGame.startQuiz(1)">
                            💜 ${coupleData.player1 || 'Người 1'}
                        </button>
                        <button class="choice-btn" style="flex: 1;" onclick="LoveQuizGame.startQuiz(2)">
                            💜 ${coupleData.player2 || 'Người 2'}
                        </button>
                    </div>
                </div>
            </div>
        `;
    },

    // ============================================
    // GAME LOGIC
    // ============================================

    startQuiz(answererPlayer) {
        this.answerer = answererPlayer;
        this.guesser = answererPlayer === 1 ? 2 : 1;
        this.phase = 'answer';
        this.currentQuestionIndex = 0;
        this.answers = {};
        this.guesses = {};

        // Select 5 random questions
        const allQuestions = QuestionsDB.loveQuiz;
        const shuffled = [...allQuestions].sort(() => Math.random() - 0.5);
        this.currentQuestions = shuffled.slice(0, 5);

        this.showAnswerPhase();
    },

    showAnswerPhase() {
        const coupleData = Storage.getCoupleData();
        const answererName = this.answerer === 1
            ? (coupleData.player1 || 'Người 1')
            : (coupleData.player2 || 'Người 2');

        const question = this.currentQuestions[this.currentQuestionIndex];

        document.getElementById('quizContent').innerHTML = `
            <div class="player-turn">
                <div class="current-player">
                    <span class="player-icon">✍️</span>
                    <span>${answererName}</span>
                    <span>đang trả lời</span>
                </div>
            </div>
            
            <div style="text-align: center; margin-bottom: 1rem; color: var(--text-muted);">
                Câu ${this.currentQuestionIndex + 1}/5
            </div>

            <div class="question-card glass-card" style="min-height: auto; padding: 1.5rem;">
                <p class="question-text" style="font-size: 1.1rem;">${question.question}</p>
            </div>

            <div class="choice-container" id="optionsContainer">
                ${question.options.map((opt, i) => `
                    <button class="choice-btn" onclick="LoveQuizGame.selectAnswer(${i})">
                        ${opt}
                    </button>
                `).join('')}
            </div>
        `;
    },

    selectAnswer(optionIndex) {
        this.answers[this.currentQuestionIndex] = optionIndex;

        // Visual feedback
        const buttons = document.querySelectorAll('#optionsContainer .choice-btn');
        buttons[optionIndex].classList.add('selected');
        buttons.forEach(btn => btn.style.pointerEvents = 'none');

        setTimeout(() => {
            this.currentQuestionIndex++;

            if (this.currentQuestionIndex >= 5) {
                // Move to guess phase
                this.phase = 'guess';
                this.currentQuestionIndex = 0;
                this.showHandoffScreen();
            } else {
                this.showAnswerPhase();
            }
        }, 500);
    },

    showHandoffScreen() {
        const coupleData = Storage.getCoupleData();
        const guesserName = this.guesser === 1
            ? (coupleData.player1 || 'Người 1')
            : (coupleData.player2 || 'Người 2');
        const answererName = this.answerer === 1
            ? (coupleData.player1 || 'Người 1')
            : (coupleData.player2 || 'Người 2');

        document.getElementById('quizContent').innerHTML = `
            <div class="question-card glass-card" style="text-align: center;">
                <span class="result-icon">🔄</span>
                <h3 style="margin-bottom: 1rem;">Đổi lượt!</h3>
                <p style="color: var(--text-secondary); margin-bottom: 1.5rem;">
                    <strong>${guesserName}</strong> sẽ đoán câu trả lời của <strong>${answererName}</strong>
                </p>
                <p style="color: var(--text-muted); font-size: 0.9rem; margin-bottom: 1.5rem;">
                    ${answererName}: Đưa điện thoại cho ${guesserName} nhé!
                </p>
                <button class="btn btn-primary" onclick="LoveQuizGame.startGuessing()">
                    Sẵn sàng! →
                </button>
            </div>
        `;
    },

    startGuessing() {
        this.showGuessPhase();
    },

    showGuessPhase() {
        const coupleData = Storage.getCoupleData();
        const guesserName = this.guesser === 1
            ? (coupleData.player1 || 'Người 1')
            : (coupleData.player2 || 'Người 2');
        const answererName = this.answerer === 1
            ? (coupleData.player1 || 'Người 1')
            : (coupleData.player2 || 'Người 2');

        const question = this.currentQuestions[this.currentQuestionIndex];

        document.getElementById('quizContent').innerHTML = `
            <div class="player-turn">
                <div class="current-player">
                    <span class="player-icon">🤔</span>
                    <span>${guesserName}</span>
                    <span>đang đoán</span>
                </div>
            </div>
            
            <div style="text-align: center; margin-bottom: 1rem; color: var(--text-muted);">
                Câu ${this.currentQuestionIndex + 1}/5
            </div>

            <div class="question-card glass-card" style="min-height: auto; padding: 1.5rem;">
                <p style="color: var(--text-muted); margin-bottom: 0.5rem; font-size: 0.9rem;">
                    ${answererName} đã chọn gì?
                </p>
                <p class="question-text" style="font-size: 1.1rem;">${question.question}</p>
            </div>

            <div class="choice-container" id="optionsContainer">
                ${question.options.map((opt, i) => `
                    <button class="choice-btn" onclick="LoveQuizGame.selectGuess(${i})">
                        ${opt}
                    </button>
                `).join('')}
            </div>
        `;
    },

    selectGuess(optionIndex) {
        this.guesses[this.currentQuestionIndex] = optionIndex;
        const correctAnswer = this.answers[this.currentQuestionIndex];
        const isCorrect = optionIndex === correctAnswer;

        // Visual feedback
        const buttons = document.querySelectorAll('#optionsContainer .choice-btn');
        buttons.forEach(btn => btn.style.pointerEvents = 'none');

        if (isCorrect) {
            buttons[optionIndex].style.background = 'var(--primary)';
            buttons[optionIndex].style.color = 'white';
        } else {
            buttons[optionIndex].style.background = '#ef4444';
            buttons[optionIndex].style.color = 'white';
            buttons[correctAnswer].style.background = 'var(--primary)';
            buttons[correctAnswer].style.color = 'white';
        }

        setTimeout(() => {
            this.currentQuestionIndex++;

            if (this.currentQuestionIndex >= 5) {
                this.showResults();
            } else {
                this.showGuessPhase();
            }
        }, 1500);
    },

    showResults() {
        const coupleData = Storage.getCoupleData();
        let correctCount = 0;

        for (let i = 0; i < 5; i++) {
            if (this.answers[i] === this.guesses[i]) {
                correctCount++;
            }
        }

        const percentage = (correctCount / 5) * 100;
        let message = '';
        let emoji = '';

        if (percentage >= 80) {
            emoji = '💕';
            message = 'Tuyệt vời! Các bạn rất hiểu nhau!';
        } else if (percentage >= 60) {
            emoji = '😊';
            message = 'Khá tốt! Tiếp tục tìm hiểu nhau nhé!';
        } else if (percentage >= 40) {
            emoji = '🤔';
            message = 'Còn nhiều điều để khám phá!';
        } else {
            emoji = '💔';
            message = 'Hãy dành nhiều thời gian bên nhau hơn!';
        }

        document.getElementById('quizContent').innerHTML = `
            <div class="result-card glass-card" style="background: var(--gradient-love); color: white;">
                <span class="result-icon">${emoji}</span>
                <h3 class="result-title">Kết quả</h3>
                <div style="font-size: 3rem; font-weight: 700; margin: 1rem 0;">
                    ${correctCount}/5
                </div>
                <p class="result-message">${message}</p>
            </div>
            
            <div style="margin-top: 1.5rem;">
                <button class="btn btn-primary" style="width: 100%;" onclick="LoveQuizGame.init(); document.getElementById('quizContent').innerHTML = LoveQuizGame.getSetupHTML();">
                    Chơi lại 🔄
                </button>
            </div>
        `;

        // Update stats
        const stats = Storage.getGameStats();
        Storage.updateGameStats('loveQuiz', {
            played: (stats.loveQuiz.played || 0) + 1,
            correctCount: (stats.loveQuiz.correctCount || 0) + correctCount,
            totalQuestions: (stats.loveQuiz.totalQuestions || 0) + 5
        });
    }
};

// Make globally available
window.LoveQuizGame = LoveQuizGame;
