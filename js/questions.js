// Comprehensive question database for Knowvia
const questionDatabase = {
  general: {
    easy: [
      {
        id: 1,
        question: {
          en: "What is the capital of France?",
          hi: "फ्रांस की राजधानी क्या है?",
          fr: "Quelle est la capitale de la France ?",
        },
        options: {
          en: ["London", "Berlin", "Paris", "Madrid"],
          hi: ["लंदन", "बर्लिन", "पेरिस", "मैड्रिड"],
          fr: ["Londres", "Berlin", "Paris", "Madrid"],
        },
        correct: 2,
        explanation: {
          en: "Paris is the capital and largest city of France, known for the Eiffel Tower.",
          hi: "पेरिस फ्रांस की राजधानी और सबसे बड़ा शहर है, जो एफिल टावर के लिए प्रसिद्ध है।",
          fr: "Paris est la capitale et la plus grande ville de France, connue pour la Tour Eiffel.",
        },
        image: "/placeholder.svg?height=200&width=300&text=Eiffel+Tower",
        category: "general",
        difficulty: "easy",
      },
      {
        id: 2,
        question: {
          en: "How many continents are there?",
          hi: "कितने महाद्वीप हैं?",
          fr: "Combien y a-t-il de continents ?",
        },
        options: {
          en: ["5", "6", "7", "8"],
          hi: ["5", "6", "7", "8"],
          fr: ["5", "6", "7", "8"],
        },
        correct: 2,
        explanation: {
          en: "There are 7 continents: Asia, Africa, North America, South America, Antarctica, Europe, and Australia.",
          hi: "7 महाद्वीप हैं: एशिया, अफ्रीका, उत्तरी अमेरिका, दक्षिण अमेरिका, अंटार्कटिका, यूरोप और ऑस्ट्रेलिया।",
          fr: "Il y a 7 continents : Asie, Afrique, Amérique du Nord, Amérique du Sud, Antarctique, Europe et Australie.",
        },
        category: "general",
        difficulty: "easy",
      },
      {
        id: 3,
        question: {
          en: "What is the largest ocean on Earth?",
          hi: "पृथ्वी पर सबसे बड़ा महासागर कौन सा है?",
          fr: "Quel est le plus grand océan sur Terre ?",
        },
        options: {
          en: ["Atlantic", "Indian", "Arctic", "Pacific"],
          hi: ["अटलांटिक", "हिंद", "आर्कटिक", "प्रशांत"],
          fr: ["Atlantique", "Indien", "Arctique", "Pacifique"],
        },
        correct: 3,
        explanation: {
          en: "The Pacific Ocean is the largest ocean, covering about one-third of Earth's surface.",
          hi: "प्रशांत महासागर सबसे बड़ा महासागर है, जो पृथ्वी की सतह का लगभग एक तिहाई हिस्सा कवर करता है।",
          fr: "L'océan Pacifique est le plus grand océan, couvrant environ un tiers de la surface de la Terre.",
        },
        category: "general",
        difficulty: "easy",
      },
      {
        id: 4,
        question: {
          en: "Which planet is known as the Red Planet?",
          hi: "कौन सा ग्रह लाल ग्रह के नाम से जाना जाता है?",
          fr: "Quelle planète est connue sous le nom de planète rouge ?",
        },
        options: {
          en: ["Venus", "Mars", "Jupiter", "Saturn"],
          hi: ["शुक्र", "मंगल", "बृहस्पति", "शनि"],
          fr: ["Vénus", "Mars", "Jupiter", "Saturne"],
        },
        correct: 1,
        explanation: {
          en: "Mars is called the Red Planet due to iron oxide (rust) on its surface.",
          hi: "मंगल को लाल ग्रह कहा जाता है क्योंकि इसकी सतह पर आयरन ऑक्साइड (जंग) है।",
          fr: "Mars est appelée la planète rouge en raison de l'oxyde de fer (rouille) sur sa surface.",
        },
        image: "/placeholder.svg?height=200&width=300&text=Mars",
        category: "general",
        difficulty: "easy",
      },
      {
        id: 5,
        question: {
          en: "What is the chemical symbol for water?",
          hi: "पानी का रासायनिक प्रतीक क्या है?",
          fr: "Quel est le symbole chimique de l'eau ?",
        },
        options: {
          en: ["H2O", "CO2", "NaCl", "O2"],
          hi: ["H2O", "CO2", "NaCl", "O2"],
          fr: ["H2O", "CO2", "NaCl", "O2"],
        },
        correct: 0,
        explanation: {
          en: "H2O represents water - two hydrogen atoms bonded to one oxygen atom.",
          hi: "H2O पानी को दर्शाता है - दो हाइड्रोजन परमाणु एक ऑक्सीजन परमाणु से जुड़े हुए।",
          fr: "H2O représente l'eau - deux atomes d'hydrogène liés à un atome d'oxygène.",
        },
        category: "general",
        difficulty: "easy",
      },
    ],
    medium: [
      {
        id: 6,
        question: {
          en: "Who painted the Mona Lisa?",
          hi: "मोना लिसा को किसने चित्रित किया?",
          fr: "Qui a peint la Joconde ?",
        },
        options: {
          en: ["Michelangelo", "Leonardo da Vinci", "Raphael", "Donatello"],
          hi: ["माइकल एंजेलो", "लियोनार्डो दा विंची", "राफेल", "डोनाटेलो"],
          fr: ["Michel-Ange", "Léonard de Vinci", "Raphaël", "Donatello"],
        },
        correct: 1,
        explanation: {
          en: "Leonardo da Vinci painted the Mona Lisa between 1503 and 1519.",
          hi: "लियोनार्डो दा विंची ने 1503 और 1519 के बीच मोना लिसा को चित्रित किया।",
          fr: "Léonard de Vinci a peint la Joconde entre 1503 et 1519.",
        },
        image: "/placeholder.svg?height=200&width=300&text=Mona+Lisa",
        category: "general",
        difficulty: "medium",
      },
      {
        id: 7,
        question: {
          en: "What is the smallest country in the world?",
          hi: "दुनिया का सबसे छोटा देश कौन सा है?",
          fr: "Quel est le plus petit pays du monde ?",
        },
        options: {
          en: ["Monaco", "Vatican City", "San Marino", "Liechtenstein"],
          hi: ["मोनाको", "वेटिकन सिटी", "सैन मारिनो", "लिकटेंस्टीन"],
          fr: ["Monaco", "Cité du Vatican", "Saint-Marin", "Liechtenstein"],
        },
        correct: 1,
        explanation: {
          en: "Vatican City is the smallest country with an area of just 0.17 square miles.",
          hi: "वेटिकन सिटी सबसे छोटा देश है जिसका क्षेत्रफल केवल 0.17 वर्ग मील है।",
          fr: "La Cité du Vatican est le plus petit pays avec une superficie de seulement 0,17 miles carrés.",
        },
        category: "general",
        difficulty: "medium",
      },
      {
        id: 8,
        question: {
          en: "Which element has the atomic number 1?",
          hi: "किस तत्व का परमाणु क्रमांक 1 है?",
          fr: "Quel élément a le numéro atomique 1 ?",
        },
        options: {
          en: ["Helium", "Hydrogen", "Lithium", "Carbon"],
          hi: ["हीलियम", "हाइड्रोजन", "लिथियम", "कार्बन"],
          fr: ["Hélium", "Hydrogène", "Lithium", "Carbone"],
        },
        correct: 1,
        explanation: {
          en: "Hydrogen has atomic number 1, making it the lightest element.",
          hi: "हाइड्रोजन का परमाणु क्रमांक 1 है, जो इसे सबसे हल्का तत्व बनाता है।",
          fr: "L'hydrogène a le numéro atomique 1, ce qui en fait l'élément le plus léger.",
        },
        category: "general",
        difficulty: "medium",
      },
      {
        id: 9,
        question: {
          en: "In which year did World War II end?",
          hi: "द्वितीय विश्व युद्ध किस वर्ष समाप्त हुआ?",
          fr: "En quelle année la Seconde Guerre mondiale s'est-elle terminée ?",
        },
        options: {
          en: ["1944", "1945", "1946", "1947"],
          hi: ["1944", "1945", "1946", "1947"],
          fr: ["1944", "1945", "1946", "1947"],
        },
        correct: 1,
        explanation: {
          en: "World War II ended in 1945 with Japan's surrender in September.",
          hi: "द्वितीय विश्व युद्ध 1945 में सितंबर में जापान के आत्मसमर्पण के साथ समाप्त हुआ।",
          fr: "La Seconde Guerre mondiale s'est terminée en 1945 avec la reddition du Japon en septembre.",
        },
        category: "general",
        difficulty: "medium",
      },
      {
        id: 10,
        question: {
          en: "What is the largest mammal in the world?",
          hi: "दुनिया का सबसे बड़ा स्तनधारी कौन सा है?",
          fr: "Quel est le plus grand mammifère du monde ?",
        },
        options: {
          en: ["African Elephant", "Blue Whale", "Giraffe", "Polar Bear"],
          hi: ["अफ्रीकी हाथी", "नीली व्हेल", "जिराफ", "ध्रुवीय भालू"],
          fr: ["Éléphant d'Afrique", "Baleine bleue", "Girafe", "Ours polaire"],
        },
        correct: 1,
        explanation: {
          en: "The blue whale is the largest mammal and animal ever known to exist.",
          hi: "नीली व्हेल सबसे बड़ा स्तनधारी और अब तक का सबसे बड़ा जानवर है।",
          fr: "La baleine bleue est le plus grand mammifère et animal jamais connu.",
        },
        image: "/placeholder.svg?height=200&width=300&text=Blue+Whale",
        category: "general",
        difficulty: "medium",
      },
    ],
    hard: [
      {
        id: 11,
        question: {
          en: "What is the Planck constant approximately equal to?",
          hi: "प्लांक स्थिरांक लगभग किसके बराबर है?",
          fr: "À quoi la constante de Planck est-elle approximativement égale ?",
        },
        options: {
          en: ["6.626 × 10⁻³⁴ J⋅s", "6.626 × 10⁻²⁷ J⋅s", "6.626 × 10⁻³¹ J⋅s", "6.626 × 10⁻²⁸ J⋅s"],
          hi: ["6.626 × 10⁻³⁴ J⋅s", "6.626 × 10⁻²⁷ J⋅s", "6.626 × 10⁻³¹ J⋅s", "6.626 × 10⁻²⁸ J⋅s"],
          fr: ["6,626 × 10⁻³⁴ J⋅s", "6,626 × 10⁻²⁷ J⋅s", "6,626 × 10⁻³¹ J⋅s", "6,626 × 10⁻²⁸ J⋅s"],
        },
        correct: 0,
        explanation: {
          en: "The Planck constant is 6.626 × 10⁻³⁴ J⋅s, fundamental in quantum mechanics.",
          hi: "प्लांक स्थिरांक 6.626 × 10⁻³⁴ J⋅s है, जो क्वांटम यांत्रिकी में मौलिक है।",
          fr: "La constante de Planck est 6,626 × 10⁻³⁴ J⋅s, fondamentale en mécanique quantique.",
        },
        category: "general",
        difficulty: "hard",
      },
      {
        id: 12,
        question: {
          en: "Who developed the theory of general relativity?",
          hi: "सामान्य सापेक्षता का सिद्धांत किसने विकसित किया?",
          fr: "Qui a développé la théorie de la relativité générale ?",
        },
        options: {
          en: ["Isaac Newton", "Albert Einstein", "Niels Bohr", "Max Planck"],
          hi: ["आइजक न्यूटन", "अल्बर्ट आइंस्टाइन", "नील्स बोह्र", "मैक्स प्लांक"],
          fr: ["Isaac Newton", "Albert Einstein", "Niels Bohr", "Max Planck"],
        },
        correct: 1,
        explanation: {
          en: "Albert Einstein developed general relativity, published in 1915.",
          hi: "अल्बर्ट आइंस्टाइन ने सामान्य सापेक्षता विकसित की, जो 1915 में प्रकाशित हुई।",
          fr: "Albert Einstein a développé la relativité générale, publiée en 1915.",
        },
        category: "general",
        difficulty: "hard",
      },
      {
        id: 13,
        question: {
          en: "What is the most abundant gas in Earth's atmosphere?",
          hi: "पृथ्वी के वायुमंडल में सबसे प्रचुर गैस कौन सी है?",
          fr: "Quel est le gaz le plus abondant dans l'atmosphère terrestre ?",
        },
        options: {
          en: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Argon"],
          hi: ["ऑक्सीजन", "कार्बन डाइऑक्साइड", "नाइट्रोजन", "आर्गन"],
          fr: ["Oxygène", "Dioxyde de carbone", "Azote", "Argon"],
        },
        correct: 2,
        explanation: {
          en: "Nitrogen makes up about 78% of Earth's atmosphere.",
          hi: "नाइट्रोजन पृथ्वी के वायुमंडल का लगभग 78% हिस्सा बनाती है।",
          fr: "L'azote constitue environ 78% de l'atmosphère terrestre.",
        },
        category: "general",
        difficulty: "hard",
      },
      {
        id: 14,
        question: {
          en: "Which ancient wonder was located in Alexandria?",
          hi: "कौन सा प्राचीन आश्चर्य अलेक्जेंड्रिया में स्थित था?",
          fr: "Quelle merveille antique était située à Alexandrie ?",
        },
        options: {
          en: ["Hanging Gardens", "Lighthouse of Alexandria", "Colossus of Rhodes", "Temple of Artemis"],
          hi: ["लटकते बगीचे", "अलेक्जेंड्रिया का प्रकाशस्तंभ", "रोड्स का कोलोसस", "आर्टेमिस का मंदिर"],
          fr: ["Jardins suspendus", "Phare d'Alexandrie", "Colosse de Rhodes", "Temple d'Artémis"],
        },
        correct: 1,
        explanation: {
          en: "The Lighthouse of Alexandria was one of the Seven Wonders of the Ancient World.",
          hi: "अलेक्जेंड्रिया का प्रकाशस्तंभ प्राचीन दुनिया के सात आश्चर्यों में से एक था।",
          fr: "Le Phare d'Alexandrie était l'une des Sept Merveilles du monde antique.",
        },
        image: "/placeholder.svg?height=200&width=300&text=Lighthouse",
        category: "general",
        difficulty: "hard",
      },
      {
        id: 15,
        question: {
          en: "What is the smallest unit of matter that retains element properties?",
          hi: "पदार्थ की सबसे छोटी इकाई कौन सी है जो तत्व के गुणों को बनाए रखती है?",
          fr: "Quelle est la plus petite unité de matière qui conserve les propriétés d'un élément ?",
        },
        options: {
          en: ["Molecule", "Atom", "Proton", "Electron"],
          hi: ["अणु", "परमाणु", "प्रोटॉन", "इलेक्ट्रॉन"],
          fr: ["Molécule", "Atome", "Proton", "Électron"],
        },
        correct: 1,
        explanation: {
          en: "An atom is the smallest unit that retains the properties of an element.",
          hi: "परमाणु सबसे छोटी इकाई है जो एक तत्व के गुणों को बनाए रखती है।",
          fr: "Un atome est la plus petite unité qui conserve les propriétés d'un élément.",
        },
        category: "general",
        difficulty: "hard",
      },
    ],
  },

  science: {
    easy: [
      {
        id: 16,
        question: {
          en: "What gas do plants absorb during photosynthesis?",
          hi: "प्रकाश संश्लेषण के दौरान पौधे कौन सी गैस अवशोषित करते हैं?",
          fr: "Quel gaz les plantes absorbent-elles pendant la photosynthèse ?",
        },
        options: {
          en: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Hydrogen"],
          hi: ["ऑक्सीजन", "कार्बन डाइऑक्साइड", "नाइट्रोजन", "हाइड्रोजन"],
          fr: ["Oxygène", "Dioxyde de carbone", "Azote", "Hydrogène"],
        },
        correct: 1,
        explanation: {
          en: "Plants absorb carbon dioxide and convert it to glucose during photosynthesis.",
          hi: "पौधे कार्बन डाइऑक्साइड अवशोषित करते हैं और प्रकाश संश्लेषण के दौरान इसे ग्लूकोज में बदलते हैं।",
          fr: "Les plantes absorbent le dioxyde de carbone et le convertissent en glucose pendant la photosynthèse.",
        },
        category: "science",
        difficulty: "easy",
      },
    ],
    medium: [
      {
        id: 17,
        question: {
          en: "What is the powerhouse of the cell?",
          hi: "कोशिका का पावरहाउस क्या है?",
          fr: "Quelle est la centrale énergétique de la cellule ?",
        },
        options: {
          en: ["Nucleus", "Mitochondria", "Ribosome", "Endoplasmic Reticulum"],
          hi: ["नाभिक", "माइटोकॉन्ड्रिया", "राइबोसोम", "एंडोप्लाज्मिक रेटिकुलम"],
          fr: ["Noyau", "Mitochondrie", "Ribosome", "Réticulum endoplasmique"],
        },
        correct: 1,
        explanation: {
          en: "Mitochondria produce ATP, the cell's main energy currency.",
          hi: "माइटोकॉन्ड्रिया ATP का उत्पादन करते हैं, जो कोशिका की मुख्य ऊर्जा मुद्रा है।",
          fr: "Les mitochondries produisent l'ATP, la principale monnaie énergétique de la cellule.",
        },
        category: "science",
        difficulty: "medium",
      },
    ],
    hard: [
      {
        id: 18,
        question: {
          en: "What is the boundary around a black hole called?",
          hi: "ब्लैक होल के चारों ओर की सीमा को क्या कहते हैं?",
          fr: "Comment appelle-t-on la frontière autour d'un trou noir ?",
        },
        options: {
          en: ["Event Horizon", "Photon Sphere", "Ergosphere", "Singularity"],
          hi: ["घटना क्षितिज", "फोटॉन गोला", "एर्गोस्फीयर", "एकलता"],
          fr: ["Horizon des événements", "Sphère de photons", "Ergosphère", "Singularité"],
        },
        correct: 0,
        explanation: {
          en: "The event horizon is the boundary beyond which nothing can escape a black hole.",
          hi: "घटना क्षितिज वह सीमा है जिसके पार कुछ भी ब्लैक होल से नहीं निकल सकता।",
          fr: "L'horizon des événements est la frontière au-delà de laquelle rien ne peut échapper à un trou noir.",
        },
        category: "science",
        difficulty: "hard",
      },
    ],
  },

  history: {
    easy: [
      {
        id: 19,
        question: {
          en: "Who was the first President of the United States?",
          hi: "संयुक्त राज्य अमेरिका के पहले राष्ट्रपति कौन थे?",
          fr: "Qui était le premier président des États-Unis ?",
        },
        options: {
          en: ["Thomas Jefferson", "George Washington", "John Adams", "Benjamin Franklin"],
          hi: ["थॉमस जेफरसन", "जॉर्ज वाशिंगटन", "जॉन एडम्स", "बेंजामिन फ्रैंकलिन"],
          fr: ["Thomas Jefferson", "George Washington", "John Adams", "Benjamin Franklin"],
        },
        correct: 1,
        explanation: {
          en: "George Washington was the first President, serving from 1789 to 1797.",
          hi: "जॉर्ज वाशिंगटन पहले राष्ट्रपति थे, जिन्होंने 1789 से 1797 तक सेवा की।",
          fr: "George Washington était le premier président, servant de 1789 à 1797.",
        },
        category: "history",
        difficulty: "easy",
      },
    ],
    medium: [
      {
        id: 20,
        question: {
          en: "In which year did the Berlin Wall fall?",
          hi: "बर्लिन की दीवार किस वर्ष गिरी?",
          fr: "En quelle année le mur de Berlin est-il tombé ?",
        },
        options: {
          en: ["1987", "1988", "1989", "1990"],
          hi: ["1987", "1988", "1989", "1990"],
          fr: ["1987", "1988", "1989", "1990"],
        },
        correct: 2,
        explanation: {
          en: "The Berlin Wall fell on November 9, 1989, marking German reunification.",
          hi: "बर्लिन की दीवार 9 नवंबर, 1989 को गिरी, जो जर्मन पुनर्मिलन का प्रतीक थी।",
          fr: "Le mur de Berlin est tombé le 9 novembre 1989, marquant la réunification allemande.",
        },
        category: "history",
        difficulty: "medium",
      },
    ],
    hard: [
      {
        id: 21,
        question: {
          en: "Which empire was ruled by Justinian I?",
          hi: "जस्टिनियन प्रथम द्वारा कौन सा साम्राज्य शासित था?",
          fr: "Quel empire était gouverné par Justinien Ier ?",
        },
        options: {
          en: ["Roman Empire", "Byzantine Empire", "Ottoman Empire", "Holy Roman Empire"],
          hi: ["रोमन साम्राज्य", "बीजान्टिन साम्राज्य", "ओटोमन साम्राज्य", "पवित्र रोमन साम्राज्य"],
          fr: ["Empire romain", "Empire byzantin", "Empire ottoman", "Saint-Empire romain"],
        },
        correct: 1,
        explanation: {
          en: "Justinian I ruled the Byzantine Empire from 527 to 565 CE.",
          hi: "जस्टिनियन प्रथम ने 527 से 565 ईस्वी तक बीजान्टिन साम्राज्य पर शासन किया।",
          fr: "Justinien Ier a gouverné l'Empire byzantin de 527 à 565 après J.-C.",
        },
        category: "history",
        difficulty: "hard",
      },
    ],
  },

  geography: {
    easy: [
      {
        id: 22,
        question: {
          en: "What is the longest river in the world?",
          hi: "दुनिया की सबसे लंबी नदी कौन सी है?",
          fr: "Quel est le plus long fleuve du monde ?",
        },
        options: {
          en: ["Amazon River", "Nile River", "Yangtze River", "Mississippi River"],
          hi: ["अमेज़न नदी", "नील नदी", "यांग्त्ज़े नदी", "मिसिसिपी नदी"],
          fr: ["Fleuve Amazone", "Fleuve Nil", "Fleuve Yangtsé", "Fleuve Mississippi"],
        },
        correct: 1,
        explanation: {
          en: "The Nile River is traditionally considered the longest at 6,650 kilometers.",
          hi: "नील नदी को पारंपरिक रूप से 6,650 किलोमीटर की सबसे लंबी नदी माना जाता है।",
          fr: "Le fleuve Nil est traditionnellement considéré comme le plus long avec 6 650 kilomètres.",
        },
        category: "geography",
        difficulty: "easy",
      },
    ],
    medium: [
      {
        id: 23,
        question: {
          en: "Which country has the most time zones?",
          hi: "किस देश में सबसे अधिक समय क्षेत्र हैं?",
          fr: "Quel pays a le plus de fuseaux horaires ?",
        },
        options: {
          en: ["United States", "Russia", "China", "France"],
          hi: ["संयुक्त राज्य अमेरिका", "रूस", "चीन", "फ्रांस"],
          fr: ["États-Unis", "Russie", "Chine", "France"],
        },
        correct: 3,
        explanation: {
          en: "France has 12 time zones due to its overseas territories.",
          hi: "फ्रांस में अपने समुद्रपारीय क्षेत्रों के कारण 12 समय क्षेत्र हैं।",
          fr: "La France a 12 fuseaux horaires en raison de ses territoires d'outre-mer.",
        },
        category: "geography",
        difficulty: "medium",
      },
    ],
    hard: [
      {
        id: 24,
        question: {
          en: "What is the deepest point on Earth's surface?",
          hi: "पृथ्वी की सतह पर सबसे गहरा बिंदु कौन सा है?",
          fr: "Quel est le point le plus profond à la surface de la Terre ?",
        },
        options: {
          en: ["Puerto Rico Trench", "Java Trench", "Mariana Trench", "Peru-Chile Trench"],
          hi: ["प्यूर्टो रिको ट्रेंच", "जावा ट्रेंच", "मारियाना ट्रेंच", "पेरू-चिली ट्रेंच"],
          fr: ["Fosse de Porto Rico", "Fosse de Java", "Fosse des Mariannes", "Fosse du Pérou-Chili"],
        },
        correct: 2,
        explanation: {
          en: "The Mariana Trench reaches depths of over 11,000 meters.",
          hi: "मारियाना ट्रेंच 11,000 मीटर से अधिक की गहराई तक पहुंचता है।",
          fr: "La fosse des Mariannes atteint des profondeurs de plus de 11 000 mètres.",
        },
        category: "geography",
        difficulty: "hard",
      },
    ],
  },
}

// Utility functions for question management
function getQuestions(category = "all", difficulty = "medium", count = 15) {
  let allQuestions = []

  if (category === "all") {
    // Get questions from all categories
    Object.keys(questionDatabase).forEach((cat) => {
      Object.keys(questionDatabase[cat]).forEach((diff) => {
        allQuestions = allQuestions.concat(questionDatabase[cat][diff])
      })
    })
  } else {
    // Get questions from specific category
    const categoryData = questionDatabase[category]
    if (categoryData) {
      if (categoryData[difficulty]) {
        allQuestions = [...categoryData[difficulty]]
      }

      // If not enough questions in selected difficulty, add from other difficulties
      if (allQuestions.length < count) {
        Object.keys(categoryData).forEach((diff) => {
          if (diff !== difficulty) {
            allQuestions = allQuestions.concat(categoryData[diff])
          }
        })
      }
    }
  }

  // Shuffle and return requested count
  return shuffleArray(allQuestions).slice(0, count)
}

function getLocalizedQuestion(question, language = "en") {
  return {
    id: question.id,
    question: question.question[language] || question.question.en,
    options: question.options[language] || question.options.en,
    correct: question.correct,
    explanation: question.explanation[language] || question.explanation.en,
    image: question.image,
    category: question.category,
    difficulty: question.difficulty,
  }
}

function shuffleArray(array) {
  const shuffled = [...array]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  return shuffled
}

function getQuestionsByCategory(category) {
  return questionDatabase[category] || {}
}

function getQuestionsByDifficulty(difficulty) {
  let questions = []
  Object.keys(questionDatabase).forEach((category) => {
    if (questionDatabase[category][difficulty]) {
      questions = questions.concat(questionDatabase[category][difficulty])
    }
  })
  return questions
}

function searchQuestions(searchTerm, language = "en") {
  const results = []
  Object.keys(questionDatabase).forEach((category) => {
    Object.keys(questionDatabase[category]).forEach((difficulty) => {
      questionDatabase[category][difficulty].forEach((question) => {
        const questionText = question.question[language] || question.question.en
        if (questionText.toLowerCase().includes(searchTerm.toLowerCase())) {
          results.push(question)
        }
      })
    })
  })
  return results
}

// Export for global use
window.questionDatabase = questionDatabase
window.getQuestions = getQuestions
window.getLocalizedQuestion = getLocalizedQuestion
window.shuffleArray = shuffleArray
window.getQuestionsByCategory = getQuestionsByCategory
window.getQuestionsByDifficulty = getQuestionsByDifficulty
window.searchQuestions = searchQuestions
