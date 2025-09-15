class ConversationManager {
    constructor() {
        this.conversations = this.loadConversations();
        this.currentEditId = null;
        this.initializeElements();
        this.bindEvents();
        this.renderConversations();
        this.initializeSampleData();
    }

    initializeElements() {
        this.conversationList = document.getElementById('conversation-list');
        this.noConversationsDiv = document.getElementById('no-conversations');
        this.modal = document.getElementById('conversation-modal');
        this.modalTitle = document.getElementById('modal-title');
        this.form = document.getElementById('conversation-form');
        this.searchInput = document.getElementById('search-input');
        
        // Form elements
        this.titleInput = document.getElementById('conversation-title');
        this.contentInput = document.getElementById('conversation-content');
        this.dateInput = document.getElementById('conversation-date');
        
        // Set default date to now
        this.dateInput.value = new Date().toISOString().slice(0, 16);
    }

    bindEvents() {
        // Add conversation button
        document.getElementById('add-conversation').addEventListener('click', () => {
            this.openModal();
        });

        // Clear all button
        document.getElementById('clear-all').addEventListener('click', () => {
            this.clearAllConversations();
        });

        // Search functionality
        this.searchInput.addEventListener('input', (e) => {
            this.filterConversations(e.target.value);
        });

        // Modal events
        document.querySelector('.close').addEventListener('click', () => {
            this.closeModal();
        });

        document.getElementById('cancel-btn').addEventListener('click', () => {
            this.closeModal();
        });

        // Form submission
        this.form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.saveConversation();
        });

        // Close modal when clicking outside
        window.addEventListener('click', (e) => {
            if (e.target === this.modal) {
                this.closeModal();
            }
        });
    }

    loadConversations() {
        const stored = localStorage.getItem('gpt-conversations');
        return stored ? JSON.parse(stored) : [];
    }

    saveConversations() {
        localStorage.setItem('gpt-conversations', JSON.stringify(this.conversations));
    }

    initializeSampleData() {
        if (this.conversations.length === 0) {
            const sampleConversations = [
                {
                    id: Date.now() + 1,
                    title: "GPT와의 첫 번째 대화",
                    content: "사용자: 안녕하세요! GPT에 대해 알려주세요.\n\nGPT: 안녕하세요! GPT(Generative Pre-trained Transformer)는 OpenAI에서 개발한 언어 모델입니다. 자연어 처리, 텍스트 생성, 질문 답변 등 다양한 작업을 수행할 수 있습니다.\n\n사용자: 어떤 일들을 도와드릴 수 있나요?\n\nGPT: 저는 다음과 같은 일들을 도와드릴 수 있습니다:\n- 질문 답변\n- 텍스트 작성 및 편집\n- 번역\n- 코딩 도움\n- 창작 활동 지원\n- 학습 자료 설명\n그 외에도 많은 일들을 도와드릴 수 있습니다!",
                    date: new Date(Date.now() - 86400000).toISOString()
                },
                {
                    id: Date.now() + 2,
                    title: "프로그래밍 관련 질문",
                    content: "사용자: JavaScript에서 배열을 다루는 방법을 알려주세요.\n\nGPT: JavaScript에서 배열을 다루는 주요 메서드들을 소개해드리겠습니다:\n\n1. push() - 배열 끝에 요소 추가\n2. pop() - 배열 끝에서 요소 제거\n3. shift() - 배열 처음에서 요소 제거\n4. unshift() - 배열 처음에 요소 추가\n5. map() - 각 요소를 변환하여 새 배열 생성\n6. filter() - 조건에 맞는 요소들로 새 배열 생성\n7. reduce() - 배열을 하나의 값으로 축약\n\n예시 코드:\n```javascript\nconst numbers = [1, 2, 3, 4, 5];\nconst doubled = numbers.map(n => n * 2);\nconst evens = numbers.filter(n => n % 2 === 0);\n```",
                    date: new Date(Date.now() - 43200000).toISOString()
                },
                {
                    id: Date.now() + 3,
                    title: "학습 계획 수립",
                    content: "사용자: 웹 개발을 배우고 싶은데 어떤 순서로 공부해야 할까요?\n\nGPT: 웹 개발 학습을 위한 단계적 로드맵을 제안해드립니다:\n\n**1단계: 기초 (HTML, CSS)**\n- HTML 태그와 구조 이해\n- CSS 스타일링과 레이아웃\n- 반응형 웹 디자인\n\n**2단계: 동적 기능 (JavaScript)**\n- JavaScript 기본 문법\n- DOM 조작\n- 이벤트 처리\n\n**3단계: 심화 학습**\n- 프레임워크 (React, Vue, Angular 중 선택)\n- 백엔드 기초 (Node.js 또는 다른 언어)\n- 데이터베이스 기초\n\n**4단계: 실전 프로젝트**\n- 포트폴리오 웹사이트 제작\n- 실제 서비스 개발\n- 배포 및 운영\n\n각 단계마다 실습 프로젝트를 통해 경험을 쌓는 것이 중요합니다!",
                    date: new Date().toISOString()
                }
            ];
            
            this.conversations = sampleConversations;
            this.saveConversations();
        }
    }

    openModal(conversation = null) {
        if (conversation) {
            this.currentEditId = conversation.id;
            this.modalTitle.textContent = '대화 수정';
            this.titleInput.value = conversation.title;
            this.contentInput.value = conversation.content;
            this.dateInput.value = new Date(conversation.date).toISOString().slice(0, 16);
        } else {
            this.currentEditId = null;
            this.modalTitle.textContent = '새 대화 추가';
            this.form.reset();
            this.dateInput.value = new Date().toISOString().slice(0, 16);
        }
        this.modal.style.display = 'flex';
    }

    closeModal() {
        this.modal.style.display = 'none';
        this.currentEditId = null;
        this.form.reset();
    }

    saveConversation() {
        const title = this.titleInput.value.trim();
        const content = this.contentInput.value.trim();
        const date = this.dateInput.value;

        if (!title || !content || !date) {
            alert('모든 필드를 입력해주세요.');
            return;
        }

        const conversation = {
            id: this.currentEditId || Date.now(),
            title,
            content,
            date: new Date(date).toISOString()
        };

        if (this.currentEditId) {
            // Edit existing conversation
            const index = this.conversations.findIndex(c => c.id === this.currentEditId);
            if (index !== -1) {
                this.conversations[index] = conversation;
            }
        } else {
            // Add new conversation
            this.conversations.unshift(conversation);
        }

        this.saveConversations();
        this.renderConversations();
        this.closeModal();
    }

    deleteConversation(id) {
        if (confirm('이 대화를 삭제하시겠습니까?')) {
            this.conversations = this.conversations.filter(c => c.id !== id);
            this.saveConversations();
            this.renderConversations();
        }
    }

    clearAllConversations() {
        if (confirm('모든 대화를 삭제하시겠습니까? 이 작업은 되돌릴 수 없습니다.')) {
            this.conversations = [];
            this.saveConversations();
            this.renderConversations();
        }
    }

    filterConversations(searchTerm) {
        const filtered = searchTerm
            ? this.conversations.filter(c => 
                c.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                c.content.toLowerCase().includes(searchTerm.toLowerCase())
            )
            : this.conversations;
        
        this.renderConversations(filtered);
    }

    formatDate(dateString) {
        const date = new Date(dateString);
        const now = new Date();
        const diffTime = Math.abs(now - date);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        if (diffDays === 1) {
            return '오늘';
        } else if (diffDays === 2) {
            return '어제';
        } else if (diffDays <= 7) {
            return `${diffDays - 1}일 전`;
        } else {
            return date.toLocaleDateString('ko-KR', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            });
        }
    }

    truncateContent(content, maxLength = 200) {
        if (content.length <= maxLength) {
            return content;
        }
        return content.substr(0, maxLength) + '...';
    }

    renderConversations(conversations = null) {
        const toRender = conversations || this.conversations;
        
        if (toRender.length === 0) {
            this.conversationList.style.display = 'none';
            this.noConversationsDiv.style.display = 'block';
            return;
        }

        this.conversationList.style.display = 'grid';
        this.noConversationsDiv.style.display = 'none';

        this.conversationList.innerHTML = toRender.map(conversation => `
            <div class="conversation-item">
                <div class="conversation-header">
                    <div>
                        <div class="conversation-title">${this.escapeHtml(conversation.title)}</div>
                        <div class="conversation-date">${this.formatDate(conversation.date)}</div>
                    </div>
                    <div class="conversation-actions">
                        <button class="btn btn-small btn-secondary" onclick="conversationManager.openModal(${JSON.stringify(conversation).replace(/"/g, '&quot;')})">수정</button>
                        <button class="btn btn-small btn-danger" onclick="conversationManager.deleteConversation(${conversation.id})">삭제</button>
                    </div>
                </div>
                <div class="conversation-preview">${this.escapeHtml(this.truncateContent(conversation.content))}</div>
            </div>
        `).join('');
    }

    escapeHtml(text) {
        const map = {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#039;'
        };
        return text.replace(/[&<>"']/g, m => map[m]);
    }
}

// Initialize the conversation manager when the page loads
document.addEventListener('DOMContentLoaded', () => {
    window.conversationManager = new ConversationManager();
});