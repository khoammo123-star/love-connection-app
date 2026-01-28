/* ============================================
   STORAGE UTILITIES
   LocalStorage helpers for data persistence
   ============================================ */

const Storage = {
    // Keys
    KEYS: {
        COUPLE_DATA: 'loveConnection_coupleData',
        GAME_STATS: 'loveConnection_gameStats',
        STREAK_DATA: 'loveConnection_streakData',
        GARDEN_DATA: 'loveConnection_gardenData',
        THEME: 'loveConnection_theme',
        USED_QUESTIONS: 'loveConnection_usedQuestions'
    },

    // ============================================
    // CORE METHODS
    // ============================================

    save(key, data) {
        try {
            localStorage.setItem(key, JSON.stringify(data));
            return true;
        } catch (e) {
            console.error('Storage save error:', e);
            return false;
        }
    },

    load(key, defaultValue = null) {
        try {
            const data = localStorage.getItem(key);
            return data ? JSON.parse(data) : defaultValue;
        } catch (e) {
            console.error('Storage load error:', e);
            return defaultValue;
        }
    },

    remove(key) {
        try {
            localStorage.removeItem(key);
            return true;
        } catch (e) {
            console.error('Storage remove error:', e);
            return false;
        }
    },

    // ============================================
    // COUPLE DATA
    // ============================================

    getCoupleData() {
        return this.load(this.KEYS.COUPLE_DATA, {
            player1: '',
            player2: '',
            startDate: null,
            totalGamesPlayed: 0
        });
    },

    saveCoupleData(data) {
        const existing = this.getCoupleData();
        return this.save(this.KEYS.COUPLE_DATA, { ...existing, ...data });
    },

    // ============================================
    // STREAK DATA
    // ============================================

    getStreakData() {
        return this.load(this.KEYS.STREAK_DATA, {
            currentStreak: 0,
            longestStreak: 0,
            lastActiveDate: null,
            totalDays: 0
        });
    },

    updateStreak() {
        const data = this.getStreakData();
        const today = new Date().toDateString();
        const lastActive = data.lastActiveDate ? new Date(data.lastActiveDate).toDateString() : null;

        if (lastActive === today) {
            // Already active today
            return data;
        }

        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const yesterdayStr = yesterday.toDateString();

        if (lastActive === yesterdayStr) {
            // Consecutive day
            data.currentStreak += 1;
        } else if (lastActive !== today) {
            // Streak broken
            data.currentStreak = 1;
        }

        data.lastActiveDate = new Date().toISOString();
        data.totalDays += 1;

        if (data.currentStreak > data.longestStreak) {
            data.longestStreak = data.currentStreak;
        }

        this.save(this.KEYS.STREAK_DATA, data);
        return data;
    },

    // ============================================
    // GARDEN DATA
    // ============================================

    getGardenData() {
        return this.load(this.KEYS.GARDEN_DATA, {
            petType: 'plant', // 'plant', 'cat', 'dog', 'rabbit'
            petLevel: 1,
            petHealth: 100,
            petHappiness: 100,
            lastFed: null,
            lastWatered: null,
            daysGrown: 0,
            decorations: [],
            unlockedItems: []
        });
    },

    saveGardenData(data) {
        return this.save(this.KEYS.GARDEN_DATA, data);
    },

    // ============================================
    // GAME STATS
    // ============================================

    getGameStats() {
        return this.load(this.KEYS.GAME_STATS, {
            truthOrDare: { played: 0, truthCount: 0, dareCount: 0 },
            wouldYouRather: { played: 0, matchCount: 0 },
            loveQuiz: { played: 0, correctCount: 0, totalQuestions: 0 },
            compatibility: 0
        });
    },

    updateGameStats(game, stats) {
        const allStats = this.getGameStats();
        allStats[game] = { ...allStats[game], ...stats };

        // Calculate overall compatibility
        const wyr = allStats.wouldYouRather;
        const quiz = allStats.loveQuiz;

        let compatScore = 50; // Base
        if (wyr.played > 0) {
            compatScore += (wyr.matchCount / wyr.played) * 25;
        }
        if (quiz.totalQuestions > 0) {
            compatScore += (quiz.correctCount / quiz.totalQuestions) * 25;
        }

        allStats.compatibility = Math.round(Math.min(100, compatScore));

        return this.save(this.KEYS.GAME_STATS, allStats);
    },

    // ============================================
    // USED QUESTIONS (to avoid repetition)
    // ============================================

    getUsedQuestions(gameType) {
        const all = this.load(this.KEYS.USED_QUESTIONS, {});
        return all[gameType] || [];
    },

    markQuestionUsed(gameType, questionIndex) {
        const all = this.load(this.KEYS.USED_QUESTIONS, {});
        if (!all[gameType]) {
            all[gameType] = [];
        }
        if (!all[gameType].includes(questionIndex)) {
            all[gameType].push(questionIndex);
        }
        return this.save(this.KEYS.USED_QUESTIONS, all);
    },

    resetUsedQuestions(gameType) {
        const all = this.load(this.KEYS.USED_QUESTIONS, {});
        all[gameType] = [];
        return this.save(this.KEYS.USED_QUESTIONS, all);
    },

    // ============================================
    // THEME
    // ============================================

    getTheme() {
        return this.load(this.KEYS.THEME, 'light');
    },

    setTheme(theme) {
        return this.save(this.KEYS.THEME, theme);
    }
};

// Make globally available
window.Storage = Storage;
