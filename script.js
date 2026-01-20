// Main application logic for Knowvia Quiz App
class KnowviaQuiz {
  constructor() {
    this.currentQuestionIndex = 0
    this.questions = []
    this.userAnswers = []
    this.score = 0
    this.timeRemaining = 15
    this.timerInterval = null
    this.startTime = null
    this.questionStartTime = null
    this.isPaused = false
    this.username = ""
    this.category = "general"
    this.difficulty = "medium"
    this.currentTheme = "default"

    this.initializeApp()
  }

  initializeApp() {
    this.initializeLanguage()
    this.loadSavedProgress()
    this.setupEventListeners()
    this.loadLeaderboard()
    this.applyTheme(this.currentTheme)

    // Check for saved progress
    const savedProgress = this.getSavedProgress()
    if (savedProgress) {
      document.getElementById("resume-quiz").style.display = "inline-block"
    }
  }

  setupEventListeners() {
    // Language selector
    document.getElementById("language-select").addEventListener("change", (e) => {
      window.setLanguage(e.target.value)
    })

    // Theme toggle
    document.getElementById("theme-toggle").addEventListener("click", () => {
      this.toggleDarkMode()
    })

    // Theme presets
    document.querySelectorAll(".theme-preset").forEach((button) => {
      button.addEventListener("click", (e) => {
        const theme = e.currentTarget.dataset.theme
        this.applyTheme(theme)
      })
    })

    // Quiz controls
    document.getElementById("start-quiz").addEventListener("click", () => {
      this.startQuiz()
    })

    document.getElementById("resume-quiz").addEventListener("click", () => {
      this.resumeQuiz()
    })

    document.getElementById("view-leaderboard").addEventListener("click", () => {
      this.showLeaderboard()
    })

    document.getElementById("pause-quiz").addEventListener("click", () => {
      this.pauseQuiz()
    })

    document.getElementById("next-question").addEventListener("click", () => {
      this.nextQuestion()
    })

    // Results and review
    document.getElementById("review-answers").addEventListener("click", () => {
      this.showReview()
    })

    document.getElementById("restart-quiz").addEventListener("click", () => {
      this.restartQuiz()
    })

    document.getElementById("close-review").addEventListener("click", () => {
      this.closeReview()
    })

    document.getElementById("close-leaderboard").addEventListener("click", () => {
      this.closeLeaderboard()
    })

    // Modal controls
    document.querySelectorAll(".modal-close").forEach((button) => {
      button.addEventListener("click", (e) => {
        this.closeModal(e.target.closest(".modal"))
      })
    })

    // Keyboard navigation
    document.addEventListener("keydown", (e) => {
      this.handleKeyboardNavigation(e)
    })

    // Prevent context menu on quiz content (optional anti-cheat measure)
    document.addEventListener("contextmenu", (e) => {
      if (e.target.closest("#quiz-screen")) {
        e.preventDefault()
      }
    })
  }

  startQuiz() {
    // Validate inputs
    this.username = document.getElementById("username").value.trim()
    if (!this.username) {
      alert(window.translate("enter_name"))
      return
    }

    this.category = document.getElementById("category").value
    this.difficulty = document.getElementById("difficulty").value

    // Get questions
    this.questions = window.getQuestions(this.category, this.difficulty, 15)
    if (this.questions.length === 0) {
      alert(window.translate("error"))
      return
    }

    // Localize questions
    this.questions = this.questions.map((q) => window.getLocalizedQuestion(q, window.currentLanguage))

    // Reset quiz state
    this.currentQuestionIndex = 0
    this.userAnswers = []
    this.score = 0
    this.startTime = Date.now()

    // Show quiz screen
    this.showScreen("quiz-screen")
    this.displayQuestion()
    this.updateProgress()

    // Clear saved progress
    this.clearSavedProgress()
  }

  resumeQuiz() {
    const savedProgress = this.getSavedProgress()
    if (!savedProgress) return

    // Restore quiz state
    this.username = savedProgress.username
    this.category = savedProgress.category
    this.difficulty = savedProgress.difficulty
    this.questions = savedProgress.questions
    this.currentQuestionIndex = savedProgress.currentQuestionIndex
    this.userAnswers = savedProgress.userAnswers
    this.score = savedProgress.score
    this.startTime = savedProgress.startTime

    // Update form values
    document.getElementById("username").value = this.username
    document.getElementById("category").value = this.category
    document.getElementById("difficulty").value = this.difficulty

    // Show quiz screen
    this.showScreen("quiz-screen")
    this.displayQuestion()
    this.updateProgress()

    // Hide resume button
    document.getElementById("resume-quiz").style.display = "none"
  }

  displayQuestion() {
    const question = this.questions[this.currentQuestionIndex]
    if (!question) return

    // Update chatbot with current question
    if (window.quizChatbot) {
      window.quizChatbot.setCurrentQuestion(question)
    }

    // Display question text
    document.getElementById("question-text").textContent = question.question

    // Display image if available
    const imageContainer = document.getElementById("question-image")
    const imageElement = document.getElementById("question-img")

    if (question.image) {
      imageElement.src = question.image
      imageElement.alt = window.translate("question_image_alt") || "Question illustration"
      imageContainer.style.display = "block"
    } else {
      imageContainer.style.display = "none"
    }

    // Display options
    const optionsContainer = document.getElementById("options-container")
    optionsContainer.innerHTML = ""

    question.options.forEach((option, index) => {
      const optionButton = document.createElement("button")
      optionButton.className = "option"
      optionButton.textContent = option
      optionButton.setAttribute("data-index", index)
      optionButton.addEventListener("click", () => this.selectAnswer(index))

      // Add keyboard support
      optionButton.setAttribute("tabindex", "0")
      optionButton.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault()
          this.selectAnswer(index)
        }
      })

      optionsContainer.appendChild(optionButton)
    })

    // Start timer
    this.startTimer()

    // Record question start time
    this.questionStartTime = Date.now()

    // Reset next button
    document.getElementById("next-question").disabled = true

    // Add entrance animation
    window.TransitionAnimations.fadeIn(document.querySelector(".quiz-content"))
  }

  selectAnswer(selectedIndex) {
    if (this.userAnswers[this.currentQuestionIndex] !== undefined) return // Already answered

    const question = this.questions[this.currentQuestionIndex]
    const options = document.querySelectorAll(".option")
    const responseTime = Date.now() - this.questionStartTime

    // Stop timer
    this.stopTimer()

    // Record answer
    this.userAnswers[this.currentQuestionIndex] = {
      selected: selectedIndex,
      correct: question.correct,
      responseTime: responseTime,
      timeRemaining: this.timeRemaining,
    }

    // Visual feedback
    options.forEach((option, index) => {
      option.disabled = true

      if (index === selectedIndex) {
        option.classList.add("selected")
      }

      if (index === question.correct) {
        option.classList.add("correct")
      } else if (index === selectedIndex && selectedIndex !== question.correct) {
        option.classList.add("incorrect")
        window.TransitionAnimations.shake(option)
      }
    })

    // Calculate score
    if (selectedIndex === question.correct) {
      const basePoints = this.getBasePoints()
      const timeBonus = Math.floor((this.timeRemaining / 15) * 50)
      const questionScore = basePoints + timeBonus
      this.score += questionScore

      // Trigger celebration
      if (window.celebrationAnimations) {
        window.celebrationAnimations.triggerConfetti()
      }

      window.TransitionAnimations.pulse(options[selectedIndex])
    }

    // Enable next button
    document.getElementById("next-question").disabled = false

    // Auto-advance after 2 seconds
    setTimeout(() => {
      if (this.currentQuestionIndex < this.questions.length - 1) {
        this.nextQuestion()
      } else {
        this.finishQuiz()
      }
    }, 2000)
  }

  nextQuestion() {
    this.currentQuestionIndex++

    if (this.currentQuestionIndex < this.questions.length) {
      this.displayQuestion()
      this.updateProgress()
      this.saveProgress()
    } else {
      this.finishQuiz()
    }
  }

  startTimer() {
    this.timeRemaining = 15
    this.updateTimerDisplay()

    // Animate timer progress
    const timerProgress = document.getElementById("timer-progress")
    window.TimerAnimation.animateTimer(timerProgress, 15000)

    this.timerInterval = setInterval(() => {
      this.timeRemaining--
      this.updateTimerDisplay()

      if (this.timeRemaining <= 0) {
        this.timeUp()
      }
    }, 1000)
  }

  stopTimer() {
    if (this.timerInterval) {
      clearInterval(this.timerInterval)
      this.timerInterval = null
    }
  }

  updateTimerDisplay() {
    document.getElementById("timer-text").textContent = this.timeRemaining

    // Change color based on remaining time
    const timerText = document.getElementById("timer-text")
    if (this.timeRemaining <= 5) {
      timerText.style.color = "var(--error-color)"
    } else if (this.timeRemaining <= 10) {
      timerText.style.color = "var(--warning-color)"
    } else {
      timerText.style.color = "var(--text-color)"
    }
  }

  timeUp() {
    this.stopTimer()

    // Auto-select no answer (mark as incorrect)
    if (this.userAnswers[this.currentQuestionIndex] === undefined) {
      this.userAnswers[this.currentQuestionIndex] = {
        selected: -1, // No answer
        correct: this.questions[this.currentQuestionIndex].correct,
        responseTime: 15000,
        timeRemaining: 0,
      }

      // Show correct answer
      const options = document.querySelectorAll(".option")
      options.forEach((option, index) => {
        option.disabled = true
        if (index === this.questions[this.currentQuestionIndex].correct) {
          option.classList.add("correct")
        }
      })

      // Show time up message
      window.TransitionAnimations.shake(document.getElementById("timer-text"))
    }

    // Enable next button
    document.getElementById("next-question").disabled = false

    // Auto-advance after 2 seconds
    setTimeout(() => {
      if (this.currentQuestionIndex < this.questions.length - 1) {
        this.nextQuestion()
      } else {
        this.finishQuiz()
      }
    }, 2000)
  }

  updateProgress() {
    const progress = ((this.currentQuestionIndex + 1) / this.questions.length) * 100
    const progressFill = document.getElementById("progress-fill")

    window.ProgressBarAnimation.animateProgress(progressFill, progress)

    document.getElementById("question-counter").textContent = window.translate("question_of", {
      current: this.currentQuestionIndex + 1,
      total: this.questions.length,
    })
  }

  pauseQuiz() {
    this.isPaused = true
    this.stopTimer()
    this.saveProgress()

    // Show pause modal or return to welcome screen
    this.showScreen("welcome-screen")
    document.getElementById("resume-quiz").style.display = "inline-block"
  }

  finishQuiz() {
    this.stopTimer()

    // Calculate final metrics
    const totalTime = Date.now() - this.startTime
    const correctAnswers = this.userAnswers.filter((answer) => answer.selected === answer.correct).length

    const accuracy = (correctAnswers / this.questions.length) * 100
    const averageTime =
      this.userAnswers.reduce((sum, answer) => sum + answer.responseTime, 0) / this.questions.length / 1000

    // Save to leaderboard
    this.saveToLeaderboard({
      username: this.username,
      score: this.score,
      accuracy: accuracy,
      totalTime: totalTime,
      category: this.category,
      difficulty: this.difficulty,
      date: new Date().toISOString(),
    })

    // Show results
    this.showResults({
      score: this.score,
      correctAnswers: correctAnswers,
      totalQuestions: this.questions.length,
      accuracy: accuracy,
      averageTime: averageTime,
      category: this.category,
      difficulty: this.difficulty,
    })

    // Clear saved progress
    this.clearSavedProgress()

    // Trigger celebration animation
    if (window.celebrationAnimations) {
      if (accuracy === 100) {
        window.celebrationAnimations.triggerStarBurst()
      } else if (accuracy >= 80) {
        window.celebrationAnimations.triggerFireworks()
      }
    }
  }

  showResults(results) {
    this.showScreen("results-screen")

    const summaryContainer = document.getElementById("results-summary")

    // Calculate star rating
    const starRating = this.calculateStarRating(results.accuracy)

    summaryContainer.innerHTML = `
      <div class="score-display">${results.score} ${window.translate("points")}</div>
      <div class="star-rating">
        ${this.generateStarHTML(starRating)}
      </div>
      <div class="performance-metrics">
        <div class="metric">
          <div class="metric-value">${results.correctAnswers}/${results.totalQuestions}</div>
          <div class="metric-label">${window.translate("correct_answer")}</div>
        </div>
        <div class="metric">
          <div class="metric-value">${results.accuracy.toFixed(1)}%</div>
          <div class="metric-label">${window.translate("accuracy_label")}</div>
        </div>
        <div class="metric">
          <div class="metric-value">${results.averageTime.toFixed(1)}s</div>
          <div class="metric-label">${window.translate("time_label")}</div>
        </div>
        <div class="metric">
          <div class="metric-value">${window.translate("category_" + results.category)}</div>
          <div class="metric-label">${window.translate("category_breakdown")}</div>
        </div>
      </div>
    `

    // Show score modal
    this.showScoreModal(results)
  }

  showScoreModal(results) {
    const modal = document.getElementById("score-modal")
    const content = document.getElementById("score-content")

    const starRating = this.calculateStarRating(results.accuracy)
    const message = this.getPerformanceMessage(results.accuracy)

    content.innerHTML = `
      <div class="score-display">${results.score} ${window.translate("points")}</div>
      <div class="star-rating">
        ${this.generateStarHTML(starRating)}
      </div>
      <p class="performance-message">${message}</p>
      <div class="score-breakdown">
        <p><strong>${window.translate("accuracy_label")}:</strong> ${results.accuracy.toFixed(1)}%</p>
        <p><strong>${window.translate("time_label")}:</strong> ${results.averageTime.toFixed(1)} ${window.translate("seconds")}</p>
        <p><strong>${window.translate("category_label")}:</strong> ${window.translate("category_" + results.category)}</p>
        <p><strong>${window.translate("difficulty_label")}:</strong> ${window.translate("difficulty_" + results.difficulty)}</p>
      </div>
    `

    modal.classList.add("active")
  }

  showReview() {
    this.showScreen("review-screen")

    const reviewContent = document.getElementById("review-content")
    reviewContent.innerHTML = ""

    this.questions.forEach((question, index) => {
      const userAnswer = this.userAnswers[index]
      const reviewItem = document.createElement("div")
      reviewItem.className = "review-question"

      const isCorrect = userAnswer.selected === userAnswer.correct
      const selectedOption =
        userAnswer.selected >= 0 ? question.options[userAnswer.selected] : window.translate("no_answer")
      const correctOption = question.options[userAnswer.correct]

      reviewItem.innerHTML = `
        <div class="review-question-text">
          <strong>${window.translate("question")} ${index + 1}:</strong> ${question.question}
        </div>
        ${question.image ? `<img src="${question.image}" alt="Question illustration" style="max-width: 200px; margin: 1rem 0;">` : ""}
        <div class="review-options">
          ${question.options
            .map((option, optIndex) => {
              let className = "review-option"
              if (optIndex === userAnswer.selected) className += " user-answer"
              if (optIndex === userAnswer.correct) className += " correct-answer"
              if (optIndex === userAnswer.selected && !isCorrect) className += " incorrect-answer"

              return `<div class="${className}">${option}</div>`
            })
            .join("")}
        </div>
        <div class="review-info">
          <p><strong>${window.translate("your_answer")}:</strong> ${selectedOption}</p>
          <p><strong>${window.translate("correct_answer")}:</strong> ${correctOption}</p>
          <p><strong>${window.translate("time_label")}:</strong> ${(userAnswer.responseTime / 1000).toFixed(1)}s</p>
        </div>
        ${
          question.explanation
            ? `
          <div class="review-explanation">
            <strong>${window.translate("explanation")}:</strong> ${question.explanation}
          </div>
        `
            : ""
        }
      `

      reviewContent.appendChild(reviewItem)
    })
  }

  showLeaderboard() {
    this.showScreen("leaderboard-screen")

    const leaderboardList = document.getElementById("leaderboard-list")
    const leaderboard = this.getLeaderboard()

    if (leaderboard.length === 0) {
      leaderboardList.innerHTML = `<p class="no-scores">${window.translate("no_scores")}</p>`
      return
    }

    leaderboardList.innerHTML = leaderboard
      .map(
        (entry, index) => `
      <div class="leaderboard-item">
        <div class="leaderboard-rank">${index + 1}</div>
        <div class="leaderboard-info">
          <div class="leaderboard-name">${entry.username}</div>
          <div class="leaderboard-date">${new Date(entry.date).toLocaleDateString()}</div>
        </div>
        <div class="leaderboard-score">${entry.score}</div>
      </div>
    `,
      )
      .join("")
  }

  restartQuiz() {
    this.clearSavedProgress()
    this.showScreen("welcome-screen")
    document.getElementById("resume-quiz").style.display = "none"
  }

  closeReview() {
    this.showScreen("results-screen")
  }

  closeLeaderboard() {
    this.showScreen("welcome-screen")
  }

  closeModal(modal) {
    modal.classList.remove("active")
  }

  showScreen(screenId) {
    document.querySelectorAll(".screen").forEach((screen) => {
      screen.classList.remove("active")
    })

    document.getElementById(screenId).classList.add("active")

    // Add entrance animation
    window.TransitionAnimations.fadeIn(document.getElementById(screenId))
  }

  // Theme management
  toggleDarkMode() {
    const currentTheme = document.documentElement.getAttribute("data-theme")
    const newTheme = currentTheme === "dark" ? "default" : "dark"
    this.applyTheme(newTheme)
  }

  applyTheme(theme) {
    this.currentTheme = theme
    document.documentElement.setAttribute("data-theme", theme)

    // Update theme toggle icon
    const themeIcon = document.querySelector(".theme-icon")
    if (theme === "dark") {
      themeIcon.textContent = "☀️"
    } else {
      themeIcon.textContent = "🌙"
    }

    // Update active theme preset
    document.querySelectorAll(".theme-preset").forEach((button) => {
      button.classList.remove("active")
      if (button.dataset.theme === theme) {
        button.classList.add("active")
      }
    })

    // Save theme preference
    localStorage.setItem("knowvia_theme", theme)
  }

  // Scoring system
  getBasePoints() {
    const difficultyMultipliers = {
      easy: 10,
      medium: 15,
      hard: 20,
    }

    return difficultyMultipliers[this.difficulty] || 15
  }

  calculateStarRating(accuracy) {
    if (accuracy >= 90) return 5
    if (accuracy >= 80) return 4
    if (accuracy >= 70) return 3
    if (accuracy >= 60) return 2
    return 1
  }

  generateStarHTML(rating) {
    let html = ""
    for (let i = 1; i <= 5; i++) {
      html += `<span class="star ${i <= rating ? "" : "empty"}">★</span>`
    }
    return html
  }

  getPerformanceMessage(accuracy) {
    if (accuracy === 100) return window.translate("perfect_score")
    if (accuracy >= 90) return window.translate("excellent")
    if (accuracy >= 80) return window.translate("congratulations")
    if (accuracy >= 70) return window.translate("good_job")
    return window.translate("keep_practicing")
  }

  // Local storage management
  saveProgress() {
    const progress = {
      username: this.username,
      category: this.category,
      difficulty: this.difficulty,
      questions: this.questions,
      currentQuestionIndex: this.currentQuestionIndex,
      userAnswers: this.userAnswers,
      score: this.score,
      startTime: this.startTime,
    }

    localStorage.setItem("knowvia_progress", JSON.stringify(progress))
  }

  getSavedProgress() {
    const saved = localStorage.getItem("knowvia_progress")
    return saved ? JSON.parse(saved) : null
  }

  clearSavedProgress() {
    localStorage.removeItem("knowvia_progress")
  }

  loadSavedProgress() {
    const savedTheme = localStorage.getItem("knowvia_theme")
    if (savedTheme) {
      this.applyTheme(savedTheme)
    }
  }

  saveToLeaderboard(entry) {
    let leaderboard = this.getLeaderboard()
    leaderboard.push(entry)

    // Sort by score (descending)
    leaderboard.sort((a, b) => b.score - a.score)

    // Keep only top 5
    leaderboard = leaderboard.slice(0, 5)

    localStorage.setItem("knowvia_leaderboard", JSON.stringify(leaderboard))
  }

  getLeaderboard() {
    const saved = localStorage.getItem("knowvia_leaderboard")
    return saved ? JSON.parse(saved) : []
  }

  loadLeaderboard() {
    // Leaderboard is loaded on demand
  }

  // Keyboard navigation
  handleKeyboardNavigation(e) {
    const activeScreen = document.querySelector(".screen.active")

    if (activeScreen.id === "quiz-screen") {
      // Number keys for option selection
      if (e.key >= "1" && e.key <= "4") {
        const optionIndex = Number.parseInt(e.key) - 1
        const options = document.querySelectorAll(".option")
        if (options[optionIndex] && !options[optionIndex].disabled) {
          this.selectAnswer(optionIndex)
        }
      }

      // Space or Enter for next question
      if ((e.key === " " || e.key === "Enter") && !document.getElementById("next-question").disabled) {
        e.preventDefault()
        this.nextQuestion()
      }

      // Escape to pause
      if (e.key === "Escape") {
        this.pauseQuiz()
      }
    }

    // Global shortcuts
    if (e.key === "Escape") {
      // Close modals
      document.querySelectorAll(".modal.active").forEach((modal) => {
        this.closeModal(modal)
      })
    }
  }

  // Accessibility helpers
  announceToScreenReader(message) {
    const announcement = document.createElement("div")
    announcement.setAttribute("aria-live", "polite")
    announcement.setAttribute("aria-atomic", "true")
    announcement.className = "sr-only"
    announcement.textContent = message

    document.body.appendChild(announcement)

    setTimeout(() => {
      document.body.removeChild(announcement)
    }, 1000)
  }
}

// Initialize the application when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  // Initialize language system
  window.initializeLanguage()

  // Initialize quiz application
  const quiz = new KnowviaQuiz()

  // Make quiz instance globally available for debugging
  window.knowviaQuiz = quiz
})

// Service Worker registration for PWA
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("/service-worker.js")
      .then((registration) => {
        console.log("SW registered: ", registration)
      })
      .catch((registrationError) => {
        console.log("SW registration failed: ", registrationError)
      })
  })
}

// Handle online/offline status
window.addEventListener("online", () => {
  document.body.classList.remove("offline")
})

window.addEventListener("offline", () => {
  document.body.classList.add("offline")
})

// Prevent zoom on mobile (optional)
document.addEventListener("touchstart", (e) => {
  if (e.touches.length > 1) {
    e.preventDefault()
  }
})

let lastTouchEnd = 0
document.addEventListener(
  "touchend",
  (e) => {
    const now = new Date().getTime()
    if (now - lastTouchEnd <= 300) {
      e.preventDefault()
    }
    lastTouchEnd = now
  },
  false,
)
