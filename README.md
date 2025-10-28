# 🧠 Quiz Game - Interactive Web Application

A modern, responsive quiz game built with HTML, CSS, and JavaScript featuring a dynamic leaderboard, timer functionality, and smooth animations.

## ✨ Features

### Core Functionality
- **Interactive Quiz**: 10 multiple-choice questions with instant feedback
- **Timer System**: 30-second countdown per question with visual progress indicator
- **Dynamic Leaderboard**: Real-time ranking with persistent storage
- **Manual Sorting**: Implements Quick Sort and Bubble Sort algorithms (no built-in sort)
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices

### User Experience
- **Smooth Animations**: CSS transitions and keyframe animations
- **Visual Feedback**: Color-coded correct/incorrect answers
- **Progress Tracking**: Visual progress bar and question counter
- **Keyboard Navigation**: Support for A, B, C, D key selection
- **Modal System**: Clean popup interfaces for leaderboard and name input

### Technical Features
- **LocalStorage Persistence**: Leaderboard data survives page refreshes
- **Modular Architecture**: Well-organized, commented code structure
- **Error Handling**: Graceful fallbacks for localStorage issues
- **Performance Optimized**: Efficient DOM manipulation and event handling

## 🚀 Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- No server required - runs entirely in the browser

### Installation
1. Clone or download the project files
2. Open `index.html` in your web browser
3. Start playing immediately!

### File Structure
```
quiz-game/
├── index.html          # Main HTML structure
├── styles.css          # CSS styling and animations
├── script.js           # JavaScript logic and functionality
└── README.md           # Project documentation
```

## 🎮 How to Play

1. **Start Quiz**: Click "Start Quiz" on the home page
2. **Answer Questions**: Select from 4 multiple-choice options (A, B, C, D)
3. **Timer**: Each question has a 30-second time limit
4. **Feedback**: See immediate feedback for correct/incorrect answers
5. **Results**: View your final score and percentage
6. **Leaderboard**: Enter your name to save your score
7. **Compete**: Try to beat your previous scores and climb the leaderboard!

## 🏆 Leaderboard System

### Sorting Algorithms
The leaderboard uses **Quick Sort** as the primary sorting algorithm for optimal performance:

```javascript
// Quick Sort Implementation
quickSort(arr, low, high) {
    if (low < high) {
        const pivotIndex = this.partition(arr, low, high);
        this.quickSort(arr, low, pivotIndex - 1);
        this.quickSort(arr, pivotIndex + 1, high);
    }
    return arr;
}
```

**Bubble Sort** is also implemented as an alternative (commented in code):
```javascript
// Bubble Sort Implementation
bubbleSort(arr) {
    const n = arr.length;
    for (let i = 0; i < n - 1; i++) {
        for (let j = 0; j < n - i - 1; j++) {
            if (arr[j].score < arr[j + 1].score) {
                this.swap(arr, j, j + 1);
            }
        }
    }
    return arr;
}
```

### Data Persistence
- Scores are automatically saved to `localStorage`
- Leaderboard persists across browser sessions
- Graceful error handling for storage limitations

## 🎨 Design Features

### Responsive Layout
- **Desktop**: Full-width layout with side-by-side elements
- **Tablet**: Optimized spacing and touch-friendly buttons
- **Mobile**: Stacked layout with larger touch targets

### Visual Elements
- **Gradient Backgrounds**: Modern color schemes
- **Circular Progress**: SVG-based timer visualization
- **Smooth Transitions**: CSS animations for all interactions
- **Color Coding**: Green for correct, red for incorrect answers

### Accessibility
- **Keyboard Navigation**: Full keyboard support
- **High Contrast**: Clear visual distinction between elements
- **Touch Friendly**: Large buttons and touch targets
- **Screen Reader**: Semantic HTML structure

## 🔧 Technical Implementation

### Architecture
```javascript
class QuizGame {
    constructor() {
        // Initialize game state
    }
    
    // Core game methods
    startQuiz() { }
    loadQuestion() { }
    selectAnswer() { }
    showResults() { }
    
    // Leaderboard methods
    addToLeaderboard() { }
    sortLeaderboard() { }
    saveLeaderboard() { }
}
```

### Key Components
- **QuizGame**: Main application controller
- **QuizUtils**: Utility functions for common operations
- **AnimationUtils**: Animation and UI enhancement utilities

### Event Handling
- Modular event listener setup
- Efficient DOM manipulation
- Memory leak prevention with proper cleanup

## 🎯 Quiz Questions

The quiz includes 10 diverse questions covering:
- Geography (capitals, countries)
- Science (planets, elements, animals)
- History (World War II)
- Technology (programming languages)
- Art (famous paintings)

## 🚀 Future Enhancements

Potential improvements for future versions:
- **Question Categories**: Separate quizzes for different topics
- **Difficulty Levels**: Easy, medium, hard question sets
- **Multiplayer Mode**: Real-time competitive quizzes
- **Question Editor**: Admin interface to add custom questions
- **Statistics**: Detailed performance analytics
- **Themes**: Multiple visual themes and color schemes

## 🐛 Troubleshooting

### Common Issues
1. **Leaderboard not saving**: Check if localStorage is enabled in your browser
2. **Timer not working**: Ensure JavaScript is enabled
3. **Styling issues**: Clear browser cache and reload

### Browser Compatibility
- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## 📝 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit issues, feature requests, or pull requests.

---

**Enjoy playing the Quiz Game! 🎉**
