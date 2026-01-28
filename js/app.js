/* ============================================
   LOVE CONNECTION - MAIN APP
   ============================================ */

const App = {
    // ============================================
    // INITIALIZATION
    // ============================================

    init() {
        this.loadTheme();
        this.setupEventListeners();
        this.checkExistingData();

        // Update streak on app load
        Storage.updateStreak();
    },

    loadTheme() {
        const theme = Storage.getTheme();
        document.documentElement.setAttribute('data-theme', theme);
        this.updateThemeIcon(theme);
    },

    updateThemeIcon(theme) {
        const themeIcon = document.querySelector('.theme-icon');
        if (themeIcon) {
            themeIcon.textContent = theme === 'dark' ? '☀️' : '🌙';
        }
    },

    setupEventListeners() {
        // Theme toggle
        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            themeToggle.addEventListener('click', () => this.toggleTheme());
        }

        // Start button
        const startBtn = document.getElementById('startBtn');
        if (startBtn) {
            startBtn.addEventListener('click', () => this.startApp());
        }

        // Game cards
        document.addEventListener('click', (e) => {
            const gameCard = e.target.closest('.game-card');
            if (gameCard && gameCard.dataset.game) {
                this.openGame(gameCard.dataset.game);
            }
        });

        // Enter key on name inputs
        const nameInputs = document.querySelectorAll('.name-input');
        nameInputs.forEach(input => {
            input.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.startApp();
                }
            });
        });
    },

    checkExistingData() {
        const coupleData = Storage.getCoupleData();

        if (coupleData.player1 && coupleData.player2) {
            // Auto-fill names
            const player1Input = document.getElementById('player1Name');
            const player2Input = document.getElementById('player2Name');

            if (player1Input) player1Input.value = coupleData.player1;
            if (player2Input) player2Input.value = coupleData.player2;
        }
    },

    // ============================================
    // THEME
    // ============================================

    toggleTheme() {
        const currentTheme = Storage.getTheme();
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

        document.documentElement.setAttribute('data-theme', newTheme);
        Storage.setTheme(newTheme);
        this.updateThemeIcon(newTheme);
    },

    // ============================================
    // APP NAVIGATION
    // ============================================

    startApp() {
        const player1 = document.getElementById('player1Name').value.trim();
        const player2 = document.getElementById('player2Name').value.trim();

        if (!player1 || !player2) {
            this.shakeElement(document.querySelector('.name-input-group'));
            return;
        }

        // Save couple data
        Storage.saveCoupleData({
            player1,
            player2,
            startDate: Storage.getCoupleData().startDate || new Date().toISOString()
        });

        // Update streak
        Storage.updateStreak();

        // Show games menu
        this.showGamesMenu();
    },

    showGamesMenu() {
        const welcomeSection = document.querySelector('.welcome-section');
        const gamesMenu = document.getElementById('gamesMenu');
        const gameScreen = document.getElementById('gameScreen');

        if (welcomeSection) welcomeSection.classList.add('hidden');
        if (gamesMenu) {
            gamesMenu.classList.remove('hidden');
            gamesMenu.classList.add('fade-in');
        }
        if (gameScreen) gameScreen.classList.add('hidden');

        // Update streak display
        this.updateStreakDisplay();
    },

    updateStreakDisplay() {
        const streakData = Storage.getStreakData();
        const gardenData = Storage.getGardenData();

        const streakCount = document.getElementById('streakCount');
        const streakPet = document.getElementById('streakPet');

        if (streakCount) {
            streakCount.textContent = streakData.currentStreak;
        }

        if (streakPet) {
            // Show current pet/plant stage
            const petTypes = LoveGardenGame.petTypes;
            const petType = petTypes[gardenData.petType] || petTypes.plant;
            const stage = LoveGardenGame.calculateStage(streakData.currentStreak);
            streakPet.textContent = petType.stages[stage];
        }
    },

    // ============================================
    // GAME NAVIGATION
    // ============================================

    openGame(gameName) {
        const gamesMenu = document.getElementById('gamesMenu');
        const gameScreen = document.getElementById('gameScreen');

        if (gamesMenu) gamesMenu.classList.add('hidden');
        if (gameScreen) {
            gameScreen.classList.remove('hidden');
            gameScreen.classList.add('fade-in');
        }

        // Load game content
        switch (gameName) {
            case 'truth-or-dare':
                TruthOrDareGame.init();
                gameScreen.innerHTML = TruthOrDareGame.getHTML();
                break;

            case 'would-you-rather':
                WouldYouRatherGame.init();
                gameScreen.innerHTML = WouldYouRatherGame.getHTML();
                break;

            case 'love-quiz':
                LoveQuizGame.init();
                gameScreen.innerHTML = LoveQuizGame.getHTML();
                break;

            case 'love-garden':
                LoveGardenGame.init();
                gameScreen.innerHTML = LoveGardenGame.getHTML();
                break;

            case 'love-letter':
                gameScreen.innerHTML = LoveLetterGame.getHTML();
                break;

            case 'memory-lane':
                MemoryLaneGame.init();
                gameScreen.innerHTML = MemoryLaneGame.getHTML();
                break;

            case 'challenges':
                gameScreen.innerHTML = this.getChallengesHTML();
                break;

            case 'compatibility':
                gameScreen.innerHTML = this.getCompatibilityHTML();
                break;

            case 'date-ideas':
                gameScreen.innerHTML = DateIdeasGame.getHTML();
                break;

            case 'countdown':
                CountdownGame.init();
                gameScreen.innerHTML = CountdownGame.getHTML();
                CountdownGame.startLiveUpdate();
                break;

            case 'spin-wheel':
                gameScreen.innerHTML = SpinWheelGame.getHTML();
                break;

            default:
                console.log('Unknown game:', gameName);
        }
    },

    // ============================================
    // CHALLENGES PAGE
    // ============================================

    getChallengesHTML() {
        const challenges = QuestionsDB.dailyChallenges;
        const today = new Date();
        const dayOfYear = Math.floor((today - new Date(today.getFullYear(), 0, 0)) / (1000 * 60 * 60 * 24));
        const todayChallenge = challenges[dayOfYear % challenges.length];

        return `
            <div class="game-header">
                <button class="back-btn" onclick="App.showGamesMenu()">←</button>
                <h2 class="game-header-title">🏆 Thử Thách</h2>
            </div>

            <div class="question-card glass-card" style="background: var(--gradient-love); color: white;">
                <span style="font-size: 3rem; display: block; margin-bottom: 1rem;">${todayChallenge.icon}</span>
                <h3 style="font-size: 1.3rem; margin-bottom: 0.5rem;">Thử thách hôm nay</h3>
                <h2 style="font-size: 1.5rem; margin-bottom: 1rem;">${todayChallenge.title}</h2>
                <p style="opacity: 0.9;">${todayChallenge.description}</p>
                <div style="margin-top: 1.5rem; padding: 0.5rem 1rem; background: rgba(255,255,255,0.2); border-radius: 20px; display: inline-block;">
                    ⭐ ${todayChallenge.points} điểm
                </div>
            </div>

            <h3 style="margin: 1.5rem 0 1rem; font-size: 1.1rem;">📋 Thử thách khác</h3>
            
            <div style="display: flex; flex-direction: column; gap: 1rem;">
                ${challenges.slice(0, 5).map(c => `
                    <div class="glass-card" style="padding: 1rem; display: flex; align-items: center; gap: 1rem;">
                        <span style="font-size: 2rem;">${c.icon}</span>
                        <div style="flex: 1;">
                            <h4 style="font-size: 1rem; margin-bottom: 0.25rem;">${c.title}</h4>
                            <p style="font-size: 0.85rem; color: var(--text-secondary);">${c.description}</p>
                        </div>
                        <span style="color: var(--primary); font-weight: 600;">+${c.points}</span>
                    </div>
                `).join('')}
            </div>
        `;
    },

    // ============================================
    // COMPATIBILITY PAGE
    // ============================================

    getCompatibilityHTML() {
        const stats = Storage.getGameStats();
        const coupleData = Storage.getCoupleData();
        const streakData = Storage.getStreakData();

        const compatibility = stats.compatibility || 50;

        // Calculate days together
        let daysTogether = 0;
        if (coupleData.startDate) {
            const start = new Date(coupleData.startDate);
            const now = new Date();
            daysTogether = Math.floor((now - start) / (1000 * 60 * 60 * 24));
        }

        return `
            <div class="game-header">
                <button class="back-btn" onclick="App.showGamesMenu()">←</button>
                <h2 class="game-header-title">📊 Thống Kê</h2>
            </div>

            <!-- Compatibility Score -->
            <div class="result-card glass-card" style="background: var(--gradient-love); color: white; margin-bottom: 1.5rem;">
                <h3 style="opacity: 0.9; margin-bottom: 0.5rem;">Độ tương thích</h3>
                <div style="font-size: 4rem; font-weight: 700;">${compatibility}%</div>
                <p style="opacity: 0.8; margin-top: 0.5rem;">
                    ${compatibility >= 80 ? '💕 Hoàn hảo cho nhau!' :
                compatibility >= 60 ? '😊 Rất hợp nhau!' :
                    compatibility >= 40 ? '🌱 Đang phát triển!' :
                        '💪 Cần tìm hiểu thêm!'}
                </p>
            </div>

            <!-- Stats Grid -->
            <div class="garden-stats" style="margin-bottom: 1.5rem;">
                <div class="stat-item glass-card">
                    <span class="stat-value">💕 ${daysTogether}</span>
                    <span class="stat-label">Ngày cùng nhau</span>
                </div>
                <div class="stat-item glass-card">
                    <span class="stat-value">🔥 ${streakData.currentStreak}</span>
                    <span class="stat-label">Streak hiện tại</span>
                </div>
                <div class="stat-item glass-card">
                    <span class="stat-value">🏆 ${streakData.longestStreak}</span>
                    <span class="stat-label">Streak kỷ lục</span>
                </div>
            </div>

            <!-- Game Stats -->
            <div class="glass-card" style="padding: 1.5rem;">
                <h4 style="margin-bottom: 1rem;">🎮 Thống kê game</h4>
                
                <div style="display: flex; justify-content: space-between; padding: 0.75rem 0; border-bottom: 1px solid rgba(0,0,0,0.1);">
                    <span>🔥 Thật hay Thách</span>
                    <span style="font-weight: 600;">${stats.truthOrDare?.played || 0} lượt</span>
                </div>
                
                <div style="display: flex; justify-content: space-between; padding: 0.75rem 0; border-bottom: 1px solid rgba(0,0,0,0.1);">
                    <span>🤔 Bạn Chọn Gì</span>
                    <span style="font-weight: 600;">${stats.wouldYouRather?.played || 0} câu | ${stats.wouldYouRather?.matchCount || 0} giống</span>
                </div>
                
                <div style="display: flex; justify-content: space-between; padding: 0.75rem 0;">
                    <span>💝 Love Quiz</span>
                    <span style="font-weight: 600;">${stats.loveQuiz?.correctCount || 0}/${stats.loveQuiz?.totalQuestions || 0} đúng</span>
                </div>
            </div>

            <!-- Couple Info -->
            <div class="glass-card" style="padding: 1.5rem; margin-top: 1.5rem; text-align: center;">
                <h4 style="margin-bottom: 1rem;">💑 Thông tin cặp đôi</h4>
                <p style="font-size: 1.2rem;">
                    <span style="color: var(--primary); font-weight: 600;">${coupleData.player1 || 'Người 1'}</span>
                    <span style="margin: 0 0.5rem;">❤️</span>
                    <span style="color: var(--secondary); font-weight: 600;">${coupleData.player2 || 'Người 2'}</span>
                </p>
                ${coupleData.startDate ? `
                    <p style="color: var(--text-muted); font-size: 0.9rem; margin-top: 0.5rem;">
                        Bắt đầu từ ${new Date(coupleData.startDate).toLocaleDateString('vi-VN')}
                    </p>
                ` : ''}
            </div>
        `;
    },

    // ============================================
    // UTILITIES
    // ============================================

    shakeElement(element) {
        element.style.animation = 'shake 0.5s ease-in-out';
        setTimeout(() => {
            element.style.animation = '';
        }, 500);
    }
};

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    App.init();
});

// Make globally available
window.App = App;
