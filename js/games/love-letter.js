/* ============================================
   LOVE LETTER GENERATOR
   Tạo thư tình với templates đẹp
   ============================================ */

const LoveLetterGame = {
    templates: [
        {
            id: 'romantic',
            name: '💕 Lãng mạn',
            greeting: 'Gửi {name} yêu thương của anh/em,',
            body: [
                'Anh/Em muốn nói với {name} rằng mỗi ngày bên {name} là một món quà tuyệt vời nhất cuộc đời anh/em.',
                'Từ khi có {name}, cuộc sống của anh/em trở nên ý nghĩa hơn bao giờ hết.',
                '{name} là ánh sáng soi đường cho anh/em, là niềm vui mỗi sớm mai.',
            ],
            closing: 'Yêu {name} nhiều lắm,',
            emoji: '💕'
        },
        {
            id: 'sweet',
            name: '🍬 Ngọt ngào',
            greeting: '{name} ơi,',
            body: [
                'Biết không, mỗi khi nghĩ về {name}, anh/em lại mỉm cười một mình như người ngốc vậy đó.',
                '{name} là người khiến tim anh/em đập nhanh hơn, khiến anh/em muốn trở thành phiên bản tốt nhất của mình.',
                'Cảm ơn {name} vì đã xuất hiện trong cuộc đời anh/em.',
            ],
            closing: 'Của riêng {name},',
            emoji: '🍬'
        },
        {
            id: 'funny',
            name: '😂 Hài hước',
            greeting: 'Ê {name}!',
            body: [
                'Biết tại sao anh/em thích {name} không? Vì {name} chịu được anh/em - đó là siêu năng lực đấy! 😂',
                'Nói thật nhé, anh/em thích {name} còn hơn thích pizza. Mà anh/em yêu pizza lắm luôn á!',
                '{name} là người duy nhất mà anh/em muốn chia sẻ đồ ăn cùng. Đó là tình yêu đích thực rồi!',
            ],
            closing: 'Từ người yêu pizza và yêu {name},',
            emoji: '😂'
        },
        {
            id: 'apology',
            name: '💔 Xin lỗi',
            greeting: '{name} thương,',
            body: [
                'Anh/Em biết mình đã sai. Anh/Em xin lỗi {name} vì những gì đã xảy ra.',
                'Anh/Em không muốn mất {name}. {name} là điều quan trọng nhất với anh/em.',
                'Cho anh/em một cơ hội để sửa đổi nhé. Anh/Em hứa sẽ cố gắng hơn.',
            ],
            closing: 'Xin lỗi và yêu {name},',
            emoji: '💔'
        },
        {
            id: 'anniversary',
            name: '🎂 Kỷ niệm',
            greeting: '{name} yêu quý,',
            body: [
                'Hôm nay là một ngày đặc biệt - ngày kỷ niệm của chúng mình!',
                'Cảm ơn {name} vì đã bên cạnh anh/em suốt thời gian qua. Mỗi khoảnh khắc bên {name} đều là kỷ niệm đẹp.',
                'Anh/Em mong chúng mình sẽ có thêm nhiều, nhiều năm bên nhau nữa.',
            ],
            closing: 'Mãi yêu {name},',
            emoji: '🎂'
        },
        {
            id: 'miss',
            name: '🥺 Nhớ nhung',
            greeting: '{name} ơi,',
            body: [
                'Hôm nay anh/em nhớ {name} quá. Ước gì {name} ở đây bên cạnh anh/em.',
                'Mỗi lúc xa {name}, anh/em mới thấy {name} quan trọng với mình biết bao.',
                'Mong sớm được gặp lại {name}. Nhớ {name} nhiều lắm.',
            ],
            closing: 'Đang nhớ {name},',
            emoji: '🥺'
        }
    ],

    customPhrases: [
        'Anh/Em yêu nụ cười của {name}.',
        '{name} là điều tuyệt vời nhất từng xảy ra với anh/em.',
        'Cuộc sống có {name} thật sự rất hạnh phúc.',
        'Anh/Em muốn nắm tay {name} đi hết cuộc đời này.',
        'Mỗi ngày bên {name} là một ngày đáng nhớ.',
        '{name} làm anh/em muốn trở thành người tốt hơn.',
        'Anh/Em không thể tưởng tượng cuộc sống thiếu {name}.',
        'Tim anh/em chỉ đập cho mình {name} thôi.',
    ],

    selectedTemplate: null,
    recipientName: '',

    // ============================================
    // GET HTML TEMPLATE
    // ============================================

    getHTML() {
        const coupleData = Storage.getCoupleData();

        return `
            <div class="game-header">
                <button class="back-btn" onclick="App.showGamesMenu()">←</button>
                <h2 class="game-header-title">💌 Thư Tình</h2>
            </div>

            <div id="letterContent">
                ${this.getTemplateSelector(coupleData)}
            </div>
        `;
    },

    getTemplateSelector(coupleData) {
        return `
            <div class="question-card glass-card" style="text-align: center;">
                <span style="font-size: 3rem; display: block; margin-bottom: 1rem;">💌</span>
                <h3 style="margin-bottom: 0.5rem;">Viết thư cho ai?</h3>
                <p style="color: var(--text-secondary); margin-bottom: 1.5rem;">Chọn người nhận thư tình</p>
                
                <div class="choice-container" style="flex-direction: row; gap: 1rem; margin-bottom: 1.5rem;">
                    <button class="choice-btn" style="flex: 1;" onclick="LoveLetterGame.setRecipient('${coupleData.player1 || 'Người yêu'}')">
                        💜 ${coupleData.player1 || 'Người 1'}
                    </button>
                    <button class="choice-btn" style="flex: 1;" onclick="LoveLetterGame.setRecipient('${coupleData.player2 || 'Người yêu'}')">
                        💜 ${coupleData.player2 || 'Người 2'}
                    </button>
                </div>
            </div>
        `;
    },

    setRecipient(name) {
        this.recipientName = name;
        this.showTemplates();
    },

    showTemplates() {
        document.getElementById('letterContent').innerHTML = `
            <div style="text-align: center; margin-bottom: 1.5rem;">
                <p style="color: var(--text-secondary);">Viết thư cho</p>
                <h3 style="color: var(--primary);">${this.recipientName} 💕</h3>
            </div>

            <h4 style="margin-bottom: 1rem;">📝 Chọn mẫu thư:</h4>
            
            <div class="games-grid">
                ${this.templates.map(t => `
                    <div class="game-card glass-card" onclick="LoveLetterGame.selectTemplate('${t.id}')">
                        <div class="game-icon">${t.emoji}</div>
                        <h3 class="game-title">${t.name}</h3>
                    </div>
                `).join('')}
            </div>

            <div style="margin-top: 1.5rem;">
                <button class="btn btn-secondary" style="width: 100%;" onclick="LoveLetterGame.showCustomEditor()">
                    ✏️ Tự viết từ đầu
                </button>
            </div>
        `;
    },

    selectTemplate(templateId) {
        this.selectedTemplate = this.templates.find(t => t.id === templateId);
        this.showLetterEditor();
    },

    showLetterEditor() {
        const t = this.selectedTemplate;
        const name = this.recipientName;

        // Replace {name} placeholders
        const greeting = t.greeting.replace(/{name}/g, name);
        const body = t.body.map(p => p.replace(/{name}/g, name)).join('\n\n');
        const closing = t.closing.replace(/{name}/g, name);

        // Random custom phrase
        const randomPhrase = this.customPhrases[Math.floor(Math.random() * this.customPhrases.length)]
            .replace(/{name}/g, name);

        document.getElementById('letterContent').innerHTML = `
            <div class="glass-card" style="padding: 2rem; background: linear-gradient(180deg, #FFF5F7 0%, #FFFFFF 100%);">
                <div style="text-align: center; margin-bottom: 1.5rem;">
                    <span style="font-size: 2rem;">${t.emoji}</span>
                </div>
                
                <div style="font-family: 'Quicksand', cursive; line-height: 1.8;">
                    <p style="font-weight: 600; margin-bottom: 1rem;">${greeting}</p>
                    
                    <textarea id="letterBody" style="
                        width: 100%;
                        min-height: 200px;
                        border: none;
                        background: transparent;
                        font-family: inherit;
                        font-size: 1rem;
                        line-height: 1.8;
                        resize: vertical;
                        color: var(--text-primary);
                    ">${body}

${randomPhrase}</textarea>
                    
                    <p style="font-weight: 600; margin-top: 1rem;">${closing}</p>
                    <p style="font-style: italic; color: var(--primary);">- Người yêu của ${name} -</p>
                </div>
            </div>

            <div class="game-actions" style="margin-top: 1.5rem;">
                <button class="btn btn-secondary" onclick="LoveLetterGame.showTemplates()">
                    ← Đổi mẫu
                </button>
                <button class="btn btn-primary" onclick="LoveLetterGame.shareLetter()">
                    📤 Chia sẻ
                </button>
            </div>

            <button class="btn btn-primary" style="width: 100%; margin-top: 1rem; background: var(--gradient-secondary);" onclick="LoveLetterGame.copyLetter()">
                📋 Copy thư
            </button>
        `;
    },

    showCustomEditor() {
        const name = this.recipientName;

        document.getElementById('letterContent').innerHTML = `
            <div class="glass-card" style="padding: 2rem; background: linear-gradient(180deg, #FFF5F7 0%, #FFFFFF 100%);">
                <div style="text-align: center; margin-bottom: 1.5rem;">
                    <span style="font-size: 2rem;">✏️💕</span>
                </div>
                
                <div style="font-family: 'Quicksand', cursive; line-height: 1.8;">
                    <input type="text" id="letterGreeting" value="Gửi ${name} yêu thương," style="
                        width: 100%;
                        border: none;
                        background: transparent;
                        font-family: inherit;
                        font-size: 1rem;
                        font-weight: 600;
                        margin-bottom: 1rem;
                        color: var(--text-primary);
                    ">
                    
                    <textarea id="letterBody" placeholder="Viết những gì trong tim bạn..." style="
                        width: 100%;
                        min-height: 250px;
                        border: none;
                        background: transparent;
                        font-family: inherit;
                        font-size: 1rem;
                        line-height: 1.8;
                        resize: vertical;
                        color: var(--text-primary);
                    "></textarea>
                    
                    <input type="text" id="letterClosing" value="Yêu ${name} nhiều lắm," style="
                        width: 100%;
                        border: none;
                        background: transparent;
                        font-family: inherit;
                        font-size: 1rem;
                        font-weight: 600;
                        margin-top: 1rem;
                        color: var(--text-primary);
                    ">
                </div>
            </div>

            <!-- Suggested phrases -->
            <div class="glass-card" style="padding: 1rem; margin-top: 1rem;">
                <p style="font-size: 0.9rem; color: var(--text-secondary); margin-bottom: 0.5rem;">💡 Gợi ý:</p>
                <div style="display: flex; flex-wrap: wrap; gap: 0.5rem;">
                    ${this.customPhrases.slice(0, 4).map(p => `
                        <button onclick="LoveLetterGame.addPhrase('${p.replace(/{name}/g, name).replace(/'/g, "\\'")}')" 
                            style="padding: 0.5rem 0.75rem; background: var(--primary-light); border: none; border-radius: 20px; font-size: 0.8rem; cursor: pointer; color: white;">
                            + ${p.replace(/{name}/g, name).substring(0, 25)}...
                        </button>
                    `).join('')}
                </div>
            </div>

            <div class="game-actions" style="margin-top: 1.5rem;">
                <button class="btn btn-secondary" onclick="LoveLetterGame.showTemplates()">
                    ← Chọn mẫu
                </button>
                <button class="btn btn-primary" onclick="LoveLetterGame.copyLetter()">
                    📋 Copy thư
                </button>
            </div>
        `;
    },

    addPhrase(phrase) {
        const textarea = document.getElementById('letterBody');
        textarea.value += '\n\n' + phrase;
        textarea.focus();
    },

    copyLetter() {
        const greeting = document.getElementById('letterGreeting')?.value || '';
        const body = document.getElementById('letterBody').value;
        const closing = document.getElementById('letterClosing')?.value || '';

        const fullLetter = `${greeting}\n\n${body}\n\n${closing}`;

        navigator.clipboard.writeText(fullLetter).then(() => {
            this.showToast('📋 Đã copy thư!');
        }).catch(() => {
            // Fallback
            const textarea = document.createElement('textarea');
            textarea.value = fullLetter;
            document.body.appendChild(textarea);
            textarea.select();
            document.execCommand('copy');
            document.body.removeChild(textarea);
            this.showToast('📋 Đã copy thư!');
        });
    },

    shareLetter() {
        const body = document.getElementById('letterBody').value;

        if (navigator.share) {
            navigator.share({
                title: '💌 Thư tình',
                text: body
            }).catch(() => { });
        } else {
            this.copyLetter();
        }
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

        setTimeout(() => {
            toast.remove();
        }, 2000);
    }
};

window.LoveLetterGame = LoveLetterGame;
