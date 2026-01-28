/* ============================================
   LOVE GARDEN GAME
   Nuôi pet & Trồng cây - Streak System
   ============================================ */

const LoveGardenGame = {
    petTypes: {
        plant: {
            name: 'Cây Tình Yêu',
            stages: ['🌱', '🌿', '🌲', '🌳', '🌸'],
            stageNames: ['Mầm nhỏ', 'Cây con', 'Cây lớn', 'Cây trưởng thành', 'Nở hoa rực rỡ']
        },
        cat: {
            name: 'Mèo Yêu Thương',
            stages: ['🐣', '🐱', '😺', '😸', '👑😺'],
            stageNames: ['Mèo con', 'Mèo nhỏ', 'Mèo lớn', 'Mèo trưởng thành', 'Mèo VIP']
        },
        dog: {
            name: 'Chó Trung Thành',
            stages: ['🐣', '🐕', '🐶', '🦮', '👑🐕'],
            stageNames: ['Chó con', 'Chó nhỏ', 'Chó lớn', 'Chó trưởng thành', 'Chó VIP']
        },
        rabbit: {
            name: 'Thỏ Đáng Yêu',
            stages: ['🐣', '🐰', '🐇', '🐰', '👑🐰'],
            stageNames: ['Thỏ con', 'Thỏ nhỏ', 'Thỏ lớn', 'Thỏ trưởng thành', 'Thỏ VIP']
        }
    },

    // ============================================
    // INITIALIZATION
    // ============================================

    init() {
        // Update streak when entering garden
        Storage.updateStreak();
    },

    // ============================================
    // GET HTML TEMPLATE
    // ============================================

    getHTML() {
        const gardenData = Storage.getGardenData();
        const streakData = Storage.getStreakData();
        const petType = this.petTypes[gardenData.petType] || this.petTypes.plant;

        // Calculate stage based on streak
        const stage = this.calculateStage(streakData.currentStreak);
        const petEmoji = petType.stages[stage];
        const stageName = petType.stageNames[stage];

        // Check if can do actions today
        const today = new Date().toDateString();
        const canFeed = !gardenData.lastFed || new Date(gardenData.lastFed).toDateString() !== today;
        const canWater = !gardenData.lastWatered || new Date(gardenData.lastWatered).toDateString() !== today;

        return `
            <div class="game-header">
                <button class="back-btn" onclick="App.showGamesMenu()">←</button>
                <h2 class="game-header-title">🌱 Vườn Tình Yêu</h2>
            </div>

            <!-- Garden Display -->
            <div class="garden-container">
                <div class="garden-display glass-card">
                    <div class="garden-pet" id="gardenPet">${petEmoji}</div>
                    <p style="font-size: 1.1rem; font-weight: 600; color: var(--text-primary); position: relative; z-index: 1;">
                        ${petType.name}
                    </p>
                    <p style="color: var(--text-secondary); position: relative; z-index: 1;">
                        ${stageName}
                    </p>
                    <div class="garden-ground"></div>
                </div>

                <!-- Stats -->
                <div class="garden-stats">
                    <div class="stat-item glass-card">
                        <span class="stat-value">🔥 ${streakData.currentStreak}</span>
                        <span class="stat-label">Streak hiện tại</span>
                    </div>
                    <div class="stat-item glass-card">
                        <span class="stat-value">🏆 ${streakData.longestStreak}</span>
                        <span class="stat-label">Kỷ lục</span>
                    </div>
                    <div class="stat-item glass-card">
                        <span class="stat-value">📅 ${streakData.totalDays}</span>
                        <span class="stat-label">Tổng ngày</span>
                    </div>
                </div>

                <!-- Health & Happiness Bars -->
                <div class="glass-card" style="padding: 1rem; margin-bottom: 1.5rem;">
                    <div style="margin-bottom: 1rem;">
                        <div style="display: flex; justify-content: space-between; margin-bottom: 0.3rem;">
                            <span>❤️ Sức khỏe</span>
                            <span>${gardenData.petHealth}%</span>
                        </div>
                        <div style="background: var(--bg-secondary); border-radius: 10px; height: 10px; overflow: hidden;">
                            <div style="background: linear-gradient(90deg, #ef4444, #f97316); height: 100%; width: ${gardenData.petHealth}%; transition: width 0.3s ease;"></div>
                        </div>
                    </div>
                    <div>
                        <div style="display: flex; justify-content: space-between; margin-bottom: 0.3rem;">
                            <span>💛 Hạnh phúc</span>
                            <span>${gardenData.petHappiness}%</span>
                        </div>
                        <div style="background: var(--bg-secondary); border-radius: 10px; height: 10px; overflow: hidden;">
                            <div style="background: linear-gradient(90deg, #eab308, #84cc16); height: 100%; width: ${gardenData.petHappiness}%; transition: width 0.3s ease;"></div>
                        </div>
                    </div>
                </div>

                <!-- Actions -->
                <div class="garden-actions">
                    <button class="garden-btn" onclick="LoveGardenGame.feedPet()" ${!canFeed ? 'disabled' : ''}>
                        <span class="garden-btn-icon">${gardenData.petType === 'plant' ? '💧' : '🍖'}</span>
                        <span>${gardenData.petType === 'plant' ? 'Tưới nước' : 'Cho ăn'}</span>
                        ${!canFeed ? '<small style="color: var(--text-muted)">Đã làm hôm nay</small>' : ''}
                    </button>
                    <button class="garden-btn" onclick="LoveGardenGame.playWithPet()" ${!canWater ? 'disabled' : ''}>
                        <span class="garden-btn-icon">🎾</span>
                        <span>Chơi đùa</span>
                        ${!canWater ? '<small style="color: var(--text-muted)">Đã làm hôm nay</small>' : ''}
                    </button>
                </div>

                <!-- Change Pet Button -->
                <button class="btn btn-secondary" style="width: 100%; margin-top: 1rem;" onclick="LoveGardenGame.showPetSelector()">
                    🔄 Đổi loại pet
                </button>

                <!-- Milestones -->
                <div class="glass-card" style="padding: 1.5rem; margin-top: 1.5rem;">
                    <h4 style="margin-bottom: 1rem;">🏆 Cột mốc</h4>
                    <div style="display: flex; gap: 1rem; flex-wrap: wrap; justify-content: center;">
                        ${this.getMilestoneHTML(7, streakData.longestStreak)}
                        ${this.getMilestoneHTML(14, streakData.longestStreak)}
                        ${this.getMilestoneHTML(30, streakData.longestStreak)}
                        ${this.getMilestoneHTML(60, streakData.longestStreak)}
                        ${this.getMilestoneHTML(100, streakData.longestStreak)}
                    </div>
                </div>
            </div>
        `;
    },

    getMilestoneHTML(days, longestStreak) {
        const achieved = longestStreak >= days;
        return `
            <div style="text-align: center; opacity: ${achieved ? 1 : 0.4};">
                <div style="font-size: 1.5rem;">${achieved ? '⭐' : '🔒'}</div>
                <div style="font-size: 0.75rem;">${days} ngày</div>
            </div>
        `;
    },

    calculateStage(streak) {
        if (streak >= 90) return 4;
        if (streak >= 30) return 3;
        if (streak >= 14) return 2;
        if (streak >= 7) return 1;
        return 0;
    },

    // ============================================
    // ACTIONS
    // ============================================

    feedPet() {
        const gardenData = Storage.getGardenData();
        gardenData.petHealth = Math.min(100, gardenData.petHealth + 20);
        gardenData.lastFed = new Date().toISOString();
        Storage.saveGardenData(gardenData);

        // Animation
        const pet = document.getElementById('gardenPet');
        pet.style.animation = 'none';
        setTimeout(() => {
            pet.style.animation = 'bounce 0.5s ease-in-out 3';
        }, 10);

        // Refresh UI
        setTimeout(() => {
            document.getElementById('gameScreen').innerHTML = this.getHTML();
        }, 1500);

        this.showToast('💕 Pet rất vui!');
    },

    playWithPet() {
        const gardenData = Storage.getGardenData();
        gardenData.petHappiness = Math.min(100, gardenData.petHappiness + 20);
        gardenData.lastWatered = new Date().toISOString();
        Storage.saveGardenData(gardenData);

        // Animation
        const pet = document.getElementById('gardenPet');
        pet.style.animation = 'none';
        setTimeout(() => {
            pet.style.animation = 'shake 0.3s ease-in-out 3';
        }, 10);

        // Refresh UI
        setTimeout(() => {
            document.getElementById('gameScreen').innerHTML = this.getHTML();
        }, 1500);

        this.showToast('🎉 Chơi vui quá!');
    },

    showPetSelector() {
        const gameScreen = document.getElementById('gameScreen');
        gameScreen.innerHTML = `
            <div class="game-header">
                <button class="back-btn" onclick="LoveGardenGame.refresh()">←</button>
                <h2 class="game-header-title">🔄 Chọn Pet</h2>
            </div>

            <div class="games-grid" style="padding: 1rem 0;">
                <div class="game-card glass-card" onclick="LoveGardenGame.selectPet('plant')">
                    <div class="game-icon">🌱</div>
                    <h3 class="game-title">Cây Tình Yêu</h3>
                    <p class="game-desc">Trồng cây và xem nó nở hoa</p>
                </div>
                <div class="game-card glass-card" onclick="LoveGardenGame.selectPet('cat')">
                    <div class="game-icon">🐱</div>
                    <h3 class="game-title">Mèo Yêu Thương</h3>
                    <p class="game-desc">Nuôi mèo con đáng yêu</p>
                </div>
                <div class="game-card glass-card" onclick="LoveGardenGame.selectPet('dog')">
                    <div class="game-icon">🐕</div>
                    <h3 class="game-title">Chó Trung Thành</h3>
                    <p class="game-desc">Nuôi chó con trung thành</p>
                </div>
                <div class="game-card glass-card" onclick="LoveGardenGame.selectPet('rabbit')">
                    <div class="game-icon">🐰</div>
                    <h3 class="game-title">Thỏ Đáng Yêu</h3>
                    <p class="game-desc">Nuôi thỏ con xinh xắn</p>
                </div>
            </div>
        `;
    },

    selectPet(type) {
        const gardenData = Storage.getGardenData();
        gardenData.petType = type;
        Storage.saveGardenData(gardenData);
        this.refresh();
    },

    refresh() {
        document.getElementById('gameScreen').innerHTML = this.getHTML();
    },

    showToast(message) {
        // Create toast
        const toast = document.createElement('div');
        toast.style.cssText = `
            position: fixed;
            bottom: 100px;
            left: 50%;
            transform: translateX(-50%);
            background: var(--gradient-primary);
            color: white;
            padding: 1rem 2rem;
            border-radius: 30px;
            font-weight: 600;
            z-index: 1000;
            animation: slideUp 0.3s ease-out;
        `;
        toast.textContent = message;
        document.body.appendChild(toast);

        setTimeout(() => {
            toast.style.animation = 'fadeIn 0.3s ease-out reverse';
            setTimeout(() => toast.remove(), 300);
        }, 2000);
    }
};

// Make globally available
window.LoveGardenGame = LoveGardenGame;
