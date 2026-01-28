/* ============================================
   SPIN THE WHEEL
   Vòng quay may mắn cho cặp đôi
   ============================================ */

const SpinWheelGame = {
    wheels: {
        activities: {
            name: '🎯 Làm gì bây giờ?',
            items: ['Xem phim', 'Đi ăn', 'Chơi game', 'Đi dạo', 'Ngủ', 'Nấu ăn', 'Massage', 'Karaoke']
        },
        food: {
            name: '🍜 Ăn gì hôm nay?',
            items: ['Phở', 'Bún', 'Cơm', 'Lẩu', 'Pizza', 'Gà rán', 'Bánh mì', 'Sushi']
        },
        movie: {
            name: '🎬 Xem phim gì?',
            items: ['Hành động', 'Tình cảm', 'Hài', 'Kinh dị', 'Hoạt hình', 'Tài liệu', 'Marvel', 'Anime']
        },
        whoFirst: {
            name: '👤 Ai trước?',
            items: ['Người 1', 'Người 2', 'Người 1', 'Người 2', 'Cùng nhau', 'Oẳn tù tì', 'Người 1', 'Người 2']
        },
        punishment: {
            name: '😈 Phạt gì?',
            items: ['Ôm 1 phút', 'Hát 1 bài', 'Nhảy sexy', 'Khen 10 câu', 'Massage', 'Rửa bát', 'Selfie xấu', 'Tỏ tình lại']
        },
        custom: {
            name: '✏️ Tự tạo',
            items: []
        }
    },

    currentWheel: 'activities',
    isSpinning: false,
    rotation: 0,

    getHTML() {
        const wheel = this.wheels[this.currentWheel];
        const colors = ['#FF6B9D', '#8B5CF6', '#F472B6', '#60A5FA', '#34D399', '#FBBF24', '#EC4899', '#A78BFA'];

        return `
            <div class="game-header">
                <button class="back-btn" onclick="App.showGamesMenu()">←</button>
                <h2 class="game-header-title">🎡 Vòng Quay</h2>
            </div>

            <!-- Wheel Selector -->
            <div class="category-selector" style="margin-bottom: 1.5rem;">
                ${Object.keys(this.wheels).filter(k => k !== 'custom').map(key => `
                    <button class="category-btn ${key === this.currentWheel ? 'active' : ''}" 
                        onclick="SpinWheelGame.selectWheel('${key}', this)">
                        ${this.wheels[key].name.split(' ')[0]}
                    </button>
                `).join('')}
            </div>

            <h3 style="text-align: center; margin-bottom: 1rem;">${wheel.name}</h3>

            <!-- Wheel Container -->
            <div style="position: relative; width: 280px; height: 280px; margin: 0 auto;">
                <!-- Pointer -->
                <div style="
                    position: absolute;
                    top: -15px;
                    left: 50%;
                    transform: translateX(-50%);
                    font-size: 2rem;
                    z-index: 10;
                    filter: drop-shadow(0 2px 4px rgba(0,0,0,0.3));
                ">▼</div>
                
                <!-- Wheel -->
                <div id="wheel" style="
                    width: 100%;
                    height: 100%;
                    border-radius: 50%;
                    position: relative;
                    overflow: hidden;
                    box-shadow: 0 0 20px rgba(0,0,0,0.3);
                    transform: rotate(${this.rotation}deg);
                    transition: transform 4s cubic-bezier(0.17, 0.67, 0.12, 0.99);
                ">
                    ${wheel.items.map((item, i) => {
            const angle = 360 / wheel.items.length;
            const rotation = i * angle;
            return `
                            <div style="
                                position: absolute;
                                width: 50%;
                                height: 50%;
                                left: 50%;
                                top: 0;
                                transform-origin: 0% 100%;
                                transform: rotate(${rotation}deg) skewY(${90 - angle}deg);
                                background: ${colors[i % colors.length]};
                                display: flex;
                                align-items: flex-start;
                                justify-content: center;
                                padding-top: 15px;
                            ">
                                <span style="
                                    transform: skewY(${-(90 - angle)}deg) rotate(${angle / 2}deg);
                                    color: white;
                                    font-size: 0.7rem;
                                    font-weight: 600;
                                    text-shadow: 1px 1px 2px rgba(0,0,0,0.3);
                                    white-space: nowrap;
                                ">${item}</span>
                            </div>
                        `;
        }).join('')}
                    
                    <!-- Center -->
                    <div style="
                        position: absolute;
                        top: 50%;
                        left: 50%;
                        transform: translate(-50%, -50%);
                        width: 50px;
                        height: 50px;
                        background: white;
                        border-radius: 50%;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        font-size: 1.5rem;
                        box-shadow: 0 2px 10px rgba(0,0,0,0.2);
                    ">💕</div>
                </div>
            </div>

            <!-- Result -->
            <div id="spinResult" style="text-align: center; margin-top: 1.5rem; min-height: 60px;"></div>

            <!-- Spin Button -->
            <button class="btn btn-primary" id="spinBtn" style="width: 100%; margin-top: 1rem; padding: 1.2rem;" onclick="SpinWheelGame.spin()">
                🎰 QUAY!
            </button>

            <!-- Custom Wheel Option -->
            <button class="btn btn-secondary" style="width: 100%; margin-top: 1rem;" onclick="SpinWheelGame.showCustomForm()">
                ✏️ Tạo vòng quay riêng
            </button>
        `;
    },

    selectWheel(wheelKey, btn) {
        this.currentWheel = wheelKey;
        this.rotation = 0;
        document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        document.getElementById('gameScreen').innerHTML = this.getHTML();
    },

    spin() {
        if (this.isSpinning) return;

        const wheel = this.wheels[this.currentWheel];
        if (wheel.items.length === 0) {
            alert('Vòng quay trống! Hãy thêm items.');
            return;
        }

        this.isSpinning = true;
        document.getElementById('spinBtn').disabled = true;
        document.getElementById('spinResult').innerHTML = '';

        // Calculate random rotation (at least 5 full spins + random position)
        const spins = 5 + Math.random() * 3;
        const extraDegrees = Math.random() * 360;
        this.rotation += spins * 360 + extraDegrees;

        // Apply rotation
        const wheelEl = document.getElementById('wheel');
        wheelEl.style.transform = `rotate(${this.rotation}deg)`;

        // Show result after spin
        setTimeout(() => {
            const angle = 360 / wheel.items.length;
            const normalizedRotation = this.rotation % 360;
            const index = Math.floor((360 - normalizedRotation + angle / 2) % 360 / angle) % wheel.items.length;
            const result = wheel.items[index];

            document.getElementById('spinResult').innerHTML = `
                <div class="glass-card" style="padding: 1.5rem; background: var(--gradient-love); color: white;">
                    <h3 style="font-size: 1.5rem;">🎉 ${result}!</h3>
                </div>
            `;

            this.isSpinning = false;
            document.getElementById('spinBtn').disabled = false;
        }, 4000);
    },

    showCustomForm() {
        const existing = this.wheels.custom.items.join('\n');

        document.getElementById('spinResult').innerHTML = `
            <div class="glass-card" style="padding: 1.5rem; text-align: left;">
                <h4 style="margin-bottom: 1rem;">✏️ Tạo vòng quay riêng</h4>
                <p style="font-size: 0.85rem; color: var(--text-secondary); margin-bottom: 1rem;">
                    Nhập mỗi lựa chọn trên một dòng (tối đa 8):
                </p>
                <textarea id="customItems" rows="8" placeholder="Ví dụ:
Xem Netflix
Đi café
Nấu ăn
Chơi board game" style="
                    width: 100%;
                    padding: 1rem;
                    border: 2px solid var(--primary-light);
                    border-radius: var(--border-radius-sm);
                    font-size: 1rem;
                    font-family: var(--font-family);
                    resize: vertical;
                ">${existing}</textarea>
                <button class="btn btn-primary" style="width: 100%; margin-top: 1rem;" onclick="SpinWheelGame.saveCustomWheel()">
                    💾 Lưu và Quay
                </button>
            </div>
        `;
    },

    saveCustomWheel() {
        const text = document.getElementById('customItems').value.trim();
        const items = text.split('\n').filter(i => i.trim()).slice(0, 8);

        if (items.length < 2) {
            alert('Cần ít nhất 2 lựa chọn!');
            return;
        }

        this.wheels.custom.items = items;
        this.currentWheel = 'custom';
        this.rotation = 0;
        document.getElementById('gameScreen').innerHTML = this.getHTML();
    }
};

window.SpinWheelGame = SpinWheelGame;
