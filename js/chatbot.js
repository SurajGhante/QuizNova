// Advanced chatbot system for Knowvia
class QuizChatbot {
  constructor() {
    this.isOpen = false
    this.currentQuestion = null
    this.conversationHistory = []
    this.responses = this.initializeResponses()

    this.initializeElements()
    this.setupEventListeners()
    this.addWelcomeMessage()
  }

  initializeElements() {
    this.toggleButton = document.getElementById("chatbot-toggle")
    this.panel = document.getElementById("chatbot-panel")
    this.closeButton = document.getElementById("chatbot-close")
    this.messagesContainer = document.getElementById("chatbot-messages")
    this.input = document.getElementById("chatbot-input-field")
    this.sendButton = document.getElementById("chatbot-send")
    this.badge = document.getElementById("chatbot-badge")
    this.suggestions = document.querySelectorAll(".suggestion-btn")
  }

  setupEventListeners() {
    this.toggleButton.addEventListener("click", () => this.togglePanel())
    this.closeButton.addEventListener("click", () => this.closePanel())
    this.sendButton.addEventListener("click", () => this.sendMessage())

    this.input.addEventListener("keypress", (e) => {
      if (e.key === "Enter") {
        this.sendMessage()
      }
    })

    // Suggestion buttons
    this.suggestions.forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const message = e.target.getAttribute("data-message")
        this.input.value = message
        this.sendMessage()
      })
    })

    // Close panel when clicking outside
    document.addEventListener("click", (e) => {
      if (this.isOpen && !this.panel.contains(e.target) && !this.toggleButton.contains(e.target)) {
        this.closePanel()
      }
    })

    // Listen for language changes
    window.addEventListener("languageChanged", () => {
      this.updateResponses()
    })
  }

  initializeResponses() {
    return {
      greetings: [
        "chatbot_greeting",
        "Hello! Ready to test your knowledge?",
        "Hi there! I'm here to help with your quiz journey.",
        "Hey! Ask me for hints or quiz tips anytime!",
      ],
      hints: [
        "chatbot_hint",
        "Think about the key words in the question.",
        "Try to eliminate obviously wrong answers first.",
        "Consider what you know about this topic.",
        "Look for clues in the question itself.",
      ],
      scoring: [
        "chatbot_scoring",
        "Higher difficulty questions give more points.",
        "Speed bonuses reward quick correct answers.",
        "Accuracy is more important than speed.",
      ],
      rules: [
        "chatbot_rules",
        "Read each question carefully before answering.",
        "You have 15 seconds per question.",
        "Choose the best answer from the options given.",
      ],
      encouragement: [
        "You're doing great! Keep it up!",
        "Don't worry about mistakes - they help you learn!",
        "Every expert was once a beginner.",
        "Practice makes perfect!",
      ],
      thanks: [
        "You're welcome! Good luck with your quiz!",
        "Happy to help! Keep up the great work!",
        "Anytime! I'm here whenever you need assistance.",
      ],
    }
  }

  updateResponses() {
    // Update responses based on current language
    this.responses.greetings[0] = window.translate("chatbot_greeting")
    this.responses.hints[0] = window.translate("chatbot_hint")
    this.responses.scoring[0] = window.translate("chatbot_scoring")
    this.responses.rules[0] = window.translate("chatbot_rules")
  }

  togglePanel() {
    if (this.isOpen) {
      this.closePanel()
    } else {
      this.openPanel()
    }
  }

  openPanel() {
    this.panel.classList.add("active")
    this.isOpen = true
    this.input.focus()
    this.hideBadge()

    // Add entrance animation
    window.TransitionAnimations.slideIn(this.panel, "up")
  }

  closePanel() {
    this.panel.classList.remove("active")
    this.isOpen = false
  }

  showBadge(count = 1) {
    this.badge.textContent = count
    this.badge.style.display = "flex"
  }

  hideBadge() {
    this.badge.style.display = "none"
  }

  addWelcomeMessage() {
    this.addBotMessage(window.translate("chatbot_greeting"))
  }

  sendMessage() {
    const message = this.input.value.trim()
    if (!message) return

    this.addUserMessage(message)
    this.input.value = ""

    // Show typing indicator
    this.showTypingIndicator()

    // Process message and generate response
    setTimeout(
      () => {
        this.hideTypingIndicator()
        const response = this.generateResponse(message)
        this.addBotMessage(response)
      },
      800 + Math.random() * 1200,
    ) // Realistic typing delay
  }

  addUserMessage(message) {
    const messageElement = this.createMessageElement(message, "user")
    this.messagesContainer.appendChild(messageElement)
    this.scrollToBottom()

    this.conversationHistory.push({
      type: "user",
      message,
      timestamp: Date.now(),
    })
  }

  addBotMessage(message) {
    const messageElement = this.createMessageElement(message, "bot")
    this.messagesContainer.appendChild(messageElement)
    this.scrollToBottom()

    this.conversationHistory.push({
      type: "bot",
      message,
      timestamp: Date.now(),
    })

    // Show badge if panel is closed
    if (!this.isOpen) {
      this.showBadge()
    }
  }

  createMessageElement(message, type) {
    const messageDiv = document.createElement("div")
    messageDiv.className = `chatbot-message ${type}`
    messageDiv.textContent = message

    // Add timestamp
    const timestamp = document.createElement("div")
    timestamp.className = "message-timestamp"
    timestamp.textContent = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    })
    messageDiv.appendChild(timestamp)

    return messageDiv
  }

  showTypingIndicator() {
    const typingDiv = document.createElement("div")
    typingDiv.className = "chatbot-message bot typing"
    typingDiv.id = "typing-indicator"

    const dotsContainer = document.createElement("div")
    dotsContainer.className = "typing-dots"

    for (let i = 0; i < 3; i++) {
      const dot = document.createElement("span")
      dot.className = "typing-dot"
      dotsContainer.appendChild(dot)
    }

    typingDiv.appendChild(dotsContainer)
    this.messagesContainer.appendChild(typingDiv)
    this.scrollToBottom()

    // Animate dots
    this.animateTypingDots()
  }

  hideTypingIndicator() {
    const typingIndicator = document.getElementById("typing-indicator")
    if (typingIndicator) {
      typingIndicator.remove()
    }
  }

  animateTypingDots() {
    const dots = document.querySelectorAll(".typing-dot")
    let currentDot = 0

    const interval = setInterval(() => {
      dots.forEach((dot, index) => {
        dot.style.opacity = index === currentDot ? "1" : "0.3"
      })
      currentDot = (currentDot + 1) % dots.length

      // Stop if typing indicator is removed
      if (!document.getElementById("typing-indicator")) {
        clearInterval(interval)
      }
    }, 500)
  }

  scrollToBottom() {
    this.messagesContainer.scrollTop = this.messagesContainer.scrollHeight
  }

  generateResponse(userMessage) {
    const message = userMessage.toLowerCase()

    // Check for specific keywords and respond accordingly
    if (this.containsAny(message, ["hint", "help", "clue", "stuck"])) {
      return this.generateHint()
    }

    if (this.containsAny(message, ["score", "points", "scoring"])) {
      return this.getRandomResponse("scoring")
    }

    if (this.containsAny(message, ["rule", "rules", "how to", "instructions"])) {
      return this.getRandomResponse("rules")
    }

    if (this.containsAny(message, ["hello", "hi", "hey", "greetings"])) {
      return this.getRandomResponse("greetings")
    }

    if (this.containsAny(message, ["thank", "thanks", "appreciate"])) {
      return this.getRandomResponse("thanks")
    }

    if (this.containsAny(message, ["encourage", "motivation", "difficult", "hard"])) {
      return this.getRandomResponse("encouragement")
    }

    if (this.containsAny(message, ["time", "timer", "seconds"])) {
      return "You have 15 seconds per question. Don't rush, but don't overthink it either!"
    }

    if (this.containsAny(message, ["category", "categories", "topic", "subject"])) {
      return "You can choose from General Knowledge, Science, History, and Geography. Pick what interests you most!"
    }

    if (this.containsAny(message, ["difficulty", "easy", "medium", "hard"])) {
      return "Easy questions are great for beginners, medium for regular practice, and hard for experts. Choose based on your confidence level!"
    }

    if (this.containsAny(message, ["language", "languages", "translate"])) {
      return "Knowvia supports English, Hindi (हिंदी), and French (Français). You can switch languages anytime!"
    }

    // Default responses for unrecognized input
    const defaultResponses = [
      "I'm here to help with your quiz! Ask me for hints, rules, or scoring information.",
      "Not sure what you mean, but I can help with quiz questions, hints, and tips!",
      "Try asking me for a hint, or about scoring and rules!",
      "I'm your quiz assistant! I can provide hints and answer questions about the quiz.",
    ]

    return defaultResponses[Math.floor(Math.random() * defaultResponses.length)]
  }

  generateHint() {
    if (!this.currentQuestion) {
      return window.translate("chatbot_no_question")
    }

    const question = this.currentQuestion
    const hints = []

    // Generate contextual hints based on question content
    const questionText = question.question.toLowerCase()
    const correctAnswer = question.options[question.correct]

    // Category-specific hints
    if (question.category === "science") {
      hints.push("Think about scientific principles and natural phenomena.")
      hints.push("Consider what you know about physics, chemistry, or biology.")
    } else if (question.category === "history") {
      hints.push("Think about historical events and important dates.")
      hints.push("Consider the time period and geographical context.")
    } else if (question.category === "geography") {
      hints.push("Think about locations, countries, and physical features.")
      hints.push("Consider climate, population, and geographical relationships.")
    }

    // Question type hints
    if (questionText.includes("capital")) {
      hints.push("Think about major cities and seats of government.")
    }

    if (questionText.includes("largest") || questionText.includes("biggest")) {
      hints.push("Consider size, scale, and measurements.")
    }

    if (questionText.includes("smallest") || questionText.includes("shortest")) {
      hints.push("Think about minimal values and compact sizes.")
    }

    if (questionText.includes("first") || questionText.includes("invented")) {
      hints.push("Consider historical firsts and innovations.")
    }

    if (questionText.includes("chemical") || questionText.includes("element")) {
      hints.push("Think about the periodic table and chemical properties.")
    }

    // Add letter hint
    hints.push(`The correct answer starts with "${correctAnswer.charAt(0)}".`)

    // Add elimination hint
    hints.push("Try eliminating the answers that seem obviously incorrect.")

    // Return random hint
    const randomHint = hints[Math.floor(Math.random() * hints.length)]
    return `${window.translate("chatbot_hint")} ${randomHint}`
  }

  getRandomResponse(category) {
    const responses = this.responses[category]
    return responses[Math.floor(Math.random() * responses.length)]
  }

  containsAny(text, keywords) {
    return keywords.some((keyword) => text.includes(keyword))
  }

  setCurrentQuestion(question) {
    this.currentQuestion = question
  }

  clearConversation() {
    this.messagesContainer.innerHTML = ""
    this.conversationHistory = []
    this.addWelcomeMessage()
  }

  exportConversation() {
    return {
      history: this.conversationHistory,
      timestamp: Date.now(),
      language: window.currentLanguage,
    }
  }

  importConversation(data) {
    this.conversationHistory = data.history || []
    this.messagesContainer.innerHTML = ""

    // Rebuild conversation
    this.conversationHistory.forEach((entry) => {
      const messageElement = this.createMessageElement(entry.message, entry.type)
      this.messagesContainer.appendChild(messageElement)
    })

    this.scrollToBottom()
  }
}

// Initialize chatbot when DOM is loaded
let quizChatbot

document.addEventListener("DOMContentLoaded", () => {
  quizChatbot = new QuizChatbot()
})

// Export for global use
window.QuizChatbot = QuizChatbot
window.quizChatbot = quizChatbot
