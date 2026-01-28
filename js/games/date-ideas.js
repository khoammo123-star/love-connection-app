/* ============================================
   DATE IDEAS GENERATOR
   Gợi ý địa điểm hẹn hò ngẫu nhiên
   ============================================ */

const DateIdeasGame = {
    ideas: [
        // Romantic
        { category: 'romantic', icon: '🌹', title: 'Picnic dưới ánh trăng', description: 'Chuẩn bị đồ ăn nhẹ, trải chăn và ngắm sao cùng nhau', budget: '💰' },
        { category: 'romantic', icon: '🕯️', title: 'Bữa tối nến tại nhà', description: 'Tự nấu ăn, thắp nến và bật nhạc romantic', budget: '💰' },
        { category: 'romantic', icon: '🌅', title: 'Xem bình minh/hoàng hôn', description: 'Dậy sớm hoặc chọn địa điểm đẹp để ngắm', budget: '💰' },
        { category: 'romantic', icon: '💐', title: 'Đi chợ hoa cùng nhau', description: 'Chọn hoa và trang trí nhà', budget: '💰💰' },
        { category: 'romantic', icon: '📷', title: 'Chụp ảnh couple', description: 'Tìm background đẹp và chụp ảnh kỷ niệm', budget: '💰' },

        // Adventure
        { category: 'adventure', icon: '🚴', title: 'Đạp xe quanh thành phố', description: 'Thuê xe đạp và khám phá những con đường mới', budget: '💰💰' },
        { category: 'adventure', icon: '🥾', title: 'Leo núi/Trekking', description: 'Chọn một ngọn đồi gần và chinh phục cùng nhau', budget: '💰💰' },
        { category: 'adventure', icon: '🏊', title: 'Đi bơi', description: 'Hồ bơi hoặc bãi biển gần nhất', budget: '💰💰' },
        { category: 'adventure', icon: '🎢', title: 'Công viên giải trí', description: 'Thử các trò chơi cảm giác mạnh', budget: '💰💰💰' },
        { category: 'adventure', icon: '🏕️', title: 'Camping qua đêm', description: 'Thuê lều hoặc glamping', budget: '💰💰💰' },

        // Chill
        { category: 'chill', icon: '🎬', title: 'Marathon phim', description: 'Chọn series yêu thích và xem cả ngày', budget: '💰' },
        { category: 'chill', icon: '🎮', title: 'Chơi game cùng nhau', description: 'Board game, video game hoặc mobile game', budget: '💰' },
        { category: 'chill', icon: '📚', title: 'Đọc sách cùng nhau', description: 'Mỗi người đọc một cuốn và chia sẻ', budget: '💰' },
        { category: 'chill', icon: '🧘', title: 'Yoga/Thiền cùng nhau', description: 'Tập yoga tại nhà theo YouTube', budget: '💰' },
        { category: 'chill', icon: '🛁', title: 'Spa tại nhà', description: 'Đắp mặt nạ, massage cho nhau', budget: '💰' },

        // Food
        { category: 'food', icon: '🍳', title: 'Nấu ăn cùng nhau', description: 'Chọn món mới và thử nấu', budget: '💰💰' },
        { category: 'food', icon: '🍰', title: 'Làm bánh', description: 'Bánh kem, cookies hoặc cupcakes', budget: '💰💰' },
        { category: 'food', icon: '🍜', title: 'Food tour', description: 'Thử các quán ăn mới trong khu phố', budget: '💰💰💰' },
        { category: 'food', icon: '☕', title: 'Cafe hopping', description: 'Khám phá các quán cafe aesthetic', budget: '💰💰' },
        { category: 'food', icon: '🍦', title: 'Ăn kem dạo phố', description: 'Mua kem và đi bộ tâm sự', budget: '💰' },

        // Creative
        { category: 'creative', icon: '🎨', title: 'Vẽ tranh cùng nhau', description: 'Mua màu vẽ và canvas, vẽ chân dung nhau', budget: '💰💰' },
        { category: 'creative', icon: '🏺', title: 'Làm gốm', description: 'Tham gia workshop làm gốm', budget: '💰💰💰' },
        { category: 'creative', icon: '🎤', title: 'Karaoke', description: 'Hát những bài yêu thích cùng nhau', budget: '💰💰' },
        { category: 'creative', icon: '💃', title: 'Học nhảy', description: 'Học một điệu nhảy qua YouTube', budget: '💰' },
        { category: 'creative', icon: '📝', title: 'Viết thư cho tương lai', description: 'Viết thư và hẹn 1 năm sau mở ra đọc', budget: '💰' },
    ],

    currentIdea: null,

    getHTML() {
        return `
            <div class="game-header">
                <button class="back-btn" onclick="App.showGamesMenu()">←</button>
                <h2 class="game-header-title">💡 Ý Tưởng Hẹn Hò</h2>
            </div>

            <!-- Category Filter -->
            <div class="category-selector" style="margin-bottom: 1.5rem;">
                <button class="category-btn active" data-cat="all" onclick="DateIdeasGame.filterCategory('all', this)">🎲 Tất cả</button>
                <button class="category-btn" data-cat="romantic" onclick="DateIdeasGame.filterCategory('romantic', this)">🌹 Lãng mạn</button>
                <button class="category-btn" data-cat="adventure" onclick="DateIdeasGame.filterCategory('adventure', this)">🚴 Phiêu lưu</button>
                <button class="category-btn" data-cat="chill" onclick="DateIdeasGame.filterCategory('chill', this)">😌 Chill</button>
                <button class="category-btn" data-cat="food" onclick="DateIdeasGame.filterCategory('food', this)">🍜 Ẩm thực</button>
                <button class="category-btn" data-cat="creative" onclick="DateIdeasGame.filterCategory('creative', this)">🎨 Sáng tạo</button>
            </div>

            <!-- Spin Result -->
            <div id="dateIdeaResult">
                <div class="question-card glass-card" style="text-align: center;">
                    <span style="font-size: 4rem; display: block; margin-bottom: 1rem;">🎰</span>
                    <h3 style="color: var(--text-muted);">Nhấn nút để nhận gợi ý!</h3>
                </div>
            </div>

            <!-- Spin Button -->
            <button class="btn btn-primary" style="width: 100%; margin-top: 1.5rem; padding: 1.2rem;" onclick="DateIdeasGame.spin()">
                🎲 Quay ngẫu nhiên
            </button>

            <!-- Quick Ideas List -->
            <div style="margin-top: 2rem;">
                <h4 style="margin-bottom: 1rem;">📋 Tất cả ý tưởng</h4>
                <div id="ideasList" style="display: flex; flex-direction: column; gap: 0.75rem;">
                    ${this.renderIdeasList(this.ideas)}
                </div>
            </div>
        `;
    },

    renderIdeasList(ideas) {
        return ideas.map(idea => `
            <div class="glass-card" style="padding: 1rem; display: flex; align-items: center; gap: 1rem;">
                <span style="font-size: 1.8rem;">${idea.icon}</span>
                <div style="flex: 1;">
                    <h4 style="font-size: 0.95rem; margin-bottom: 0.2rem;">${idea.title}</h4>
                    <p style="font-size: 0.8rem; color: var(--text-secondary);">${idea.description}</p>
                </div>
                <span style="font-size: 0.8rem;">${idea.budget}</span>
            </div>
        `).join('');
    },

    filterCategory(category, btn) {
        document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filtered = category === 'all'
            ? this.ideas
            : this.ideas.filter(i => i.category === category);

        document.getElementById('ideasList').innerHTML = this.renderIdeasList(filtered);
    },

    spin() {
        const result = document.getElementById('dateIdeaResult');

        // Spinning animation
        let spins = 0;
        const spinInterval = setInterval(() => {
            const randomIdea = this.ideas[Math.floor(Math.random() * this.ideas.length)];
            result.innerHTML = `
                <div class="question-card glass-card" style="text-align: center; animation: shake 0.1s ease-in-out;">
                    <span style="font-size: 4rem; display: block; margin-bottom: 1rem;">${randomIdea.icon}</span>
                    <h3>${randomIdea.title}</h3>
                </div>
            `;
            spins++;

            if (spins >= 15) {
                clearInterval(spinInterval);
                this.showResult();
            }
        }, 100);
    },

    showResult() {
        const idea = this.ideas[Math.floor(Math.random() * this.ideas.length)];
        this.currentIdea = idea;

        const result = document.getElementById('dateIdeaResult');
        result.innerHTML = `
            <div class="result-card glass-card" style="background: var(--gradient-love); color: white; text-align: center;">
                <span style="font-size: 4rem; display: block; margin-bottom: 1rem;">${idea.icon}</span>
                <h2 style="font-size: 1.5rem; margin-bottom: 0.5rem;">${idea.title}</h2>
                <p style="opacity: 0.9; margin-bottom: 1rem;">${idea.description}</p>
                <div style="display: inline-flex; gap: 1rem; flex-wrap: wrap; justify-content: center;">
                    <span style="background: rgba(255,255,255,0.2); padding: 0.5rem 1rem; border-radius: 20px;">
                        ${idea.budget} Budget
                    </span>
                    <span style="background: rgba(255,255,255,0.2); padding: 0.5rem 1rem; border-radius: 20px;">
                        ${idea.category === 'romantic' ? '🌹 Lãng mạn' :
                idea.category === 'adventure' ? '🚴 Phiêu lưu' :
                    idea.category === 'chill' ? '😌 Chill' :
                        idea.category === 'food' ? '🍜 Ẩm thực' : '🎨 Sáng tạo'}
                    </span>
                </div>
            </div>
        `;
    }
};

window.DateIdeasGame = DateIdeasGame;
