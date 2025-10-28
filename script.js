/**
 * Quiz Game - Interactive Web Application
 * Features: Dynamic quiz, timer, leaderboard with manual sorting, localStorage persistence
 */

// Quiz data - Array of question objects
const quizData = [
    {
        question: "What is the capital of France?",
        options: ["London", "Berlin", "Paris", "Madrid"],
        correct: 2
    },
    {
        question: "Which planet is known as the Red Planet?",
        options: ["Venus", "Mars", "Jupiter", "Saturn"],
        correct: 1
    },
    {
        question: "What is the largest mammal in the world?",
        options: ["African Elephant", "Blue Whale", "Giraffe", "Hippopotamus"],
        correct: 1
    },
    {
        question: "Who painted the Mona Lisa?",
        options: ["Vincent van Gogh", "Pablo Picasso", "Leonardo da Vinci", "Michelangelo"],
        correct: 2
    },
    {
        question: "What is the chemical symbol for gold?",
        options: ["Go", "Gd", "Au", "Ag"],
        correct: 2
    },
    {
        question: "Which ocean is the largest?",
        options: ["Atlantic", "Indian", "Arctic", "Pacific"],
        correct: 3
    },
    {
        question: "What year did World War II end?",
        options: ["1944", "1945", "1946", "1947"],
        correct: 1
    },
    {
        question: "Which programming language is known for its use in web development?",
        options: ["Python", "JavaScript", "C++", "Java"],
        correct: 1
    },
    {
        question: "What is the smallest country in the world?",
        options: ["Monaco", "Vatican City", "San Marino", "Liechtenstein"],
        correct: 1
    },
    {
        question: "Which element has the atomic number 1?",
        options: ["Helium", "Hydrogen", "Lithium", "Carbon"],
        correct: 1
    }
];

/**
 * Quiz Game Class - Main application controller
 */
class QuizGame {
    constructor() {
        this.currentQuestionIndex = 0;
        this.score = 0;
        this.timeLeft = 30;
        this.timer = null;
        this.selectedAnswer = null;
        this.leaderboard = this.loadLeaderboard();
        this.questionTimeLimit = 30; // seconds per question
        
        this.initializeEventListeners();
        this.showPage('homePage');
    }

    /**
     * Initialize all event listeners for the application
     */
    initializeEventListeners() {
        // Home page buttons
        document.getElementById('startQuizBtn').addEventListener('click', () => this.startQuiz());
        document.getElementById('viewLeaderboardBtn').addEventListener('click', () => this.showLeaderboard());

        // Quiz page elements
        document.querySelectorAll('.option-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.selectAnswer(parseInt(e.currentTarget.dataset.option)));
        });
        document.getElementById('nextQuestionBtn').addEventListener('click', () => this.nextQuestion());

        // Results page buttons
        document.getElementById('playAgainBtn').addEventListener('click', () => this.playAgain());
        document.getElementById('viewResultsLeaderboardBtn').addEventListener('click', () => this.showLeaderboard());

        // Modal controls
        document.getElementById('closeLeaderboardBtn').addEventListener('click', () => this.hideModal('leaderboardModal'));
        document.getElementById('submitNameBtn').addEventListener('click', () => this.submitScore());

        // Name input enter key
        document.getElementById('playerNameInput').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.submitScore();
            }
        });

        // Close modals when clicking outside
        document.querySelectorAll('.modal').forEach(modal => {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    this.hideModal(modal.id);
                }
            });
        });
    }

    /**
     * Show a specific page and hide others
     * @param {string} pageId - ID of the page to show
     */
    showPage(pageId) {
        document.querySelectorAll('.page').forEach(page => {
            page.classList.remove('active');
        });
        document.getElementById(pageId).classList.add('active');
    }

    /**
     * Start the quiz game
     */
    startQuiz() {
        this.currentQuestionIndex = 0;
        this.score = 0;
        this.showPage('quizPage');
        this.loadQuestion();
        this.startTimer();
    }

    /**
     * Load and display the current question
     */
    loadQuestion() {
        const question = quizData[this.currentQuestionIndex];
        
        // Update question text
        document.getElementById('questionText').textContent = question.question;
        
        // Update question counter
        document.getElementById('questionCounter').textContent = 
            `Question ${this.currentQuestionIndex + 1} of ${quizData.length}`;
        
        // Update progress bar
        const progress = ((this.currentQuestionIndex + 1) / quizData.length) * 100;
        document.getElementById('progressFill').style.width = `${progress}%`;
        
        // Load options
        const optionButtons = document.querySelectorAll('.option-btn');
        optionButtons.forEach((btn, index) => {
            const optionText = btn.querySelector('.option-text');
            optionText.textContent = question.options[index];
            
            // Reset button state
            btn.classList.remove('selected', 'correct', 'incorrect');
            btn.disabled = false;
        });
        
        // Hide feedback container
        document.getElementById('feedbackContainer').classList.add('hidden');
        
        // Reset timer
        this.timeLeft = this.questionTimeLimit;
        this.updateTimerDisplay();
    }

    /**
     * Start the timer for the current question
     */
    startTimer() {
        this.timer = setInterval(() => {
            this.timeLeft--;
            this.updateTimerDisplay();
            
            if (this.timeLeft <= 0) {
                this.timeUp();
            }
        }, 1000);
    }

    /**
     * Update the timer display
     */
    updateTimerDisplay() {
        const timerText = document.getElementById('timerText');
        const timerProgress = document.getElementById('timerProgress');
        
        timerText.textContent = this.timeLeft;
        
        // Update circular progress
        const circumference = 2 * Math.PI * 45; // radius = 45
        const progress = (this.timeLeft / this.questionTimeLimit) * circumference;
        timerProgress.style.strokeDashoffset = circumference - progress;
        
        // Change color based on time remaining
        if (this.timeLeft <= 5) {
            timerProgress.style.stroke = '#f44336';
        } else if (this.timeLeft <= 10) {
            timerProgress.style.stroke = '#ff9800';
        } else {
            timerProgress.style.stroke = '#667eea';
        }
    }

    /**
     * Handle when time runs out
     */
    timeUp() {
        clearInterval(this.timer);
        this.showFeedback(false, "Time's up!");
    }

    /**
     * Handle answer selection
     * @param {number} selectedIndex - Index of the selected answer
     */
    selectAnswer(selectedIndex) {
        if (this.selectedAnswer !== null) return; // Prevent multiple selections
        
        this.selectedAnswer = selectedIndex;
        clearInterval(this.timer);
        
        const question = quizData[this.currentQuestionIndex];
        const isCorrect = selectedIndex === question.correct;
        
        // Update score
        if (isCorrect) {
            this.score++;
        }
        
        // Show feedback
        this.showFeedback(isCorrect, isCorrect ? "Correct!" : "Incorrect!");
        
        // Highlight correct and incorrect answers
        this.highlightAnswers(selectedIndex, question.correct);
    }

    /**
     * Highlight correct and incorrect answers
     * @param {number} selectedIndex - Index of selected answer
     * @param {number} correctIndex - Index of correct answer
     */
    highlightAnswers(selectedIndex, correctIndex) {
        const optionButtons = document.querySelectorAll('.option-btn');
        
        optionButtons.forEach((btn, index) => {
            btn.disabled = true;
            
            if (index === correctIndex) {
                btn.classList.add('correct');
            } else if (index === selectedIndex && index !== correctIndex) {
                btn.classList.add('incorrect');
            }
        });
    }

    /**
     * Show feedback for the current question
     * @param {boolean} isCorrect - Whether the answer was correct
     * @param {string} message - Feedback message
     */
    showFeedback(isCorrect, message) {
        const feedbackContainer = document.getElementById('feedbackContainer');
        const feedbackText = document.getElementById('feedbackText');
        
        feedbackText.textContent = message;
        feedbackText.className = `feedback-text ${isCorrect ? 'correct' : 'incorrect'}`;
        
        feedbackContainer.classList.remove('hidden');
        
        // Add bounce animation
        feedbackContainer.classList.add('bounce');
        setTimeout(() => {
            feedbackContainer.classList.remove('bounce');
        }, 600);
    }

    /**
     * Move to the next question
     */
    nextQuestion() {
        this.selectedAnswer = null;
        this.currentQuestionIndex++;
        
        if (this.currentQuestionIndex < quizData.length) {
            this.loadQuestion();
            this.startTimer();
        } else {
            this.showResults();
        }
    }

    /**
     * Show the results page
     */
    showResults() {
        this.showPage('resultsPage');
        
        const percentage = Math.round((this.score / quizData.length) * 100);
        
        document.getElementById('finalScore').textContent = this.score;
        document.getElementById('scorePercentage').textContent = `${percentage}%`;
        
        // Show name input modal after a short delay
        setTimeout(() => {
            this.showModal('nameModal');
        }, 1000);
    }

    /**
     * Submit the player's score
     */
    submitScore() {
        const nameInput = document.getElementById('playerNameInput');
        const playerName = nameInput.value.trim();
        
        if (!playerName) {
            nameInput.focus();
            return;
        }
        
        // Add score to leaderboard
        this.addToLeaderboard(playerName, this.score);
        
        // Clear input and hide modal
        nameInput.value = '';
        this.hideModal('nameModal');
        
        // Show leaderboard
        this.showLeaderboard();
    }

    /**
     * Add a new score to the leaderboard
     * @param {string} name - Player name
     * @param {number} score - Player score
     */
    addToLeaderboard(name, score) {
        const newEntry = {
            name: name,
            score: score,
            percentage: Math.round((score / quizData.length) * 100),
            timestamp: new Date().toISOString()
        };
        
        this.leaderboard.push(newEntry);
        this.sortLeaderboard();
        this.saveLeaderboard();
    }

    /**
     * Sort the leaderboard using Quick Sort algorithm
     */
    sortLeaderboard() {
        this.leaderboard = this.quickSort(this.leaderboard, 0, this.leaderboard.length - 1);
    }

    /**
     * Quick Sort implementation for sorting leaderboard
     * @param {Array} arr - Array to sort
     * @param {number} low - Starting index
     * @param {number} high - Ending index
     * @returns {Array} Sorted array
     */
    quickSort(arr, low, high) {
        if (low < high) {
            const pivotIndex = this.partition(arr, low, high);
            this.quickSort(arr, low, pivotIndex - 1);
            this.quickSort(arr, pivotIndex + 1, high);
        }
        return arr;
    }

    /**
     * Partition function for Quick Sort
     * @param {Array} arr - Array to partition
     * @param {number} low - Starting index
     * @param {number} high - Ending index
     * @returns {number} Pivot index
     */
    partition(arr, low, high) {
        const pivot = arr[high].score;
        let i = low - 1;
        
        for (let j = low; j < high; j++) {
            if (arr[j].score >= pivot) { // Descending order
                i++;
                this.swap(arr, i, j);
            }
        }
        
        this.swap(arr, i + 1, high);
        return i + 1;
    }

    /**
     * Swap two elements in an array
     * @param {Array} arr - Array
     * @param {number} i - First index
     * @param {number} j - Second index
     */
    swap(arr, i, j) {
        const temp = arr[i];
        arr[i] = arr[j];
        arr[j] = temp;
    }

    /**
     * Alternative Bubble Sort implementation (for demonstration)
     * @param {Array} arr - Array to sort
     * @returns {Array} Sorted array
     */
    bubbleSort(arr) {
        const n = arr.length;
        for (let i = 0; i < n - 1; i++) {
            for (let j = 0; j < n - i - 1; j++) {
                if (arr[j].score < arr[j + 1].score) { // Descending order
                    this.swap(arr, j, j + 1);
                }
            }
        }
        return arr;
    }

    /**
     * Show the leaderboard modal
     */
    showLeaderboard() {
        this.renderLeaderboard();
        this.showModal('leaderboardModal');
    }

    /**
     * Render the leaderboard
     */
    renderLeaderboard() {
        const leaderboardList = document.getElementById('leaderboardList');
        const emptyLeaderboard = document.getElementById('emptyLeaderboard');
        
        if (this.leaderboard.length === 0) {
            leaderboardList.innerHTML = '';
            emptyLeaderboard.classList.remove('hidden');
            return;
        }
        
        emptyLeaderboard.classList.add('hidden');
        
        leaderboardList.innerHTML = this.leaderboard.map((entry, index) => {
            const rank = index + 1;
            let rankClass = '';
            
            if (rank === 1) rankClass = 'rank-1';
            else if (rank === 2) rankClass = 'rank-2';
            else if (rank === 3) rankClass = 'rank-3';
            
            return `
                <div class="leaderboard-entry ${rankClass}">
                    <span class="rank">${rank}</span>
                    <span class="player-name">${entry.name}</span>
                    <span class="score">${entry.score}/10</span>
                    <span class="percentage">${entry.percentage}%</span>
                </div>
            `;
        }).join('');
    }

    /**
     * Show a modal
     * @param {string} modalId - ID of the modal to show
     */
    showModal(modalId) {
        document.getElementById(modalId).classList.add('active');
    }

    /**
     * Hide a modal
     * @param {string} modalId - ID of the modal to hide
     */
    hideModal(modalId) {
        document.getElementById(modalId).classList.remove('active');
    }

    /**
     * Play the quiz again
     */
    playAgain() {
        this.showPage('homePage');
    }

    /**
     * Load leaderboard from localStorage
     * @returns {Array} Leaderboard data
     */
    loadLeaderboard() {
        try {
            const saved = localStorage.getItem('quizLeaderboard');
            return saved ? JSON.parse(saved) : [];
        } catch (error) {
            console.error('Error loading leaderboard:', error);
            return [];
        }
    }

    /**
     * Save leaderboard to localStorage
     */
    saveLeaderboard() {
        try {
            localStorage.setItem('quizLeaderboard', JSON.stringify(this.leaderboard));
        } catch (error) {
            console.error('Error saving leaderboard:', error);
        }
    }

    /**
     * Clear the leaderboard (utility method)
     */
    clearLeaderboard() {
        this.leaderboard = [];
        this.saveLeaderboard();
        this.renderLeaderboard();
    }
}

/**
 * Utility functions for enhanced functionality
 */
class QuizUtils {
    /**
     * Shuffle an array using Fisher-Yates algorithm
     * @param {Array} array - Array to shuffle
     * @returns {Array} Shuffled array
     */
    static shuffleArray(array) {
        const shuffled = [...array];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled;
    }

    /**
     * Format time in MM:SS format
     * @param {number} seconds - Time in seconds
     * @returns {string} Formatted time string
     */
    static formatTime(seconds) {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }

    /**
     * Generate a random color
     * @returns {string} Random hex color
     */
    static getRandomColor() {
        return '#' + Math.floor(Math.random() * 16777215).toString(16);
    }

    /**
     * Debounce function to limit function calls
     * @param {Function} func - Function to debounce
     * @param {number} wait - Wait time in milliseconds
     * @returns {Function} Debounced function
     */
    static debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }
}

/**
 * Animation and UI enhancement utilities
 */
class AnimationUtils {
    /**
     * Add typing animation to text
     * @param {HTMLElement} element - Element to animate
     * @param {string} text - Text to type
     * @param {number} speed - Typing speed in milliseconds
     */
    static typeText(element, text, speed = 50) {
        element.textContent = '';
        let i = 0;
        const timer = setInterval(() => {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
            } else {
                clearInterval(timer);
            }
        }, speed);
    }

    /**
     * Add pulse animation to element
     * @param {HTMLElement} element - Element to animate
     * @param {number} duration - Animation duration in milliseconds
     */
    static pulse(element, duration = 1000) {
        element.style.animation = `pulse ${duration}ms ease-in-out`;
        setTimeout(() => {
            element.style.animation = '';
        }, duration);
    }

    /**
     * Add shake animation to element
     * @param {HTMLElement} element - Element to animate
     */
    static shake(element) {
        element.style.animation = 'shake 0.5s ease-in-out';
        setTimeout(() => {
            element.style.animation = '';
        }, 500);
    }
}

// Add shake animation CSS
const shakeCSS = `
@keyframes shake {
    0%, 100% { transform: translateX(0); }
    25% { transform: translateX(-5px); }
    75% { transform: translateX(5px); }
}
`;

// Inject shake animation CSS
const style = document.createElement('style');
style.textContent = shakeCSS;
document.head.appendChild(style);

/**
 * Initialize the quiz game when the page loads
 */
document.addEventListener('DOMContentLoaded', () => {
    // Create global quiz game instance
    window.quizGame = new QuizGame();
    
    // Add some interactive enhancements
    const startBtn = document.getElementById('startQuizBtn');
    if (startBtn) {
        startBtn.addEventListener('mouseenter', () => {
            AnimationUtils.pulse(startBtn, 2000);
        });
    }
    
    // Add keyboard navigation support
    document.addEventListener('keydown', (e) => {
        if (window.quizGame && document.getElementById('quizPage').classList.contains('active')) {
            const key = e.key.toLowerCase();
            if (key >= 'a' && key <= 'd') {
                const optionIndex = key.charCodeAt(0) - 'a'.charCodeAt(0);
                const optionBtn = document.querySelector(`[data-option="${optionIndex}"]`);
                if (optionBtn && !optionBtn.disabled) {
                    optionBtn.click();
                }
            }
        }
    });
    
    console.log('🧠 Quiz Game initialized successfully!');
    console.log('Features: Timer, Leaderboard, Manual Sorting, LocalStorage, Animations');
});

/**
 * Export classes for potential module usage
 */
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { QuizGame, QuizUtils, AnimationUtils };
}
