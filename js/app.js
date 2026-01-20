// Main application logic for Knowvia Quiz Platform
class KnowviaApp {
  constructor() {
    this.currentScreen = "home"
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
    this.category = "all"
    this.difficulty = "medium"
    this.currentTheme = "default"

    this.initializeApp()
  }

  async initializeApp() {
    // Show loading screen
    this.showLoadingScreen()

    // Initialize components
    await this.loadComponents()

    // Setup event listeners
    this.setupEventListeners()

    // Initialize language system
    window.initializeLanguage()

    // Load saved data
    this.loadSavedData()

    // Apply saved theme
    this.applyTheme(this.currentTheme)

    // Hide loading screen and show app
    this.hideLoadingScreen()

    // Check for saved progress
    this.checkSavedProgress()

    // Setup PWA features
    this.setupPWA()
  }

  showLoadingScreen() {
    const loadingScreen = document.getElementById("loading-screen")
    const app = document.getElementById("app")

    loadingScreen.style.display = "flex"
    app.style.display = "none"
  }

  hideLoadingScreen() {
    const loadingScreen = document.getElementById("loading-screen")
    const app = document.getElementById("app")

    setTimeout(() => {
      loadingScreen.style.display = "none"
      app.style.display = "flex"
      window.TransitionAnimations.fadeIn(app)
    }, 2000) // Show loading for 2 seconds
  }

  async loadComponents() {
    // Simulate component loading
    return new Promise((resolve) => {
      setTimeout(resolve, 1500)
    })
  }

  setupEventListeners() {
    // Navigation
    document.querySelectorAll(".nav-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const screen = e.target.getAttribute("data-screen")
        if (screen) {
          this.showScreen(screen)
        }
      })
    })

    document.querySelectorAll(".card-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const screen = e.target.getAttribute("data-screen")
        if (screen) {
          this.showScreen(screen)
        }
      })
    })

    // Language selector
    document.getElementById("language-select").addEventListener("change", (e) => {
      window.setLanguage(e.target.value)
    })

    // Theme toggle
    document.getElementById("theme-toggle").addEventListener("click", () => {
      this.toggleTheme()
    })

    // Quiz controls
    document.getElementById("start-quiz").addEventListener("click", () => {
      this.startQuiz()
    })

    document.getElementById("resume-quiz").addEventListener("click", () => {
      this.resumeQuiz()
    })

    document.getElementById("pause-quiz").addEventListener("click", () => {
      this.pauseQuiz()
    })

    document.getElementById("hint-btn").addEventListener("click", () => {
      this.requestHint()
    })

    document.getElementById("next-question").addEventListener("click", () => {
      this.nextQuestion()
    })

    // Results actions
    document.getElementById("review-answers").addEventListener("click", () => {
      this.showReviewScreen()
    })

    document.getElementById("restart-quiz").addEventListener("click", () => {
      this.restartQuiz()
    })

    document.getElementById("share-results").addEventListener("click", () => {
      this.shareResults()
    })

    // Modal controls
    document.querySelectorAll(".modal-close").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        this.closeModal(e.target.closest(".modal"))
      })
    })

    document.getElementById("resume-from-pause").addEventListener("click", () => {
      this.resumeFromPause()
    })

    document.getElementById("quit-quiz").addEventListener("click", () => {
      this.quitQuiz()
    })

    // Leaderboard filters
    document.getElementById("leaderboard-category").addEventListener("change", () => {
      this.updateLeaderboard()
    })

    document.getElementById("leaderboard-timeframe").addEventListener("change", () => {
      this.updateLeaderboard()
    })

    // Keyboard shortcuts
    document.addEventListener("keydown", (e) => {
      this.handleKeyboardShortcuts(e)
    })

    // Online/offline detection
    window.addEventListener("online", () => {
      this.handleOnlineStatus(true)
    })

    window.addEventListener("offline", () => {
      this.handleOnlineStatus(false)
    })

    // Prevent context menu in quiz (optional anti-cheat)
    document.addEventListener("contextmenu", (e) => {
      if (this.currentScreen === "quiz" && e.target.closest("#quiz-screen")) {
        e.preventDefault()
      }
    })
  }

  showScreen(screenId) {
    // Update navigation
    document.querySelectorAll(".nav-btn").forEach((btn) => {
      btn.classList.remove("active")
      if (btn.getAttribute("data-screen") === screenId) {
        btn.classList.add("active")
      }
    })

    // Hide all screens
    document.querySelectorAll(".screen").forEach((screen) => {
      screen.classList.remove("active")
    })

    // Show target screen
    const targetScreen = document.getElementById(`${screenId}-screen`)
    if (targetScreen) {
      targetScreen.classList.add("active")
      this.currentScreen = screenId

      // Screen-specific actions
      if (screenId === "leaderboard") {
        this.updateLeaderboard()
      } else if (screenId === "review") {
        this.loadReviewData()
      }

      // Add entrance animation
      window.TransitionAnimations.fadeIn(targetScreen)
    }
  }

  startQuiz() {
    // Validate inputs
    this.username = document.getElementById("username").value.trim()
    if (!this.username) {
      alert(window.translate("enter_name"))
      document.getElementById("username").focus()
      return
    }

    this.category = document.getElementById("category").value
    this.difficulty = document.getElementById("difficulty").value

    // Get questions
    this.questions = window.getQuestions(this.category, this.difficulty, 15)
    if (this.questions.length === 0) {
      alert(window.translate("loading"))
      return
    }

    // Localize questions
    this.questions = this.questions.map((q) => window.getLocalizedQuestion(q, window.currentLanguage))

    // Reset quiz state
    this.currentQuestionIndex = 0
    this.userAnswers = []
    this.score = 0
    this.startTime = Date.now()

    // Clear saved progress
    this.clearSavedProgress()

    // Show quiz screen
    this.showScreen("quiz")
    this.displayQuestion()
    this.updateProgress()

    // Trigger celebration for quiz start
    if (window.celebrationAnimations) {
      window.celebrationAnimations.triggerConfetti()
    }
  }

  resumeQuiz() {
    const savedProgress = this.getSavedProgress()
    if (!savedProgress) return

    // Restore quiz state
    Object.assign(this, savedProgress)

    // Update form values
    document.getElementById("username").value = this.username
    document.getElementById("category").value = this.category
    document.getElementById("difficulty").value = this.difficulty

    // Show quiz screen
    this.showScreen("quiz")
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
      imageElement.alt = "Question illustration"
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
    if (this.userAnswers[this.currentQuestionIndex] !== undefined) return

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
    }, 2500)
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
    const timerText = document.getElementById("timer-text")
    timerText.textContent = this.timeRemaining

    // Change color based on remaining time
    if (this.timeRemaining <= 5) {
      timerText.style.color = "var(--error-500)"
    } else if (this.timeRemaining <= 10) {
      timerText.style.color = "var(--warning-500)"
    } else {
      timerText.style.color = "var(--text-primary)"
    }
  }

  timeUp() {
    this.stopTimer()

    // Auto-select no answer
    if (this.userAnswers[this.currentQuestionIndex] === undefined) {
      this.userAnswers[this.currentQuestionIndex] = {
        selected: -1,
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

      // Shake timer
      window.TransitionAnimations.shake(document.getElementById("timer-text"))
    }

    // Enable next button
    document.getElementById("next-question").disabled = false

    // Auto-advance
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

    document.getElementById("question-counter").textContent =
      `${this.currentQuestionIndex + 1} / ${this.questions.length}`
  }

  pauseQuiz() {
    this.isPaused = true
    this.stopTimer()
    this.saveProgress()
    this.showModal("pause-modal")
  }

  resumeFromPause() {
    this.isPaused = false
    this.closeModal(document.getElementById("pause-modal"))
    this.startTimer()
  }

  quitQuiz() {
    this.clearSavedProgress()
    this.closeModal(document.getElementById("pause-modal"))
    this.showScreen("home")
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

    // Trigger celebration
    if (window.celebrationAnimations) {
      if (accuracy === 100) {
        window.celebrationAnimations.triggerStarBurst()
      } else if (accuracy >= 80) {
        window.celebrationAnimations.triggerFireworks()
      }
    }
  }

  showResults(results) {
    this.showScreen("results")

    // Update score display
    document.getElementById("results-score").textContent = `${results.score} ${window.translate("points")}`

    // Update star rating
    const starRating = this.calculateStarRating(results.accuracy)
    document.getElementById("results-stars").innerHTML = this.generateStarHTML(starRating)

    // Update metrics
    const metricsContainer = document.getElementById("results-metrics")
    metricsContainer.innerHTML = `
      <div class="metric">
        <div class="metric-value">${results.correctAnswers}/${results.totalQuestions}</div>
        <div class="metric-label">${window.translate("correct_answer")}</div>
      </div>
      <div class="metric">
        <div class="metric-value">${results.accuracy.toFixed(1)}%</div>
        <div class="metric-label">${window.translate("accuracy")}</div>
      </div>
      <div class="metric">
        <div class="metric-value">${results.averageTime.toFixed(1)}s</div>
        <div class="metric-label">${window.translate("avg_time")}</div>
      </div>
      <div class="metric">
        <div class="metric-value">${window.translate("category_" + results.category)}</div>
        <div class="metric-label">${window.translate("category")}</div>
      </div>
    `

    // Show score modal
    this.showScoreModal(results)
  }

  showScoreModal(results) {
    const modal = document.getElementById("score-modal")
    const content = document.getElementById("score-modal-content")

    const starRating = this.calculateStarRating(results.accuracy)
    const message = this.getPerformanceMessage(results.accuracy)

    content.innerHTML = `
      <div class="score-display">${results.score} ${window.translate("points")}</div>
      <div class="star-rating">${this.generateStarHTML(starRating)}</div>
      <p class="performance-message">${message}</p>
      <div class="score-breakdown">
        <p><strong>${window.translate("accuracy")}:</strong> ${results.accuracy.toFixed(1)}%</p>
        <p><strong>${window.translate("avg_time")}:</strong> ${results.averageTime.toFixed(1)} ${window.translate("seconds")}</p>
        <p><strong>${window.translate("category")}:</strong> ${window.translate("category_" + results.category)}</p>
      </div>
    `

    this.showModal("score-modal")
  }

  showReviewScreen() {
    this.showScreen("review")

    const reviewContent = document.getElementById("review-content")
    reviewContent.innerHTML = ""

    this.questions.forEach((question, index) => {
      const userAnswer = this.userAnswers[index]
      const reviewItem = document.createElement("div")
      reviewItem.className = "review-question"

      const isCorrect = userAnswer.selected === userAnswer.correct
      const selectedOption = userAnswer.selected >= 0 ? question.options[userAnswer.selected] : "No answer"
      const correctOption = question.options[userAnswer.correct]

      reviewItem.innerHTML = `
        <div class="review-question-header">
          <span class="question-number">Question ${index + 1}</span>
          <span class="review-result ${isCorrect ? "correct" : "incorrect"}">
            ${isCorrect ? "✓ Correct" : "✗ Incorrect"}
          </span>
        </div>
        <div class="review-question-text">${question.question}</div>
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
          <p><strong>Time:</strong> ${(userAnswer.responseTime / 1000).toFixed(1)}s</p>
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

  updateLeaderboard() {
    const category = document.getElementById("leaderboard-category").value
    const timeframe = document.getElementById("leaderboard-timeframe").value

    const leaderboard = this.getFilteredLeaderboard(category, timeframe)
    const leaderboardList = document.getElementById("leaderboard-list")

    if (leaderboard.length === 0) {
      leaderboardList.innerHTML = `
        <div class="no-scores">
          <p>${window.translate("no_scores")}</p>
        </div>
      `
      return
    }

    leaderboardList.innerHTML = leaderboard
      .map((entry, index) => {
        const rankClass = index === 0 ? "gold" : index === 1 ? "silver" : index === 2 ? "bronze" : ""

        return `
        <div class="leaderboard-item">
          <div class="leaderboard-rank ${rankClass}">${index + 1}</div>
          <div class="leaderboard-info">
            <div class="leaderboard-name">${entry.username}</div>
            <div class="leaderboard-details">
              ${window.translate("category_" + entry.category)} • 
              ${window.translate(entry.difficulty)} • 
              ${new Date(entry.date).toLocaleDateString()}
            </div>
          </div>
          <div class="leaderboard-score">
            <div class="score-value">${entry.score}</div>
            <div class="score-label">${window.translate("points")}</div>
          </div>
        </div>
      `
      })
      .join("")
  }

  loadReviewData() {
    // Load review data from localStorage or show message if none
    const reviewData = localStorage.getItem("knowvia_review_data")
    if (!reviewData) {
      document.getElementById("review-content").innerHTML = `
        <div class="no-review-data">
          <p>No quiz attempts to review yet. Complete a quiz first!</p>
        </div>
      `
    }
  }

  restartQuiz() {
    this.clearSavedProgress()
    this.showScreen("home")
    document.getElementById("resume-quiz").style.display = "none"
  }

  shareResults() {
    if (navigator.share) {
      navigator.share({
        title: "Knowvia Quiz Results",
        text: `I scored ${this.score} points on Knowvia! Can you beat my score?`,
        url: window.location.href,
      })
    } else {
      // Fallback: copy to clipboard
      const text = `I scored ${this.score} points on Knowvia! Can you beat my score? ${window.location.href}`
      navigator.clipboard.writeText(text).then(() => {
        alert("Results copied to clipboard!")
      })
    }
  }

  requestHint() {
    if (window.quizChatbot) {
      window.quizChatbot.openPanel()
      window.quizChatbot.input.value = "Give me a hint"
      window.quizChatbot.sendMessage()
    }
  }

  toggleTheme() {
    const themes = ["default", "dark", "ocean", "sunset"]
    const currentIndex = themes.indexOf(this.currentTheme)
    const nextIndex = (currentIndex + 1) % themes.length
    this.applyTheme(themes[nextIndex])
  }

  applyTheme(theme) {
    this.currentTheme = theme
    document.documentElement.setAttribute("data-theme", theme)

    // Update theme toggle text
    const themeText = document.querySelector(".theme-text")
    const themeIcon = document.querySelector(".theme-icon")

    if (theme === "dark") {
      themeIcon.textContent = "☀️"
      themeText.textContent = window.translate("theme_light")
    } else {
      themeIcon.textContent = "🌙"
      themeText.textContent = window.translate("theme_dark")
    }

    // Save theme preference
    localStorage.setItem("knowvia_theme", theme)
  }

  showModal(modalId) {
    const modal = document.getElementById(modalId)
    if (modal) {
      modal.classList.add("active")
    }
  }

  closeModal(modal) {
    if (modal) {
      modal.classList.remove("active")
    }
  }

  handleKeyboardShortcuts(e) {
    // Quiz screen shortcuts
    if (this.currentScreen === "quiz") {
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

  handleOnlineStatus(isOnline) {
    const offlineIndicator = document.getElementById("offline-indicator")

    if (isOnline) {
      offlineIndicator.classList.remove("show")
    } else {
      offlineIndicator.classList.add("show")
    }
  }

  setupPWA() {
    // Register service worker
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker
        .register("/service-worker.js")
        .then((registration) => {
          console.log("SW registered:", registration)
        })
        .catch((error) => {
          console.log("SW registration failed:", error)
        })
    }

    // Handle install prompt
    let deferredPrompt

    window.addEventListener("beforeinstallprompt", (e) => {
      e.preventDefault()
      deferredPrompt = e

      // Show install button (you can add this to your UI)
      console.log("PWA install prompt available")
    })

    // Handle app installed
    window.addEventListener("appinstalled", () => {
      console.log("PWA installed successfully")
      deferredPrompt = null
    })
  }

  // Utility methods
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
    if (accuracy === 100) return "Perfect Score! Outstanding!"
    if (accuracy >= 90) return "Excellent performance!"
    if (accuracy >= 80) return "Great job!"
    if (accuracy >= 70) return "Good work!"
    if (accuracy >= 60) return "Not bad, keep practicing!"
    return "Keep trying, you'll improve!"
  }

  // Data persistence methods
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

  checkSavedProgress() {
    const savedProgress = this.getSavedProgress()
    if (savedProgress) {
      document.getElementById("resume-quiz").style.display = "inline-block"
    }
  }

  loadSavedData() {
    // Load theme
    const savedTheme = localStorage.getItem("knowvia_theme")
    if (savedTheme) {
      this.currentTheme = savedTheme
    }
  }

  saveToLeaderboard(entry) {
    let leaderboard = this.getLeaderboard()
    leaderboard.push(entry)

    // Sort by score (descending)
    leaderboard.sort((a, b) => b.score - a.score)

    // Keep only top 50
    leaderboard = leaderboard.slice(0, 50)

    localStorage.setItem("knowvia_leaderboard", JSON.stringify(leaderboard))
  }

  getLeaderboard() {
    const saved = localStorage.getItem("knowvia_leaderboard")
    return saved ? JSON.parse(saved) : []
  }

  getFilteredLeaderboard(category, timeframe) {
    let leaderboard = this.getLeaderboard()

    // Filter by category
    if (category !== "all") {
      leaderboard = leaderboard.filter((entry) => entry.category === category)
    }

    // Filter by timeframe
    if (timeframe !== "all") {
      const now = new Date()
      const filterDate = new Date()

      if (timeframe === "week") {
        filterDate.setDate(now.getDate() - 7)
      } else if (timeframe === "month") {
        filterDate.setMonth(now.getMonth() - 1)
      }

      leaderboard = leaderboard.filter((entry) => new Date(entry.date) >= filterDate)
    }

    return leaderboard.slice(0, 10) // Top 10
  }
}

// Initialize the application when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  window.knowviaApp = new KnowviaApp()
})

// Export for global use
window.KnowviaApp = KnowviaApp
