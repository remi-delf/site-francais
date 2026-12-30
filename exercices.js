// Rubrique « Exercices / Exercises », seulement côté anglais. Pas d'audio. Explications en français.
// REGLES : une page par thème, dans l'ordre. Règles d'abord, exercices en dessous.
//   regles : [nom, emploi, structure, exemple, traduction]   ("" si vide)
//   qcm : [phrase avec ___, choix, choix, choix]   (* = bonne réponse)
var REGLES = [
  {
    id: "temps",
    titreFr: "Les temps",
    titreEn: "Tenses",
    parties: [
      { titreFr: "Présent", titreEn: "Present", regles: [
        ["Present Simple", "(faits, habitudes, actions nettes)", "Sujet + verbe (-s)", "He works every day.", "Il travaille tous les jours."],
        ["Present Continuous", "(actions en cours de déroulement)", "Sujet + am/is/are + V-ing", "I am working right now.", "Je suis en train de travailler."],
        ["Present Perfect Simple", "(actions avec un bilan/impact)", "Sujet + have/has + participe passé", "I have worked here for years.", "Je travaille ici depuis des années."],
        ["Present Perfect Continuous", "(durée d'une action mesurée)", "Sujet + have/has + been + V-ing", "They have been working for 2h.", "Cela fait 2h qu'ils travaillent."]
      ] },
      { titreFr: "Passé", titreEn: "Past", regles: [
        ["Past Simple", "(prétérit)", "Sujet + verbe-ed (ou irrégulier)", "She worked yesterday.", "Elle a travaillé hier."],
        ["Past Continuous", "", "Sujet + was/were + V-ing", "I was working when you called.", "J'étais en train de travailler quand tu as appelé."],
        ["Past Perfect Simple", "", "Sujet + had + participe passé", "The train had left when I arrived.", "Le train était parti quand je suis arrivé."],
        ["Past Perfect Continuous", "", "Sujet + had + been + V-ing", "I had been working for hours before the bug.", "Je travaillais depuis des heures avant le bug."]
      ] },
      { titreFr: "Futur", titreEn: "Future", regles: [
        ["Future Simple", "", "Sujet + will + base verbale", "I will work tomorrow.", "Je travaillerai demain."],
        ["Future Continuous", "", "Sujet + will + be + V-ing", "We will be working tomorrow.", "Nous serons en train de travailler demain."],
        ["Future Perfect", "", "Sujet + will + have + participe passé", "By Friday, they will have finished.", "D'ici vendredi, ils auront fini."],
        ["Future Perfect Continuous", "", "Sujet + will + have + been + V-ing", "Next month, I will have been working here for 5 years.", "Le mois prochain, ça fera 5 ans que je travaille ici."]
      ] }
    ],
    qcm: [
      ["She ___ every day.", "works*", "is working", "has worked"],
      ["Look! It ___.", "rains", "is raining*", "rained"],
      ["I ___ here since 2020.", "work", "am working", "have worked*"],
      ["We ___ him yesterday.", "see", "have seen", "saw*"],
      ["When you called, I ___.", "work", "was working*", "have worked"],
      ["By Friday, they ___.", "finish", "will have finished*", "have finished"]
    ]
  },
  {
    id: "prepositions",
    titreFr: "Les prépositions + verbe en -ING",
    titreEn: "Prepositions + verb in -ING",
    parties: [
      { regles: [
        ["Before", "(Avant de)", "Before + verbe en -ING", "Wash your hands before eating.", "Lave-toi les mains avant de manger."],
        ["After", "(Après), le contraire de before", "", "After eating, I washed the dishes.", "Après avoir mangé, j'ai lavé la vaisselle."],
        ["By", "(En / Par le fait de), le moyen ou la manière", "", "You can improve your English by practicing every day.", "Tu peux améliorer ton anglais en t'entraînant chaque jour."],
        ["Instead of", "(Au lieu de), une alternative", "", "Instead of watching TV, he read a book.", "Au lieu de regarder la télé, il a lu un livre."],
        ["Without", "(Sans), l'absence d'une action", "", "She left without saying goodbye.", "Elle est partie sans dire au revoir."],
        ["For", "(Pour / Dans le but de), la fonction d'un objet ou la raison", "", "This tool is for opening bottles.", "Cet outil sert à ouvrir des bouteilles."]
      ] },
      { titreFr: "Autres exemples", titreEn: "More examples", regles: [
        ["", "", "", "Remember to lock the door before leaving.", "Pense à fermer la porte avant de partir."],
        ["", "", "", "You should wash your hands before cooking.", "Tu devrais te laver les mains avant de cuisiner."],
        ["", "", "", "After finishing his homework, he went outside to play.", "Après avoir fini ses devoirs, il est allé jouer dehors."],
        ["", "", "", "We had a coffee after visiting the museum.", "Nous avons pris un café après avoir visité le musée."],
        ["", "", "", "She saved money by cooking at home.", "Elle a économisé de l'argent en cuisinant à la maison."],
        ["", "", "", "You can unlock the phone by swiping up.", "Tu peux déverrouiller le téléphone en glissant ton doigt vers le haut."],
        ["", "", "", "Let's take the stairs instead of taking the elevator.", "Prenons les escaliers au lieu de prendre l'ascenseur."],
        ["", "", "", "Instead of complaining, you should try to find a solution.", "Au lieu de te plaindre, tu devrais essayer de trouver une solution."],
        ["", "", "", "He solved the problem without asking for help.", "Il a résolu le problème sans demander d'aide."],
        ["", "", "", "Don't leave without saying goodbye to me.", "Ne pars pas sans me dire au revoir."]
      ] }
    ],
    qcm: [
      ["Wash your hands before ___.", "eat", "eating*", "to eat"],
      ["She left without ___ goodbye.", "say", "saying*", "said"],
      ["You can learn ___ practicing every day.", "by*", "for", "without"],
      ["___ taking the bus, he walked.", "Instead of*", "By", "For"],
      ["This knife is for ___ bread.", "cut", "cutting*", "to cut"],
      ["After ___ the film, we went to bed.", "watching*", "watch", "watched"]
    ]
  }
];
// EXERCICES : séries à réponse cachée, toutes sur la même page.
//   langue : langue des questions ; questions : [question, réponse en anglais]
var EXERCICES = [
  {
    titreFr: "1. Quel est le temps ?",
    titreEn: "Which tense is it?",
    langue: "en",
    questions: [
      ["They have been working for two hours.", "Present Perfect Continuous"],
      ["She had eaten before the film.", "Past Perfect Simple"],
      ["We will be travelling tomorrow.", "Future Continuous"],
      ["I had been waiting for an hour when he arrived.", "Past Perfect Continuous"]
    ]
  },
  {
    titreFr: "2. Traduis en anglais",
    titreEn: "Translate into English",
    langue: "fr",
    questions: [
      ["Je travaille depuis ce matin.", "I have been working since this morning."],
      ["Elle lisait quand je suis arrivé.", "She was reading when I arrived."],
      ["Nous aurons fini avant midi.", "We will have finished before noon."],
      ["Il est parti sans payer.", "He left without paying."],
      ["Au lieu d'attendre, appelle-le.", "Instead of waiting, call him."],
      ["J'ai appris en écoutant.", "I learned by listening."]
    ]
  }
];
