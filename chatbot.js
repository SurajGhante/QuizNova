// Chatbot functionality for quiz assistance
class QuizChatbot {
  constructor() {
    this.isOpen = false
    this.currentQuestion = null
    this.conversationHistory = []

    this.initializeElements()
    this.setupEventListeners()
    this.addWelcomeMessage()
  }

  initializeElements() {
    this.toggleButton = document.getElementById("chatbot-toggle")
    this.panel = document.getElementById("chatbot-panel")
    this.closeButton = document.getElementById("chatbot-close")
    this.messagesContainer = document.getElementById("chatbot-messages")
    this.input = document.getElementById("chatbot-input")
    this.sendButton = document.getElementById("chatbot-send")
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

    // Close panel when clicking outside
    document.addEventListener("click", (e) => {
      if (this.isOpen && !this.panel.contains(e.target) && !this.toggleButton.contains(e.target)) {
        this.closePanel()
      }
    })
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
  }

  closePanel() {
    this.panel.classList.remove("active")
    this.isOpen = false
  }

  addWelcomeMessage() {
    this.addBotMessage(this.translate("chatbot_greeting"))
  }

  sendMessage() {
    const message = this.input.value.trim()
    if (!message) return

    this.addUserMessage(message)
    this.input.value = ""

    // Process the message and generate response
    setTimeout(() => {
      const response = this.generateResponse(message)
      this.addBotMessage(response)
    }, 500)
  }

  addUserMessage(message) {
    const messageElement = this.createMessageElement(message, "user")
    this.messagesContainer.appendChild(messageElement)
    this.scrollToBottom()

    this.conversationHistory.push({ type: "user", message, timestamp: Date.now() })
  }

  addBotMessage(message) {
    const messageElement = this.createMessageElement(message, "bot")
    this.messagesContainer.appendChild(messageElement)
    this.scrollToBottom()

    this.conversationHistory.push({ type: "bot", message, timestamp: Date.now() })
  }

  createMessageElement(message, type) {
    const messageDiv = document.createElement("div")
    messageDiv.className = `chatbot-message ${type}`
    messageDiv.textContent = message

    // Add animation
    messageDiv.style.opacity = "0"
    messageDiv.style.transform = "translateY(10px)"

    setTimeout(() => {
      messageDiv.style.transition = "opacity 0.3s ease, transform 0.3s ease"
      messageDiv.style.opacity = "1"
      messageDiv.style.transform = "translateY(0)"
    }, 10)

    return messageDiv
  }

  scrollToBottom() {
    this.messagesContainer.scrollTop = this.messagesContainer.scrollHeight
  }

  generateResponse(userMessage) {
    const message = userMessage.toLowerCase()

    // Check for hint requests
    if (message.includes("hint") || message.includes("help") || message.includes("clue")) {
      return this.generateHint()
    }

    // Check for quiz-related questions
    if (message.includes("score") || message.includes("points")) {
      return this.getScoreInfo()
    }

    if (message.includes("time") || message.includes("timer")) {
      return this.getTimeInfo()
    }

    if (message.includes("question") || message.includes("answer")) {
      return this.getQuestionInfo()
    }

    if (message.includes("category") || message.includes("topic")) {
      return this.getCategoryInfo()
    }

    if (message.includes("difficulty")) {
      return this.getDifficultyInfo()
    }

    // Greeting responses
    if (message.includes("hello") || message.includes("hi") || message.includes("hey")) {
      return this.getGreetingResponse()
    }

    // Thank you responses
    if (message.includes("thank") || message.includes("thanks")) {
      return this.getThankYouResponse()
    }

    // Default response
    return this.getDefaultResponse()
  }

  generateHint() {
    if (!this.currentQuestion) {
      return this.translate("chatbot_no_question")
    }

    const hints = this.generateQuestionHints(this.currentQuestion)
    const randomHint = hints[Math.floor(Math.random() * hints.length)]

    return `${this.translate("chatbot_hint_request")} ${randomHint}`
  }

  generateQuestionHints(question) {
    const hints = []
    const correctAnswer = question.options[question.correct]

    // Generic hints based on question content
    if (question.question.toLowerCase().includes("capital")) {
      hints.push("Think about major cities and political centers.")
      hints.push("Consider which city houses the government.")
    }

    if (question.question.toLowerCase().includes("largest") || question.question.toLowerCase().includes("biggest")) {
      hints.push("Think about size, scale, or magnitude.")
      hints.push("Consider measurements and comparisons.")
    }

    if (question.question.toLowerCase().includes("year") || question.question.toLowerCase().includes("when")) {
      hints.push("Think about historical timelines.")
      hints.push("Consider major events and their dates.")
    }

    if (question.question.toLowerCase().includes("who")) {
      hints.push("Think about famous people or historical figures.")
      hints.push("Consider leaders, scientists, or artists.")
    }

    if (question.question.toLowerCase().includes("chemical") || question.question.toLowerCase().includes("element")) {
      hints.push("Think about the periodic table.")
      hints.push("Consider atomic properties and symbols.")
    }

    // Add a hint about the first letter
    hints.push(`The answer starts with the letter "${correctAnswer.charAt(0)}".`)

    // Add a hint about the length
    if (correctAnswer.length > 5) {
      hints.push("The answer is a longer word or phrase.")
    } else {
      hints.push("The answer is relatively short.")
    }

    return hints.length > 0 ? hints : ["Think carefully about the question and eliminate obviously wrong answers."]
  }

  getScoreInfo() {
    const responses = [
      "Your score depends on correct answers and response time. Faster correct answers earn more points!",
      "Each correct answer gives you points. Bonus points for quick responses!",
      "Keep answering correctly to improve your score. Speed matters too!",
    ]
    return responses[Math.floor(Math.random() * responses.length)]
  }

  getTimeInfo() {
    const responses = [
      "You have 15 seconds per question. Use your time wisely!",
      "The timer shows your remaining time. Don't rush, but don't wait too long!",
      "Quick answers earn bonus points, but accuracy is most important.",
    ]
    return responses[Math.floor(Math.random() * responses.length)]
  }

  getQuestionInfo() {
    const responses = [
      "Read each question carefully and consider all options before answering.",
      "If you're unsure, try to eliminate obviously wrong answers first.",
      "Some questions have images that provide important clues!",
    ]
    return responses[Math.floor(Math.random() * responses.length)]
  }

  getCategoryInfo() {
    const responses = [
      "You can choose from General Knowledge, Science, History, and Geography categories.",
      "Each category has questions of varying difficulty levels.",
      "Pick a category you're most confident about for better scores!",
    ]
    return responses[Math.floor(Math.random() * responses.length)]
  }

  getDifficultyInfo() {
    const responses = [
      "Easy questions are great for beginners. Hard questions challenge experts!",
      "Higher difficulty levels have more complex questions but offer more points.",
      "Start with easy if you're new, or challenge yourself with hard mode!",
    ]
    return responses[Math.floor(Math.random() * responses.length)]
  }

  getGreetingResponse() {
    const responses = [
      "Hello! Ready to test your knowledge?",
      "Hi there! I'm here to help with your quiz journey.",
      "Hey! Ask me for hints or quiz tips anytime!",
    ]
    return responses[Math.floor(Math.random() * responses.length)]
  }

  getThankYouResponse() {
    const responses = [
      "You're welcome! Good luck with your quiz!",
      "Happy to help! Keep up the great work!",
      "Anytime! I'm here whenever you need assistance.",
    ]
    return responses[Math.floor(Math.random() * responses.length)]
  }

  getDefaultResponse() {
    const responses = [
      this.translate("chatbot_general_help"),
      "I can help you with quiz questions, provide hints, or explain the rules.",
      "Ask me about scoring, timing, categories, or request a hint for the current question!",
      "I'm here to make your quiz experience better. What would you like to know?",
    ]
    return responses[Math.floor(Math.random() * responses.length)]
  }

  setCurrentQuestion(question) {
    this.currentQuestion = question
  }

  clearConversation() {
    this.messagesContainer.innerHTML = ""
    this.conversationHistory = []
    this.addWelcomeMessage()
  }

  // Simulate typing indicator
  showTypingIndicator() {
    const typingDiv = document.createElement("div")
    typingDiv.className = "chatbot-message bot typing"
    typingDiv.innerHTML = "<span>●</span><span>●</span><span>●</span>"
    typingDiv.id = "typing-indicator"

    this.messagesContainer.appendChild(typingDiv)
    this.scrollToBottom()

    // Animate dots
    const dots = typingDiv.querySelectorAll("span")
    let currentDot = 0

    const animateDots = () => {
      dots.forEach((dot, index) => {
        dot.style.opacity = index === currentDot ? "1" : "0.3"
      })
      currentDot = (currentDot + 1) % dots.length
    }

    const interval = setInterval(animateDots, 500)

    // Store interval for cleanup
    typingDiv.dataset.interval = interval
  }

  hideTypingIndicator() {
    const typingIndicator = document.getElementById("typing-indicator")
    if (typingIndicator) {
      clearInterval(typingIndicator.dataset.interval)
      typingIndicator.remove()
    }
  }

  translate(key) {
    const translations = {
      chatbot_greeting: "Hello! How can I assist you with your quiz?",
      chatbot_no_question: "There is no current question to provide a hint for.",
      chatbot_hint_request: "Here's a hint:",
    }
    return translations[key] || key
  }
}

// Initialize chatbot when DOM is loaded
let quizChatbot

document.addEventListener("DOMContentLoaded", () => {
  quizChatbot = new QuizChatbot()
})

// Export for use in other modules
if (typeof module !== "undefined" && module.exports) {
  module.exports = { QuizChatbot }
}
