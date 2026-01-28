/* ============================================
   COUNTDOWN TIMER
   Đếm ngược đến ngày đặc biệt
   ============================================ */

const CountdownGame = {
    countdowns: [],
    intervalId: null,

    init() {
        this.countdowns = Storage.load('loveConnection_countdowns', []);
    },

    getHTML() {
        this.init();

        return `
            <div class="game-header">
                <button class="back-btn" onclick="App.showGamesMenu()">←</button>
                <h2 class="game-header-title">⏰ Đếm Ngược</h2>
            </div>

            <!-- Add New Countdown -->
            <button class="btn btn-primary" style="width: 100%; margin-bottom: 1.5rem;" onclick="CountdownGame.showAddForm()">
                ➕ Thêm ngày đặc biệt
            </button>

            <!-- Countdowns List -->
            <div id="countdownsList">
                ${this.countdowns.length > 0 ? this.renderCountdowns() : this.renderEmptyState()}
            </div>
        `;
    },

    renderEmptyState() {
        return `
            <div class="question-card glass-card" style="text-align: center;">
                <span style="font-size: 4rem; display: block; margin-bottom: 1rem; opacity: 0.5;">📅</span>
                <h3 style="color: var(--text-muted);">Chưa có ngày đặc biệt nào</h3>
                <p style="color: var(--text-muted); margin-top: 0.5rem;">
                    Thêm ngày kỷ niệm, sinh nhật, hoặc sự kiện quan trọng!
                </p>
            </div>
        `;
    },

    renderCountdowns() {
        // Sort by date
        const sorted = [...this.countdowns].sort((a, b) => new Date(a.date) - new Date(b.date));

        return sorted.map((cd, index) => {
            const diff = this.calculateDiff(cd.date);
            const isPast = diff.total < 0;

            return `
                <div class="glass-card" style="padding: 1.5rem; margin-bottom: 1rem; ${isPast ? 'opacity: 0.6;' : ''}">
                    <div style="display: flex; justify-content: space-between; align-items: flex-start;">
                        <div style="display: flex; align-items: center; gap: 0.75rem;">
                            <span style="font-size: 2rem;">${cd.emoji || '📅'}</span>
                            <div>
                                <h4 style="font-size: 1.1rem;">${cd.title}</h4>
                                <p style="color: var(--text-muted); font-size: 0.85rem;">
                                    ${new Date(cd.date).toLocaleDateString('vi-VN')}
                                </p>
                            </div>
                        </div>
                        <button onclick="CountdownGame.deleteCountdown(${index})" style="
                            background: none;
                            border: none;
                            color: var(--text-muted);
                            cursor: pointer;
                            font-size: 1.2rem;
                        ">🗑️</button>
                    </div>
                    
                    ${isPast ? `
                        <div style="margin-top: 1rem; text-align: center; padding: 1rem; background: var(--primary-light); border-radius: var(--border-radius-sm);">
                            <span style="font-size: 1.5rem;">🎉</span>
                            <p style="color: white; font-weight: 600;">Đã qua ${Math.abs(diff.days)} ngày!</p>
                        </div>
                    ` : `
                        <div style="margin-top: 1rem; display: grid; grid-template-columns: repeat(4, 1fr); gap: 0.5rem; text-align: center;">
                            <div style="background: var(--bg-secondary); padding: 0.75rem; border-radius: var(--border-radius-sm);">
                                <div style="font-size: 1.5rem; font-weight: 700; color: var(--primary);" id="days-${index}">${diff.days}</div>
                                <div style="font-size: 0.7rem; color: var(--text-muted);">Ngày</div>
                            </div>
                            <div style="background: var(--bg-secondary); padding: 0.75rem; border-radius: var(--border-radius-sm);">
                                <div style="font-size: 1.5rem; font-weight: 700; color: var(--primary);" id="hours-${index}">${diff.hours}</div>
                                <div style="font-size: 0.7rem; color: var(--text-muted);">Giờ</div>
                            </div>
                            <div style="background: var(--bg-secondary); padding: 0.75rem; border-radius: var(--border-radius-sm);">
                                <div style="font-size: 1.5rem; font-weight: 700; color: var(--primary);" id="mins-${index}">${diff.minutes}</div>
                                <div style="font-size: 0.7rem; color: var(--text-muted);">Phút</div>
                            </div>
                            <div style="background: var(--bg-secondary); padding: 0.75rem; border-radius: var(--border-radius-sm);">
                                <div style="font-size: 1.5rem; font-weight: 700; color: var(--primary);" id="secs-${index}">${diff.seconds}</div>
                                <div style="font-size: 0.7rem; color: var(--text-muted);">Giây</div>
                            </div>
                        </div>
                    `}
                </div>
            `;
        }).join('');
    },

    calculateDiff(targetDate) {
        const now = new Date();
        const target = new Date(targetDate);
        const total = target - now;

        const seconds = Math.floor((total / 1000) % 60);
        const minutes = Math.floor((total / 1000 / 60) % 60);
        const hours = Math.floor((total / (1000 * 60 * 60)) % 24);
        const days = Math.floor(total / (1000 * 60 * 60 * 24));

        return { total, days, hours, minutes, seconds };
    },

    startLiveUpdate() {
        if (this.intervalId) clearInterval(this.intervalId);

        this.intervalId = setInterval(() => {
            this.countdowns.forEach((cd, index) => {
                const diff = this.calculateDiff(cd.date);
                if (diff.total >= 0) {
                    const daysEl = document.getElementById(`days-${index}`);
                    const hoursEl = document.getElementById(`hours-${index}`);
                    const minsEl = document.getElementById(`mins-${index}`);
                    const secsEl = document.getElementById(`secs-${index}`);

                    if (daysEl) daysEl.textContent = diff.days;
                    if (hoursEl) hoursEl.textContent = diff.hours;
                    if (minsEl) minsEl.textContent = diff.minutes;
                    if (secsEl) secsEl.textContent = diff.seconds;
                }
            });
        }, 1000);
    },

    showAddForm() {
        document.getElementById('countdownsList').innerHTML = `
            <div class="glass-card" style="padding: 2rem;">
                <h3 style="margin-bottom: 1.5rem; text-align: center;">📅 Thêm ngày đặc biệt</h3>
                
                <div style="margin-bottom: 1rem;">
                    <label style="display: block; margin-bottom: 0.5rem; font-weight: 600;">📝 Tên sự kiện</label>
                    <input type="text" id="cdTitle" placeholder="Ví dụ: Kỷ niệm 1 năm" style="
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
                    <input type="date" id="cdDate" style="
                        width: 100%;
                        padding: 1rem;
                        border: 2px solid var(--primary-light);
                        border-radius: var(--border-radius-sm);
                        font-size: 1rem;
                        font-family: var(--font-family);
                    ">
                </div>

                <div style="margin-bottom: 1.5rem;">
                    <label style="display: block; margin-bottom: 0.5rem; font-weight: 600;">🎨 Biểu tượng</label>
                    <div style="display: flex; gap: 0.5rem; flex-wrap: wrap;">
                        ${['💕', '🎂', '💍', '🎄', '🎆', '✈️', '🎓', '🏠', '👶', '🎉'].map(emoji => `
                            <button type="button" class="emoji-btn-cd" onclick="CountdownGame.selectEmoji('${emoji}', this)" style="
                                width: 44px;
                                height: 44px;
                                border: 2px solid var(--primary-light);
                                border-radius: 50%;
                                background: var(--bg-card);
                                font-size: 1.3rem;
                                cursor: pointer;
                            ">${emoji}</button>
                        `).join('')}
                    </div>
                    <input type="hidden" id="cdEmoji" value="💕">
                </div>

                <div class="game-actions">
                    <button class="btn btn-secondary" onclick="CountdownGame.refresh()">Hủy</button>
                    <button class="btn btn-primary" onclick="CountdownGame.saveCountdown()">💾 Lưu</button>
                </div>
            </div>
        `;
    },

    selectEmoji(emoji, btn) {
        document.getElementById('cdEmoji').value = emoji;
        document.querySelectorAll('.emoji-btn-cd').forEach(b => {
            b.style.background = 'var(--bg-card)';
            b.style.borderColor = 'var(--primary-light)';
        });
        btn.style.background = 'var(--primary-light)';
        btn.style.borderColor = 'var(--primary)';
    },

    saveCountdown() {
        const title = document.getElementById('cdTitle').value.trim();
        const date = document.getElementById('cdDate').value;
        const emoji = document.getElementById('cdEmoji').value;

        if (!title || !date) {
            alert('Vui lòng nhập đủ thông tin!');
            return;
        }

        this.countdowns.push({ title, date, emoji });
        Storage.save('loveConnection_countdowns', this.countdowns);
        this.refresh();
        this.showToast('✅ Đã thêm!');
    },

    deleteCountdown(index) {
        if (confirm('Xóa ngày này?')) {
            this.countdowns.splice(index, 1);
            Storage.save('loveConnection_countdowns', this.countdowns);
            this.refresh();
        }
    },

    refresh() {
        document.getElementById('gameScreen').innerHTML = this.getHTML();
        this.startLiveUpdate();
    },

    showToast(message) {
        const toast = document.createElement('div');
        toast.style.cssText = `
            position: fixed; bottom: 100px; left: 50%; transform: translateX(-50%);
            background: var(--gradient-primary); color: white;
            padding: 1rem 2rem; border-radius: 30px; font-weight: 600; z-index: 1000;
        `;
        toast.textContent = message;
        document.body.appendChild(toast);
        setTimeout(() => toast.remove(), 2000);
    }
};

window.CountdownGame = CountdownGame;
