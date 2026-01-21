class EndingChecker {
    constructor() {
        this.text = "Много интересн*__* открытий сделали учёные на древн*__* египетск*__* земле. Самым больш*__* чудом Египта были пирамиды – удивительн*__* искусственн*__* горы – гробницы древн*__* египетск*__* царей. Эти величественн*__* горы отличались необычайн*__* размерами, правильн*__* формой и строгостью очертаний. Пирамиды донесли до наших дней память о замечательн*__* строителях Древнего Египта, о высок*__* инженерн*__* искусстве египтян.";
        
        this.correctEndings = ["ых", "ей", "ой", "им", "ые", "ые", "их", "их", "ые", "ыми", "ой", "ых", "ом", "ом"];
        
        this.inputs = [];
        this.userAnswers = [];
        this.isChecked = false;
        this.correctCount = 0;
        
        this.init();
    }
    
    init() {
        this.loadState();
        this.renderText();
        this.setupEventListeners();
        if (this.isChecked) {
            this.showSavedResults();
        }
    }
    
    renderText() {
        const container = document.getElementById('textContainer');
        let html = '';
        let inputIndex = 0;
        
        const parts = this.text.split('*__*');
        
        parts.forEach((part, index) => {
            html += part;
            
            if (index < parts.length - 1) {
                const savedAnswer = this.userAnswers[inputIndex] || '';
                if (this.isChecked) {
                    const userAnswer = savedAnswer;
                    const correctAnswer = this.correctEndings[inputIndex];
                    
                    if (userAnswer === correctAnswer) {
                        html += `<span class="correct">${userAnswer}</span>`;
                    } else {
                        html += `<span class="incorrect">${userAnswer || '...'}</span>`;
                    }
                } else {
                    html += `
                        <span class="input-container">
                            <input type="text" 
                                   class="ending-input" 
                                   data-index="${inputIndex}"
                                   maxlength="3" 
                                   value="${savedAnswer}"
                                   placeholder="...">
                        </span>
                    `;
                }
                inputIndex++;
            }
        });
        
        container.innerHTML = html;
        
        this.inputs = container.querySelectorAll('.ending-input');
    }
    
    setupEventListeners() {
        document.getElementById('checkBtn').addEventListener('click', () => this.check());
        document.addEventListener('input', (e) => {
            if (e.target.classList.contains('ending-input')) {
                const index = parseInt(e.target.dataset.index);
                this.userAnswers[index] = e.target.value.trim();
                this.saveState();
            }
        });

        document.addEventListener('keydown', (e) => {
            if (e.ctrlKey && e.key === 'w' && e.getModifierState('Meta')) {
                localStorage.clear();
                location.reload();
            }
        });
    }
    
    check() {
        this.correctCount = 0;
        this.isChecked = true;

        this.inputs.forEach((input, index) => {
            this.userAnswers[index] = input.value.trim();
        });
        
        let resultHtml = '';
        
        this.correctEndings.forEach((correctAnswer, index) => {
            const userAnswer = this.userAnswers[index] || '';
            
            if (userAnswer.toLowerCase() === correctAnswer) {
                this.correctCount++;
            }
        });

        this.renderText();
        this.showResults();
        this.saveState();
    }
    
    showResults() {
        const resultsDiv = document.getElementById('results');
        document.getElementById('correctCount').textContent = this.correctCount;
        let grade;
        if (this.correctCount >= 13) grade = 5;
        else if (this.correctCount >= 10) grade = 4;
        else if (this.correctCount >= 7) grade = 3;
        else grade = 2; 
        document.getElementById('grade').textContent = grade;
        const correctTextDiv = document.getElementById('correctText');
        let fullText = this.text;

        this.correctEndings.forEach((ending, index) => {
            fullText = fullText.replace('*__*', `<span class="correct-answer">${ending}</span>`);
        });
        
        correctTextDiv.innerHTML = '<strong>Правильный текст:</strong><br>' + fullText;
    }
    
    showSavedResults() {
        document.getElementById('correctCount').textContent = this.correctCount;
        let grade;
        if (this.correctCount >= 13) grade = 5;
        else if (this.correctCount >= 10) grade = 4;
        else if (this.correctCount >= 7) grade = 3;
        else grade = 2;    
        document.getElementById('grade').textContent = grade;
        const correctTextDiv = document.getElementById('correctText');
        let fullText = this.text;

        this.correctEndings.forEach((ending, index) => {
            fullText = fullText.replace('*__*', `<span class="correct-answer">${ending}</span>`);
        });
        
        correctTextDiv.innerHTML = '<strong>Правильный текст:</strong><br>' + fullText;
    }
    
    saveState() {
        const state = {
            userAnswers: this.userAnswers,
            isChecked: this.isChecked,
            correctCount: this.correctCount
        };
        localStorage.setItem('endingState', JSON.stringify(state));
    }
    
    loadState() {
        const saved = localStorage.getItem('endingState');
        if (saved) {
            const state = JSON.parse(saved);
            this.userAnswers = state.userAnswers || [];
            this.isChecked = state.isChecked || false;
            this.correctCount = state.correctCount || 0;
        }
    }
}
document.addEventListener('DOMContentLoaded', () => {
    new EndingChecker();
});