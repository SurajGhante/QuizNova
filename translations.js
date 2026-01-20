// Translation system for multilingual support
const translations = {
  en: {
    welcome_title: "Welcome to Knowvia!",
    welcome_subtitle: "Test your knowledge with our interactive quiz",
    username_label: "Your Name:",
    category_label: "Category:",
    difficulty_label: "Difficulty:",
    theme_label: "Theme:",
    category_general: "General Knowledge",
    category_science: "Science",
    category_history: "History",
    category_geography: "Geography",
    difficulty_easy: "Easy",
    difficulty_medium: "Medium",
    difficulty_hard: "Hard",
    start_quiz: "Start Quiz",
    resume_quiz: "Resume Quiz",
    view_leaderboard: "Leaderboard",
    pause_quiz: "Pause",
    next_question: "Next",
    quiz_complete: "Quiz Complete!",
    review_answers: "Review Answers",
    restart_quiz: "Start New Quiz",
    review_title: "Review Your Answers",
    close_review: "Close Review",
    leaderboard_title: "Leaderboard",
    close_leaderboard: "Close",
    chatbot_title: "Quiz Assistant",
    chatbot_placeholder: "Ask for a hint...",
    final_score: "Final Score",
    correct_answer: "Correct Answer",
    your_answer: "Your Answer",
    explanation: "Explanation",
    score_label: "Score",
    accuracy_label: "Accuracy",
    time_label: "Avg. Time",
    category_breakdown: "Category Breakdown",
    congratulations: "Congratulations!",
    good_job: "Good Job!",
    keep_practicing: "Keep Practicing!",
    excellent: "Excellent!",
    perfect_score: "Perfect Score!",
    quiz_paused: "Quiz Paused",
    resume: "Resume",
    quit: "Quit",
    save_progress: "Progress Saved",
    no_scores: "No scores yet. Be the first!",
    enter_name: "Please enter your name",
    select_category: "Please select a category",
    question_of: "Question {current} of {total}",
    time_up: "Time's up!",
    loading: "Loading...",
    error: "Something went wrong. Please try again.",
    hint_available: "Hint available - ask the chatbot!",
    chatbot_greeting: "Hi! I'm your quiz assistant. Ask me for hints or help!",
    chatbot_hint_request: "Here's a hint for the current question:",
    chatbot_no_question: "Start a quiz first, then I can help with hints!",
    chatbot_general_help: "I can help you with quiz questions. Just ask for a hint!",
    points: "points",
    seconds: "seconds",
    minutes: "minutes",
  },
  hi: {
    welcome_title: "नॉविया में आपका स्वागत है!",
    welcome_subtitle: "हमारी इंटरैक्टिव क्विज़ के साथ अपने ज्ञान का परीक्षण करें",
    username_label: "आपका नाम:",
    category_label: "श्रेणी:",
    difficulty_label: "कठिनाई:",
    theme_label: "थीम:",
    category_general: "सामान्य ज्ञान",
    category_science: "विज्ञान",
    category_history: "इतिहास",
    category_geography: "भूगोल",
    difficulty_easy: "आसान",
    difficulty_medium: "मध्यम",
    difficulty_hard: "कठिन",
    start_quiz: "क्विज़ शुरू करें",
    resume_quiz: "क्विज़ जारी रखें",
    view_leaderboard: "लीडरबोर्ड",
    pause_quiz: "रोकें",
    next_question: "अगला",
    quiz_complete: "क्विज़ पूर्ण!",
    review_answers: "उत्तर देखें",
    restart_quiz: "नई क्विज़ शुरू करें",
    review_title: "अपने उत्तरों की समीक्षा करें",
    close_review: "समीक्षा बंद करें",
    leaderboard_title: "लीडरबोर्ड",
    close_leaderboard: "बंद करें",
    chatbot_title: "क्विज़ सहायक",
    chatbot_placeholder: "संकेत मांगें...",
    final_score: "अंतिम स्कोर",
    correct_answer: "सही उत्तर",
    your_answer: "आपका उत्तर",
    explanation: "व्याख्या",
    score_label: "स्कोर",
    accuracy_label: "सटीकता",
    time_label: "औसत समय",
    category_breakdown: "श्रेणी विवरण",
    congratulations: "बधाई हो!",
    good_job: "अच्छा काम!",
    keep_practicing: "अभ्यास जारी रखें!",
    excellent: "उत्कृष्ट!",
    perfect_score: "पूर्ण स्कोर!",
    quiz_paused: "क्विज़ रोका गया",
    resume: "जारी रखें",
    quit: "छोड़ें",
    save_progress: "प्रगति सहेजी गई",
    no_scores: "अभी तक कोई स्कोर नहीं। पहले बनें!",
    enter_name: "कृपया अपना नाम दर्ज करें",
    select_category: "कृपया एक श्रेणी चुनें",
    question_of: "प्रश्न {current} का {total}",
    time_up: "समय समाप्त!",
    loading: "लोड हो रहा है...",
    error: "कुछ गलत हुआ। कृपया पुनः प्रयास करें।",
    hint_available: "संकेत उपलब्ध - चैटबॉट से पूछें!",
    chatbot_greeting: "नमस्ते! मैं आपका क्विज़ सहायक हूं। मुझसे संकेत या सहायता मांगें!",
    chatbot_hint_request: "वर्तमान प्रश्न के लिए यहां एक संकेत है:",
    chatbot_no_question: "पहले क्विज़ शुरू करें, फिर मैं संकेत दे सकूंगा!",
    chatbot_general_help: "मैं क्विज़ प्रश्नों में आपकी सहायता कर सकता हूं। बस संकेत मांगें!",
    points: "अंक",
    seconds: "सेकंड",
    minutes: "मिनट",
  },
  fr: {
    welcome_title: "Bienvenue sur Knowvia !",
    welcome_subtitle: "Testez vos connaissances avec notre quiz interactif",
    username_label: "Votre nom :",
    category_label: "Catégorie :",
    difficulty_label: "Difficulté :",
    theme_label: "Thème :",
    category_general: "Culture générale",
    category_science: "Science",
    category_history: "Histoire",
    category_geography: "Géographie",
    difficulty_easy: "Facile",
    difficulty_medium: "Moyen",
    difficulty_hard: "Difficile",
    start_quiz: "Commencer le quiz",
    resume_quiz: "Reprendre le quiz",
    view_leaderboard: "Classement",
    pause_quiz: "Pause",
    next_question: "Suivant",
    quiz_complete: "Quiz terminé !",
    review_answers: "Revoir les réponses",
    restart_quiz: "Nouveau quiz",
    review_title: "Revoir vos réponses",
    close_review: "Fermer la révision",
    leaderboard_title: "Classement",
    close_leaderboard: "Fermer",
    chatbot_title: "Assistant Quiz",
    chatbot_placeholder: "Demandez un indice...",
    final_score: "Score final",
    correct_answer: "Bonne réponse",
    your_answer: "Votre réponse",
    explanation: "Explication",
    score_label: "Score",
    accuracy_label: "Précision",
    time_label: "Temps moy.",
    category_breakdown: "Répartition par catégorie",
    congratulations: "Félicitations !",
    good_job: "Bon travail !",
    keep_practicing: "Continuez à vous entraîner !",
    excellent: "Excellent !",
    perfect_score: "Score parfait !",
    quiz_paused: "Quiz en pause",
    resume: "Reprendre",
    quit: "Quitter",
    save_progress: "Progrès sauvegardé",
    no_scores: "Aucun score pour le moment. Soyez le premier !",
    enter_name: "Veuillez entrer votre nom",
    select_category: "Veuillez sélectionner une catégorie",
    question_of: "Question {current} sur {total}",
    time_up: "Temps écoulé !",
    loading: "Chargement...",
    error: "Quelque chose s'est mal passé. Veuillez réessayer.",
    hint_available: "Indice disponible - demandez au chatbot !",
    chatbot_greeting: "Salut ! Je suis votre assistant quiz. Demandez-moi des indices ou de l'aide !",
    chatbot_hint_request: "Voici un indice pour la question actuelle :",
    chatbot_no_question: "Commencez d'abord un quiz, puis je pourrai vous aider avec des indices !",
    chatbot_general_help: "Je peux vous aider avec les questions du quiz. Demandez simplement un indice !",
    points: "points",
    seconds: "secondes",
    minutes: "minutes",
  },
}

// Translation utility functions
let currentLanguage = "en"

function setLanguage(lang) {
  currentLanguage = lang
  updatePageTranslations()
  localStorage.setItem("knowvia_language", lang)
}

function translate(key, replacements = {}) {
  let text = translations[currentLanguage][key] || translations["en"][key] || key

  // Replace placeholders
  Object.keys(replacements).forEach((placeholder) => {
    text = text.replace(`{${placeholder}}`, replacements[placeholder])
  })

  return text
}

function updatePageTranslations() {
  const elements = document.querySelectorAll("[data-translate]")
  elements.forEach((element) => {
    const key = element.getAttribute("data-translate")
    element.textContent = translate(key)
  })

  // Update placeholders
  const placeholderElements = document.querySelectorAll("[data-translate-placeholder]")
  placeholderElements.forEach((element) => {
    const key = element.getAttribute("data-translate-placeholder")
    element.placeholder = translate(key)
  })
}

// Initialize language from localStorage or browser preference
function initializeLanguage() {
  const savedLanguage = localStorage.getItem("knowvia_language")
  const browserLanguage = navigator.language.split("-")[0]

  if (savedLanguage && translations[savedLanguage]) {
    currentLanguage = savedLanguage
  } else if (translations[browserLanguage]) {
    currentLanguage = browserLanguage
  }

  document.getElementById("language-select").value = currentLanguage
  updatePageTranslations()
}

// Export for use in other modules
if (typeof module !== "undefined" && module.exports) {
  module.exports = { translations, setLanguage, translate, updatePageTranslations, initializeLanguage }
}
