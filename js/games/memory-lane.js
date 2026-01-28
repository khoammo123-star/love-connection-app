/* ============================================
   MEMORY LANE
   Album kỷ niệm cho cặp đôi
   ============================================ */

const MemoryLaneGame = {
    memories: [],

    // ============================================
    // INITIALIZATION
    // ============================================

    init() {
        this.memories = Storage.load('loveConnection_memories', []);
    },

    // ============================================
    // GET HTML TEMPLATE
    // ============================================

    getHTML() {
        const coupleData = Storage.getCoupleData();
        const memories = Storage.load('loveConnection_memories', []);

        return `
            <div class="game-header">
                <button class="back-btn" onclick="App.showGamesMenu()">←</button>
                <h2 class="game-header-title">📸 Kỷ Niệm</h2>
            </div>

            <!-- Add Memory Button -->
            <button class="btn btn-primary" style="width: 100%; margin-bottom: 1.5rem;" onclick="MemoryLaneGame.showAddForm()">
                ➕ Thêm kỷ niệm mới
            </button>

            <!-- Couple Stats -->
            <div class="glass-card" style="padding: 1.5rem; margin-bottom: 1.5rem; text-align: center;">
                <div style="display: flex; justify-content: center; align-items: center; gap: 1rem; margin-bottom: 1rem;">
                    <span style="font-size: 1.1rem; color: var(--primary); font-weight: 600;">${coupleData.player1 || 'Người 1'}</span>
                    <span style="font-size: 1.5rem;">❤️</span>
                    <span style="font-size: 1.1rem; color: var(--secondary); font-weight: 600;">${coupleData.player2 || 'Người 2'}</span>
                </div>
                ${coupleData.startDate ? `
                    <p style="color: var(--text-secondary); font-size: 0.9rem;">
                        📅 Bên nhau từ ${new Date(coupleData.startDate).toLocaleDateString('vi-VN')}
                    </p>
                    <p style="color: var(--primary); font-weight: 600; margin-top: 0.5rem;">
                        💕 ${this.getDaysTogether(coupleData.startDate)} ngày yêu nhau
                    </p>
                ` : ''}
            </div>

            <!-- Memories Timeline -->
            <div id="memoriesContainer">
                ${memories.length > 0 ? this.renderMemories(memories) : this.renderEmptyState()}
            </div>
        `;
    },

    getDaysTogether(startDate) {
        const start = new Date(startDate);
        const now = new Date();
        return Math.floor((now - start) / (1000 * 60 * 60 * 24));
    },

    renderEmptyState() {
        return `
            <div class="question-card glass-card" style="text-align: center;">
                <span style="font-size: 4rem; display: block; margin-bottom: 1rem; opacity: 0.5;">📸</span>
                <h3 style="color: var(--text-muted);">Chưa có kỷ niệm nào</h3>
                <p style="color: var(--text-muted); margin-top: 0.5rem;">
                    Hãy thêm những khoảnh khắc đẹp của hai bạn!
                </p>
            </div>
        `;
    },

    renderMemories(memories) {
        // Sort by date descending
        const sorted = [...memories].sort((a, b) => new Date(b.date) - new Date(a.date));

        return `
            <div class="timeline">
                ${sorted.map((m, index) => `
                    <div class="glass-card memory-card" style="padding: 1.5rem; margin-bottom: 1rem; position: relative;">
                        <div style="position: absolute; top: 1rem; right: 1rem;">
                            <button onclick="MemoryLaneGame.deleteMemory(${index})" style="
                                background: none;
                                border: none;
                                color: var(--text-muted);
                                cursor: pointer;
                                font-size: 1.2rem;
                            ">🗑️</button>
                        </div>
                        
                        <div style="display: flex; align-items: center; gap: 0.75rem; margin-bottom: 1rem;">
                            <span style="font-size: 2rem;">${m.emoji || '💕'}</span>
                            <div>
                                <h4 style="font-size: 1.1rem; margin-bottom: 0.2rem;">${m.title}</h4>
                                <p style="color: var(--text-muted); font-size: 0.85rem;">
                                    📅 ${new Date(m.date).toLocaleDateString('vi-VN')}
                                </p>
                            </div>
                        </div>
                        
                        ${m.description ? `
                            <p style="color: var(--text-secondary); line-height: 1.6;">${m.description}</p>
                        ` : ''}
                        
                        ${m.mood ? `
                            <div style="margin-top: 1rem; padding-top: 1rem; border-top: 1px solid rgba(0,0,0,0.1);">
                                <span style="font-size: 0.85rem; color: var(--text-muted);">Cảm xúc:</span>
                                <span style="font-size: 1.2rem; margin-left: 0.5rem;">${m.mood}</span>
                            </div>
                        ` : ''}
                    </div>
                `).join('')}
            </div>
        `;
    },

    showAddForm() {
        const container = document.getElementById('memoriesContainer');
        container.innerHTML = `
            <div class="glass-card" style="padding: 2rem;">
                <h3 style="margin-bottom: 1.5rem; text-align: center;">✨ Thêm kỷ niệm mới</h3>
                
                <div style="margin-bottom: 1rem;">
                    <label style="display: block; margin-bottom: 0.5rem; font-weight: 600;">📝 Tiêu đề</label>
                    <input type="text" id="memoryTitle" placeholder="Ví dụ: Buổi hẹn đầu tiên" style="
                        width: 100%;
                        padding: 1rem;
                        border: 2px solid var(--primary-light);
                        border-radius: var(--border-radius-sm);
                        font-size: 1rem;
                        font-family: var(--font-family);
                    ">
                </div>

                <div style="margin-bottom: 1rem;">
                    <label style="display: block; margin-bottom: 0.5rem; font-weight: 600;">📅 Ngày</label>
                    <input type="date" id="memoryDate" style="
                        width: 100%;
                        padding: 1rem;
                        border: 2px solid var(--primary-light);
                        border-radius: var(--border-radius-sm);
                        font-size: 1rem;
                        font-family: var(--font-family);
                    ">
                </div>

                <div style="margin-bottom: 1rem;">
                    <label style="display: block; margin-bottom: 0.5rem; font-weight: 600;">💭 Mô tả</label>
                    <textarea id="memoryDesc" placeholder="Kể về kỷ niệm này..." rows="4" style="
                        width: 100%;
                        padding: 1rem;
                        border: 2px solid var(--primary-light);
                        border-radius: var(--border-radius-sm);
                        font-size: 1rem;
                        font-family: var(--font-family);
                        resize: vertical;
                    "></textarea>
                </div>

                <div style="margin-bottom: 1.5rem;">
                    <label style="display: block; margin-bottom: 0.5rem; font-weight: 600;">😊 Cảm xúc</label>
                    <div style="display: flex; gap: 0.5rem; flex-wrap: wrap;" id="moodSelector">
                        ${['😍', '🥰', '😊', '😂', '🥺', '😢', '❤️', '💕', '🎉', '✨'].map(emoji => `
                            <button type="button" class="mood-btn" onclick="MemoryLaneGame.selectMood('${emoji}', this)" style="
                                width: 44px;
                                height: 44px;
                                border: 2px solid var(--primary-light);
                                border-radius: 50%;
                                background: var(--bg-card);
                                font-size: 1.3rem;
                                cursor: pointer;
                                transition: var(--transition-fast);
                            ">${emoji}</button>
                        `).join('')}
                    </div>
                    <input type="hidden" id="memoryMood" value="">
                </div>

                <div style="margin-bottom: 1.5rem;">
                    <label style="display: block; margin-bottom: 0.5rem; font-weight: 600;">🎨 Biểu tượng</label>
                    <div style="display: flex; gap: 0.5rem; flex-wrap: wrap;" id="emojiSelector">
                        ${['💕', '💑', '🌹', '🎁', '✈️', '🍽️', '🎬', '🎵', '🏖️', '🎂', '💍', '🏠'].map(emoji => `
                            <button type="button" class="emoji-btn" onclick="MemoryLaneGame.selectEmoji('${emoji}', this)" style="
                                width: 44px;
                                height: 44px;
                                border: 2px solid var(--primary-light);
                                border-radius: 50%;
                                background: var(--bg-card);
                                font-size: 1.3rem;
                                cursor: pointer;
                                transition: var(--transition-fast);
                            ">${emoji}</button>
                        `).join('')}
                    </div>
                    <input type="hidden" id="memoryEmoji" value="💕">
                </div>

                <div class="game-actions">
                    <button class="btn btn-secondary" onclick="MemoryLaneGame.refresh()">
                        Hủy
                    </button>
                    <button class="btn btn-primary" onclick="MemoryLaneGame.saveMemory()">
                        💾 Lưu kỷ niệm
                    </button>
                </div>
            </div>
        `;

        // Set default date to today
        document.getElementById('memoryDate').value = new Date().toISOString().split('T')[0];
    },

    selectMood(mood, btn) {
        document.getElementById('memoryMood').value = mood;
        document.querySelectorAll('.mood-btn').forEach(b => {
            b.style.background = 'var(--bg-card)';
            b.style.borderColor = 'var(--primary-light)';
        });
        btn.style.background = 'var(--primary-light)';
        btn.style.borderColor = 'var(--primary)';
    },

    selectEmoji(emoji, btn) {
        document.getElementById('memoryEmoji').value = emoji;
        document.querySelectorAll('.emoji-btn').forEach(b => {
            b.style.background = 'var(--bg-card)';
            b.style.borderColor = 'var(--primary-light)';
        });
        btn.style.background = 'var(--primary-light)';
        btn.style.borderColor = 'var(--primary)';
    },

    saveMemory() {
        const title = document.getElementById('memoryTitle').value.trim();
        const date = document.getElementById('memoryDate').value;
        const description = document.getElementById('memoryDesc').value.trim();
        const mood = document.getElementById('memoryMood').value;
        const emoji = document.getElementById('memoryEmoji').value || '💕';

        if (!title) {
            alert('Vui lòng nhập tiêu đề!');
            return;
        }

        if (!date) {
            alert('Vui lòng chọn ngày!');
            return;
        }

        const memories = Storage.load('loveConnection_memories', []);
        memories.push({
            title,
            date,
            description,
            mood,
            emoji,
            createdAt: new Date().toISOString()
        });

        Storage.save('loveConnection_memories', memories);
        this.showToast('💕 Đã lưu kỷ niệm!');
        this.refresh();
    },

    deleteMemory(index) {
        if (confirm('Bạn có chắc muốn xóa kỷ niệm này?')) {
            const memories = Storage.load('loveConnection_memories', []);
            // Sort to match display order
            const sorted = [...memories].sort((a, b) => new Date(b.date) - new Date(a.date));
            const toDelete = sorted[index];

            // Find and remove from original array
            const originalIndex = memories.findIndex(m => m.createdAt === toDelete.createdAt);
            if (originalIndex > -1) {
                memories.splice(originalIndex, 1);
                Storage.save('loveConnection_memories', memories);
                this.refresh();
                this.showToast('🗑️ Đã xóa kỷ niệm');
            }
        }
    },

    refresh() {
        document.getElementById('gameScreen').innerHTML = this.getHTML();
    },

    showToast(message) {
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

        setTimeout(() => toast.remove(), 2000);
    }
};

window.MemoryLaneGame = MemoryLaneGame;
