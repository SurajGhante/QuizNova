// Question database with multilingual support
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
          en: "Paris is the capital and largest city of France.",
          hi: "पेरिस फ्रांस की राजधानी और सबसे बड़ा शहर है।",
          fr: "Paris est la capitale et la plus grande ville de France.",
        },
        image: "/placeholder.svg?height=200&width=300&text=Eiffel+Tower",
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
      },
      {
        id: 3,
        question: {
          en: "What is the largest planet in our solar system?",
          hi: "हमारे सौर मंडल का सबसे बड़ा ग्रह कौन सा है?",
          fr: "Quelle est la plus grande planète de notre système solaire ?",
        },
        options: {
          en: ["Earth", "Mars", "Jupiter", "Saturn"],
          hi: ["पृथ्वी", "मंगल", "बृहस्पति", "शनि"],
          fr: ["Terre", "Mars", "Jupiter", "Saturne"],
        },
        correct: 2,
        explanation: {
          en: "Jupiter is the largest planet in our solar system, with a mass greater than all other planets combined.",
          hi: "बृहस्पति हमारे सौर मंडल का सबसे बड़ा ग्रह है, जिसका द्रव्यमान अन्य सभी ग्रहों के संयुक्त द्रव्यमान से अधिक है।",
          fr: "Jupiter est la plus grande planète de notre système solaire, avec une masse supérieure à toutes les autres planètes combinées.",
        },
        image: "/placeholder.svg?height=200&width=300&text=Jupiter",
      },
      {
        id: 4,
        question: {
          en: "Which ocean is the largest?",
          hi: "कौन सा महासागर सबसे बड़ा है?",
          fr: "Quel océan est le plus grand ?",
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
      },
      {
        id: 5,
        question: {
          en: "What is the chemical symbol for gold?",
          hi: "सोने का रासायनिक प्रतीक क्या है?",
          fr: "Quel est le symbole chimique de l'or ?",
        },
        options: {
          en: ["Go", "Gd", "Au", "Ag"],
          hi: ["Go", "Gd", "Au", "Ag"],
          fr: ["Go", "Gd", "Au", "Ag"],
        },
        correct: 2,
        explanation: {
          en: "Au is the chemical symbol for gold, derived from the Latin word 'aurum'.",
          hi: "Au सोने का रासायनिक प्रतीक है, जो लैटिन शब्द 'aurum' से लिया गया है।",
          fr: "Au est le symbole chimique de l'or, dérivé du mot latin 'aurum'.",
        },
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
      },
      {
        id: 7,
        question: {
          en: "What is the speed of light in vacuum?",
          hi: "निर्वात में प्रकाश की गति क्या है?",
          fr: "Quelle est la vitesse de la lumière dans le vide ?",
        },
        options: {
          en: ["299,792,458 m/s", "300,000,000 m/s", "299,000,000 m/s", "301,000,000 m/s"],
          hi: ["299,792,458 मी/से", "300,000,000 मी/से", "299,000,000 मी/से", "301,000,000 मी/से"],
          fr: ["299 792 458 m/s", "300 000 000 m/s", "299 000 000 m/s", "301 000 000 m/s"],
        },
        correct: 0,
        explanation: {
          en: "The speed of light in vacuum is exactly 299,792,458 meters per second.",
          hi: "निर्वात में प्रकाश की गति वास्तव में 299,792,458 मीटर प्रति सेकंड है।",
          fr: "La vitesse de la lumière dans le vide est exactement de 299 792 458 mètres par seconde.",
        },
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
          en: "Hydrogen has atomic number 1, making it the lightest and most abundant element in the universe.",
          hi: "हाइड्रोजन का परमाणु क्रमांक 1 है, जो इसे ब्रह्मांड में सबसे हल्का और सबसे प्रचुर तत्व बनाता है।",
          fr: "L'hydrogène a le numéro atomique 1, ce qui en fait l'élément le plus léger et le plus abondant de l'univers.",
        },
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
          en: "World War II ended in 1945 with the surrender of Japan in September.",
          hi: "द्वितीय विश्व युद्ध 1945 में सितंबर में जापान के आत्मसमर्पण के साथ समाप्त हुआ।",
          fr: "La Seconde Guerre mondiale s'est terminée en 1945 avec la reddition du Japon en septembre.",
        },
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
          en: "The blue whale is the largest mammal and the largest animal ever known to have lived on Earth.",
          hi: "नीली व्हेल सबसे बड़ा स्तनधारी और पृथ्वी पर रहने वाला सबसे बड़ा जानवर है।",
          fr: "La baleine bleue est le plus grand mammifère et le plus grand animal jamais connu pour avoir vécu sur Terre.",
        },
        image: "/placeholder.svg?height=200&width=300&text=Blue+Whale",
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
          en: "The Planck constant is approximately 6.626 × 10⁻³⁴ joule-seconds, a fundamental constant in quantum mechanics.",
          hi: "प्लांक स्थिरांक लगभग 6.626 × 10⁻³⁴ जूल-सेकंड है, जो क्वांटम यांत्रिकी में एक मौलिक स्थिरांक है।",
          fr: "La constante de Planck est approximativement 6,626 × 10⁻³⁴ joule-secondes, une constante fondamentale en mécanique quantique.",
        },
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
          en: "Albert Einstein developed the theory of general relativity, published in 1915.",
          hi: "अल्बर्ट आइंस्टाइन ने सामान्य सापेक्षता का सिद्धांत विकसित किया, जो 1915 में प्रकाशित हुआ।",
          fr: "Albert Einstein a développé la théorie de la relativité générale, publiée en 1915.",
        },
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
          en: "Nitrogen makes up about 78% of Earth's atmosphere, making it the most abundant gas.",
          hi: "नाइट्रोजन पृथ्वी के वायुमंडल का लगभग 78% हिस्सा बनाती है, जो इसे सबसे प्रचुर गैस बनाती है।",
          fr: "L'azote constitue environ 78% de l'atmosphère terrestre, ce qui en fait le gaz le plus abondant.",
        },
      },
      {
        id: 14,
        question: {
          en: "Which ancient wonder of the world was located in Alexandria?",
          hi: "दुनिया का कौन सा प्राचीन आश्चर्य अलेक्जेंड्रिया में स्थित था?",
          fr: "Quelle merveille antique du monde était située à Alexandrie ?",
        },
        options: {
          en: ["Hanging Gardens", "Lighthouse of Alexandria", "Colossus of Rhodes", "Temple of Artemis"],
          hi: ["लटकते बगीचे", "अलेक्जेंड्रिया का प्रकाशस्तंभ", "रोड्स का कोलोसस", "आर्टेमिस का मंदिर"],
          fr: ["Jardins suspendus", "Phare d'Alexandrie", "Colosse de Rhodes", "Temple d'Artémis"],
        },
        correct: 1,
        explanation: {
          en: "The Lighthouse of Alexandria, also known as the Pharos of Alexandria, was one of the Seven Wonders of the Ancient World.",
          hi: "अलेक्जेंड्रिया का प्रकाशस्तंभ, जिसे अलेक्जेंड्रिया का फारोस भी कहा जाता है, प्राचीन दुनिया के सात आश्चर्यों में से एक था।",
          fr: "Le Phare d'Alexandrie, également connu sous le nom de Pharos d'Alexandrie, était l'une des Sept Merveilles du monde antique.",
        },
        image: "/placeholder.svg?height=200&width=300&text=Lighthouse+of+Alexandria",
      },
      {
        id: 15,
        question: {
          en: "What is the smallest unit of matter that retains the properties of an element?",
          hi: "पदार्थ की सबसे छोटी इकाई कौन सी है जो एक तत्व के गुणों को बनाए रखती है?",
          fr: "Quelle est la plus petite unité de matière qui conserve les propriétés d'un élément ?",
        },
        options: {
          en: ["Molecule", "Atom", "Proton", "Electron"],
          hi: ["अणु", "परमाणु", "प्रोटॉन", "इलेक्ट्रॉन"],
          fr: ["Molécule", "Atome", "Proton", "Électron"],
        },
        correct: 1,
        explanation: {
          en: "An atom is the smallest unit of matter that retains the properties of an element.",
          hi: "परमाणु पदार्थ की सबसे छोटी इकाई है जो एक तत्व के गुणों को बनाए रखती है।",
          fr: "Un atome est la plus petite unité de matière qui conserve les propriétés d'un élément.",
        },
      },
    ],
  },
  science: {
    easy: [
      {
        id: 16,
        question: {
          en: "What gas do plants absorb from the atmosphere during photosynthesis?",
          hi: "प्रकाश संश्लेषण के दौरान पौधे वायुमंडल से कौन सी गैस अवशोषित करते हैं?",
          fr: "Quel gaz les plantes absorbent-elles de l'atmosphère pendant la photosynthèse ?",
        },
        options: {
          en: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Hydrogen"],
          hi: ["ऑक्सीजन", "कार्बन डाइऑक्साइड", "नाइट्रोजन", "हाइड्रोजन"],
          fr: ["Oxygène", "Dioxyde de carbone", "Azote", "Hydrogène"],
        },
        correct: 1,
        explanation: {
          en: "Plants absorb carbon dioxide from the atmosphere and convert it into glucose during photosynthesis.",
          hi: "पौधे वायुमंडल से कार्बन डाइऑक्साइड अवशोषित करते हैं और प्रकाश संश्लेषण के दौरान इसे ग्लूकोज में परिवर्तित करते हैं।",
          fr: "Les plantes absorbent le dioxyde de carbone de l'atmosphère et le convertissent en glucose pendant la photosynthèse.",
        },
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
          en: "Mitochondria are called the powerhouse of the cell because they produce ATP, the cell's main energy currency.",
          hi: "माइटोकॉन्ड्रिया को कोशिका का पावरहाउस कहा जाता है क्योंकि वे ATP का उत्पादन करते हैं, जो कोशिका की मुख्य ऊर्जा मुद्रा है।",
          fr: "Les mitochondries sont appelées la centrale énergétique de la cellule car elles produisent l'ATP, la principale monnaie énergétique de la cellule.",
        },
      },
    ],
    hard: [
      {
        id: 18,
        question: {
          en: "What is the name of the theoretical boundary around a black hole beyond which nothing can escape?",
          hi: "ब्लैक होल के चारों ओर उस सैद्धांतिक सीमा का नाम क्या है जिसके पार कुछ भी नहीं निकल सकता?",
          fr: "Quel est le nom de la frontière théorique autour d'un trou noir au-delà de laquelle rien ne peut s'échapper ?",
        },
        options: {
          en: ["Event Horizon", "Photon Sphere", "Ergosphere", "Singularity"],
          hi: ["घटना क्षितिज", "फोटॉन गोला", "एर्गोस्फीयर", "एकलता"],
          fr: ["Horizon des événements", "Sphère de photons", "Ergosphère", "Singularité"],
        },
        correct: 0,
        explanation: {
          en: "The event horizon is the boundary around a black hole beyond which nothing, not even light, can escape.",
          hi: "घटना क्षितिज ब्लैक होल के चारों ओर की वह सीमा है जिसके पार कुछ भी, यहां तक कि प्रकाश भी नहीं निकल सकता।",
          fr: "L'horizon des événements est la frontière autour d'un trou noir au-delà de laquelle rien, pas même la lumière, ne peut s'échapper.",
        },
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
          en: "George Washington was the first President of the United States, serving from 1789 to 1797.",
          hi: "जॉर्ज वाशिंगटन संयुक्त राज्य अमेरिका के पहले राष्ट्रपति थे, जिन्होंने 1789 से 1797 तक सेवा की।",
          fr: "George Washington était le premier président des États-Unis, servant de 1789 à 1797.",
        },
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
          en: "The Berlin Wall fell on November 9, 1989, marking the beginning of German reunification.",
          hi: "बर्लिन की दीवार 9 नवंबर, 1989 को गिरी, जो जर्मन पुनर्मिलन की शुरुआत का प्रतीक थी।",
          fr: "Le mur de Berlin est tombé le 9 novembre 1989, marquant le début de la réunification allemande.",
        },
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
          en: "Justinian I ruled the Byzantine Empire from 527 to 565 CE and is known for his legal reforms and military conquests.",
          hi: "जस्टिनियन प्रथम ने 527 से 565 ईस्वी तक बीजान्टिन साम्राज्य पर शासन किया और अपने कानूनी सुधारों और सैन्य विजयों के लिए जाना जाता है।",
          fr: "Justinien Ier a gouverné l'Empire byzantin de 527 à 565 après J.-C. et est connu pour ses réformes juridiques et ses conquêtes militaires.",
        },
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
          en: "The Nile River is traditionally considered the longest river in the world at approximately 6,650 kilometers.",
          hi: "नील नदी को पारंपरिक रूप से दुनिया की सबसे लंबी नदी माना जाता है, जो लगभग 6,650 किलोमीटर लंबी है।",
          fr: "Le fleuve Nil est traditionnellement considéré comme le plus long fleuve du monde avec environ 6 650 kilomètres.",
        },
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
          en: "France has the most time zones with 12, due to its overseas territories and departments.",
          hi: "फ्रांस में अपने समुद्रपारीय क्षेत्रों और विभागों के कारण 12 समय क्षेत्र हैं, जो सबसे अधिक है।",
          fr: "La France a le plus de fuseaux horaires avec 12, en raison de ses territoires et départements d'outre-mer.",
        },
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
          en: "The Mariana Trench in the Pacific Ocean is the deepest point on Earth, reaching depths of over 11,000 meters.",
          hi: "प्रशांत महासागर में मारियाना ट्रेंच पृथ्वी पर सबसे गहरा बिंदु है, जो 11,000 मीटर से अधिक की गहराई तक पहुंचता है।",
          fr: "La fosse des Mariannes dans l'océan Pacifique est le point le plus profond de la Terre, atteignant des profondeurs de plus de 11 000 mètres.",
        },
      },
    ],
  },
}

// Function to get questions based on category and difficulty
function getQuestions(category, difficulty, count = 15) {
  const categoryQuestions = questionDatabase[category]
  if (!categoryQuestions) return []

  const difficultyQuestions = categoryQuestions[difficulty]
  if (!difficultyQuestions) return []

  // If we have enough questions in the selected difficulty, use them
  if (difficultyQuestions.length >= count) {
    return shuffleArray([...difficultyQuestions]).slice(0, count)
  }

  // Otherwise, mix questions from different difficulties
  const allQuestions = [
    ...(categoryQuestions.easy || []),
    ...(categoryQuestions.medium || []),
    ...(categoryQuestions.hard || []),
  ]

  return shuffleArray(allQuestions).slice(0, count)
}

// Function to shuffle array
function shuffleArray(array) {
  const shuffled = [...array]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  return shuffled
}

// Function to get a localized question
function getLocalizedQuestion(question, language) {
  return {
    id: question.id,
    question: question.question[language] || question.question.en,
    options: question.options[language] || question.options.en,
    correct: question.correct,
    explanation: question.explanation[language] || question.explanation.en,
    image: question.image,
  }
}

// Export for use in other modules
if (typeof module !== "undefined" && module.exports) {
  module.exports = { questionDatabase, getQuestions, getLocalizedQuestion, shuffleArray }
}
