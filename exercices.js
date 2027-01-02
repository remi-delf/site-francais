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
      ["She ___ every day.", "works*", "is working", "work"],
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
      ["You can learn ___ practicing every day.", "by*", "for", "of"],
      ["___ taking the bus, he walked.", "Instead of*", "By", "For"],
      ["This knife is for ___ bread.", "cut", "cutting*", "to cut"],
      ["After ___ the film, we went to bed.", "watching*", "watch", "watched"]
    ]
  }
];
// EXERCICES : séries à réponse cachée ou à choix, toutes sur la même page.
//   langue : langue des questions ; questions : [question, réponse en anglais, autre réponse correcte (facultatif)], ou qcm comme dans REGLES
//   serieFr, serieEn : grand titre au-dessus (facultatif, commence un nouveau groupe)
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
  },
  {
    serieFr: "Avec les phrases du site",
    serieEn: "With sentences from the site",
    titreFr: "1. Choisis la bonne réponse",
    titreEn: "Choose the right answer",
    qcm: [
      ["Before leaving her house, she ___ a quick breakfast.", "making", "made*", "has made"],
      ["This year, I ___ planted any courgettes.", "haven't*", "didn't", "am not"],
      ["While we were travelling in Italy, we ___ museums.", "visit", "visited*", "have visited"]
    ]
  },
  {
    titreFr: "2. Complète avec le verbe",
    titreEn: "Complete with the verb",
    langue: "en",
    questions: [
      ["While she was ___, she saw her friend Tom. (walk)", "walking"],
      ["Are you going to ___ with us for lunch tomorrow? (eat)", "eat"],
      ["If you were my neighbour, you ___ some tomatoes. (can have)", "could have"]
    ]
  },
  {
    titreFr: "3. Traduis en anglais",
    titreEn: "Translate into English",
    langue: "fr",
    questions: [
      ["Si tu étais ici, tu pourrais m'aider.", "If you were here, you could help me."],
      ["Je ne l'ai pas encore promené.", "I haven't walked him yet."],
      ["J'ai acheté du pain, mais je ne l'ai pas encore mis dans le sac.", "I have bought some bread, but I haven't put it in the bag yet."]
    ]
  },
  {
    titreFr: "4. Remets les mots dans l'ordre",
    titreEn: "Put the words in the right order",
    langue: "en",
    questions: [
      ["yet / walked / I / him / haven't", "I haven't walked him yet."],
      ["ever / you / seen / a giraffe / have", "Have you ever seen a giraffe?"],
      ["evening / the match / are / this / you / to / going / watch", "Are you going to watch the match this evening?"]
    ]
  },
  {
    titreFr: "5. Trouve l'erreur",
    titreEn: "Find the mistake",
    langue: "en",
    questions: [
      ["My father woke up early but he didn't had breakfast.", "didn't have"],
      ["Have you ever be to China?", "been"],
      ["My house is more big than your apartment.", "bigger"]
    ]
  },
  {
    titreFr: "6. Quel est le temps ?",
    titreEn: "Which tense is it?",
    langue: "en",
    questions: [
      ["At the moment, my sister is baking a cake.", "Present Continuous"],
      ["I have lost my keys.", "Present Perfect Simple"],
      ["My sister was baking a cake when I saw her.", "was baking : Past Continuous ; saw : Past Simple"]
    ]
  },
  {
    serieFr: "Le passé",
    serieEn: "The past",
    titreFr: "1. Choisis la bonne réponse",
    titreEn: "Choose the right answer",
    qcm: [
      ["Yesterday, Sarah ___ a very busy day.", "had*", "has", "is having"],
      ["While they were watching the match, their team ___.", "scored*", "scores", "has scored"]
    ]
  },
  {
    titreFr: "2. Complète la phrase",
    titreEn: "Complete the sentence",
    langue: "en",
    questions: [
      ["My mother ___ when we arrived for lunch. (cook, action en cours)", "was cooking"],
      ["Last year, I ___ lots of tomatoes. (have)", "had"]
    ]
  },
  {
    titreFr: "3. Traduis en anglais",
    titreEn: "Translate into English",
    langue: "fr",
    questions: [
      ["Qu'est-ce que tu as mangé ?", "What did you eat?", "What have you eaten?"],
      ["J'ai vu des écureuils.", "I saw some squirrels.", "I have seen some squirrels."]
    ]
  },
  {
    titreFr: "4. Remets les mots dans l'ordre",
    titreEn: "Put the words in the right order",
    langue: "en",
    questions: [
      ["did / what / see / you / ?", "What did you see?"],
      ["didn't / Rex / I / walk", "I didn't walk Rex."]
    ]
  },
  {
    titreFr: "5. Trouve l'erreur",
    titreEn: "Find the mistake",
    langue: "en",
    questions: [
      ["I didn't walked him.", "didn't walk"],
      ["She drunk some orange juice yesterday.", "drank"]
    ]
  },
  {
    titreFr: "6. Quel est le temps ?",
    titreEn: "Which tense is it?",
    langue: "en",
    questions: [
      ["My father woke up early.", "Past Simple"],
      ["We were dancing when he arrived.", "were dancing : Past Continuous ; arrived : Past Simple"]
    ]
  },
  {
    serieFr: "Le Present Perfect",
    serieEn: "The Present Perfect",
    titreFr: "1. Choisis la bonne réponse",
    titreEn: "Choose the right answer",
    qcm: [
      ["Have you ever ___ rosé?", "had*", "have", "having"],
      ["I have ___ finished my homework.", "already*", "yet", "ever"]
    ]
  },
  {
    titreFr: "2. Complète la phrase",
    titreEn: "Complete the sentence",
    langue: "en",
    questions: [
      ["Have you ever ___ a giraffe? (see)", "seen"],
      ["I have ___ some bread. (buy)", "bought"]
    ]
  },
  {
    titreFr: "3. Traduis en anglais",
    titreEn: "Translate into English",
    langue: "fr",
    questions: [
      ["Non, je n'en ai jamais bu.", "No, I've never had any.", "No, I've never drunk any."],
      ["Tu es déjà allé en Chine ?", "Have you ever been to China?"]
    ]
  },
  {
    titreFr: "4. Remets les mots dans l'ordre",
    titreEn: "Put the words in the right order",
    langue: "en",
    questions: [
      ["lost / I / keys / my / have", "I have lost my keys."],
      ["you / Rex / have / walked / yet / ?", "Have you walked Rex yet?"]
    ]
  },
  {
    titreFr: "5. Trouve l'erreur",
    titreEn: "Find the mistake",
    langue: "en",
    questions: [
      ["I have saw him.", "have seen", "I saw him."],
      ["Have you ever ate French cheese?", "eaten"]
    ]
  },
  {
    titreFr: "6. Quel est le temps ?",
    titreEn: "Which tense is it?",
    langue: "en",
    questions: [
      ["I have moved to an older apartment.", "Present Perfect Simple"],
      ["We have been practising for an hour.", "Present Perfect Continuous"]
    ]
  },
  {
    serieFr: "Le futur et les projets",
    serieEn: "The future and plans",
    titreFr: "1. Choisis la bonne réponse",
    titreEn: "Choose the right answer",
    qcm: [
      ["I'm going to ___ French.", "study*", "studying", "studied"],
      ["My friends ___ there.", "will be*", "will being", "will to be"]
    ]
  },
  {
    titreFr: "2. Complète la phrase",
    titreEn: "Complete the sentence",
    langue: "en",
    questions: [
      ["We are going to ___ museums. (visit)", "visit"],
      ["My mother will ___ a nice meal. (cook)", "cook"]
    ]
  },
  {
    titreFr: "3. Traduis en anglais",
    titreEn: "Translate into English",
    langue: "fr",
    questions: [
      ["Je vais promener Rex.", "I'm going to walk Rex.", "I will walk Rex."],
      ["Pendant les vacances, nous allons voyager en Italie.", "During the holidays, we are going to travel to Italy."]
    ]
  },
  {
    titreFr: "4. Remets les mots dans l'ordre",
    titreEn: "Put the words in the right order",
    langue: "en",
    questions: [
      ["going / I / hide / am / to", "I am going to hide."],
      ["you / are / to / going / eat / us / with / ?", "Are you going to eat with us?"]
    ]
  },
  {
    titreFr: "5. Trouve l'erreur",
    titreEn: "Find the mistake",
    langue: "en",
    questions: [
      ["I will to work tomorrow.", "will work"],
      ["We are going to visiting museums.", "visit"]
    ]
  },
  {
    titreFr: "6. Quel est le temps ?",
    titreEn: "Which tense is it?",
    langue: "en",
    questions: [
      ["By Friday, they will have finished.", "Future Perfect"],
      ["We will be working tomorrow.", "Future Continuous"]
    ]
  },
  {
    serieFr: "Les petits mots",
    serieEn: "Little words",
    titreFr: "1. Choisis la bonne réponse",
    titreEn: "Choose the right answer",
    qcm: [
      ["There are ___ customers.", "a lot of*", "much", "a lot"],
      ["He saw five of ___.", "them*", "they", "their"]
    ]
  },
  {
    titreFr: "2. Complète la phrase",
    titreEn: "Complete the sentence",
    langue: "en",
    questions: [
      ["Instead of ___ TV, he read a book. (watch)", "watching"],
      ["My new car is ___ than my old one. (fast)", "faster"],
      ["My house is ___ than your apartment. (big)", "bigger"]
    ]
  },
  {
    titreFr: "3. Traduis en anglais",
    titreEn: "Translate into English",
    langue: "fr",
    questions: [
      ["Il y en a vingt.", "There are twenty of them."],
      ["Quelqu'un m'a donné des courgettes.", "Someone gave me some courgettes."]
    ]
  },
  {
    titreFr: "4. Remets les mots dans l'ordre",
    titreEn: "Put the words in the right order",
    langue: "en",
    questions: [
      ["know / I / why / don't", "I don't know why."],
      ["many / there / customers / aren't", "There aren't many customers."]
    ]
  },
  {
    titreFr: "5. Trouve l'erreur",
    titreEn: "Find the mistake",
    langue: "en",
    questions: [
      ["There is fifty people.", "There are"],
      ["I don't want working.", "want to work"],
      ["There aren't some clouds.", "any"]
    ]
  },
  {
    serieFr: "La journée de Sarah",
    serieEn: "Sarah's day",
    titreFr: "1. Choisis la bonne réponse",
    titreEn: "Choose the right answer",
    qcm: [
      ["She woke up early ___ she wanted to buy a present.", "because*", "so", "but"],
      ["Tom was in a hurry, ___ they only talked for five minutes.", "so*", "because", "or"]
    ]
  },
  {
    titreFr: "2. Complète la phrase",
    titreEn: "Complete the sentence",
    langue: "en",
    questions: [
      ["Instead of ___ her car, she walked. (take)", "taking"],
      ["She found the book by ___ an assistant. (ask)", "asking"]
    ]
  },
  {
    titreFr: "3. Traduis en anglais",
    titreEn: "Translate into English",
    langue: "fr",
    questions: [
      ["Elle a aussi acheté du joli papier cadeau.", "She also bought some nice wrapping paper."],
      ["Elle adore cuisiner pour sa famille.", "She loves cooking for her family."]
    ]
  },
  {
    titreFr: "4. Remets les mots dans l'ordre",
    titreEn: "Put the words in the right order",
    langue: "en",
    questions: [
      ["friend / she / her / saw / Tom", "She saw her friend Tom."],
      ["a / made / she / cake / chocolate", "She made a chocolate cake."]
    ]
  },
  {
    titreFr: "5. Trouve l'erreur",
    titreEn: "Find the mistake",
    langue: "en",
    questions: [
      ["He work as a chef.", "works", "worked"],
      ["She was tired but happily.", "happy"]
    ]
  },
  {
    titreFr: "6. Quel est le temps ?",
    titreEn: "Which tense is it?",
    langue: "en",
    questions: [
      ["While she was walking, she saw her friend.", "was walking : Past Continuous ; saw : Past Simple"],
      ["He works as a chef.", "Present Simple"]
    ]
  },
  {
    serieFr: "Courses et cuisine",
    serieEn: "Shopping and cooking",
    titreFr: "1. Choisis la bonne réponse",
    titreEn: "Choose the right answer",
    qcm: [
      ["I bought ___ potatoes.", "some*", "a", "much"],
      ["I rarely ___ icing sugar at home.", "use*", "using", "uses"]
    ]
  },
  {
    titreFr: "2. Complète la phrase",
    titreEn: "Complete the sentence",
    langue: "en",
    questions: [
      ["I'm going ___. (shop)", "shopping", "to shop"],
      ["I'm ___ for it to cool down. (wait)", "waiting"]
    ]
  },
  {
    titreFr: "3. Traduis en anglais",
    titreEn: "Translate into English",
    langue: "fr",
    questions: [
      ["Je vais le mettre au frigo.", "I'm going to put it in the fridge.", "I will put it in the fridge."],
      ["Ce n'est pas cher.", "It's not expensive.", "It's cheap."]
    ]
  },
  {
    titreFr: "4. Remets les mots dans l'ordre",
    titreEn: "Put the words in the right order",
    langue: "en",
    questions: [
      ["eggs / I / the / crack / a / into / bowl", "I crack the eggs into a bowl."],
      ["do / want / what / you / to / drink / ?", "What do you want to drink?"]
    ]
  },
  {
    titreFr: "5. Trouve l'erreur",
    titreEn: "Find the mistake",
    langue: "en",
    questions: [
      ["There are an Aldi near my house.", "There is"],
      ["I don't drink many tea.", "much", "any"]
    ]
  },
  {
    titreFr: "6. Quel est le temps ?",
    titreEn: "Which tense is it?",
    langue: "en",
    questions: [
      ["She beats the eggs with a fork.", "Present Simple"],
      ["I haven't finished cooking yet.", "Present Perfect Simple"]
    ]
  },
  {
    serieFr: "Météo et sorties",
    serieEn: "Weather and going out",
    titreFr: "1. Choisis la bonne réponse",
    titreEn: "Choose the right answer",
    qcm: [
      ["It ___ cold and damp this morning.", "was*", "were", "are"],
      ["We went ___ a walk in the park.", "for*", "to", "at"]
    ]
  },
  {
    titreFr: "2. Complète la phrase",
    titreEn: "Complete the sentence",
    langue: "en",
    questions: [
      ["In winter, the days ___ short. (be)", "are"],
      ["The journey often ___ a whole day. (take)", "takes", "took"]
    ]
  },
  {
    titreFr: "3. Traduis en anglais",
    titreEn: "Translate into English",
    langue: "fr",
    questions: [
      ["Il pleut beaucoup.", "It rains a lot.", "It's raining a lot."],
      ["Tu as déjà allumé le chauffage ?", "Have you turned the heating on yet?", "Have you turned on the heating yet?"]
    ]
  },
  {
    titreFr: "4. Remets les mots dans l'ordre",
    titreEn: "Put the words in the right order",
    langue: "en",
    questions: [
      ["you / what / did / today / do / ?", "What did you do today?"],
      ["walk / does / this / me / good", "This walk does me good."]
    ]
  },
  {
    titreFr: "5. Trouve l'erreur",
    titreEn: "Find the mistake",
    langue: "en",
    questions: [
      ["The nights is long.", "are", "The night is long."],
      ["They wants to go on holiday.", "want", "wanted"]
    ]
  },
  {
    titreFr: "6. Quel est le temps ?",
    titreEn: "Which tense is it?",
    langue: "en",
    questions: [
      ["We went for a walk around the city.", "Past Simple"],
      ["I was meeting a friend.", "Past Continuous"]
    ]
  },
  {
    serieFr: "Maison et jardin",
    serieEn: "House and garden",
    titreFr: "1. Choisis la bonne réponse",
    titreEn: "Choose the right answer",
    qcm: [
      ["I need ___ blanket.", "a*", "some", "any"],
      ["The tomatoes ___ on the ground.", "fell*", "falled", "fallen"]
    ]
  },
  {
    titreFr: "2. Complète la phrase",
    titreEn: "Complete the sentence",
    langue: "en",
    questions: [
      ["After ___ my homework, I'm going to do the washing-up. (send)", "sending", "having sent"],
      ["I don't want ___ the heating on. (turn)", "to turn"]
    ]
  },
  {
    titreFr: "3. Traduis en anglais",
    titreEn: "Translate into English",
    langue: "fr",
    questions: [
      ["Nous avons donné à manger aux écureuils.", "We fed the squirrels.", "We have fed the squirrels."],
      ["Je dois enlever les mauvaises herbes.", "I need to pull out the weeds.", "I have to pull out the weeds."]
    ]
  },
  {
    titreFr: "4. Remets les mots dans l'ordre",
    titreEn: "Put the words in the right order",
    langue: "en",
    questions: [
      ["paper / in / of / I / half / a / fold / sheet", "I fold a sheet of paper in half."],
      ["to / the / I / shower / clean / want", "I want to clean the shower."]
    ]
  },
  {
    titreFr: "5. Trouve l'erreur",
    titreEn: "Find the mistake",
    langue: "en",
    questions: [
      ["We saw much squirrels.", "many", "a lot of"],
      ["Some squirrels is red.", "are", "were"]
    ]
  },
  {
    titreFr: "6. Quel est le temps ?",
    titreEn: "Which tense is it?",
    langue: "en",
    questions: [
      ["I cleaned up my vegetable garden.", "Past Simple"],
      ["I am folding the blanket.", "Present Continuous"]
    ]
  },
  {
    serieFr: "Travail et séries",
    serieEn: "Work and series",
    titreFr: "1. Choisis la bonne réponse",
    titreEn: "Choose the right answer",
    qcm: [
      ["I haven't finished ___ this episode yet.", "watching*", "watch", "watched"],
      ["This series ___ six episodes.", "has*", "have", "having"]
    ]
  },
  {
    titreFr: "2. Complète la phrase",
    titreEn: "Complete the sentence",
    langue: "en",
    questions: [
      ["He needs money to help ___ family. (il)", "his"],
      ["Yesterday, I ___ to work. (go)", "went"]
    ]
  },
  {
    titreFr: "3. Traduis en anglais",
    titreEn: "Translate into English",
    langue: "fr",
    questions: [
      ["J'utilise ChatGPT pour mon travail.", "I use ChatGPT for my work.", "I use ChatGPT for work."],
      ["Nous allons faire une liste.", "We're going to make a list.", "We will make a list."]
    ]
  },
  {
    titreFr: "4. Remets les mots dans l'ordre",
    titreEn: "Put the words in the right order",
    langue: "en",
    questions: [
      ["got / watch / episode / I've / to / one / left", "I've got one episode left to watch."],
      ["time / TV / don't / I / to / watch / have", "I don't have time to watch TV."]
    ]
  },
  {
    titreFr: "5. Trouve l'erreur",
    titreEn: "Find the mistake",
    langue: "en",
    questions: [
      ["There is lots of mistakes.", "There are", "There were"],
      ["He have to stay alive.", "has", "had"]
    ]
  },
  {
    titreFr: "6. Quel est le temps ?",
    titreEn: "Which tense is it?",
    langue: "en",
    questions: [
      ["The computer helped us check the stock.", "Past Simple"],
      ["Have you finished the series?", "Present Perfect Simple"]
    ]
  },
  {
    serieFr: "Apprendre les langues",
    serieEn: "Learning languages",
    titreFr: "1. Choisis la bonne réponse",
    titreEn: "Choose the right answer",
    qcm: [
      ["I need some time ___ the old sentences.", "to practise*", "practise", "practising"],
      ["We can practise together ___ Sunday.", "on*", "in", "at"]
    ]
  },
  {
    titreFr: "2. Complète la phrase",
    titreEn: "Complete the sentence",
    langue: "en",
    questions: [
      ["Tomorrow, I'm going ___ some active recall. (do)", "to do"],
      ["I can't say them ___ yet. (fluent)", "fluently"]
    ]
  },
  {
    titreFr: "3. Traduis en anglais",
    titreEn: "Translate into English",
    langue: "fr",
    questions: [
      ["Je ne me souviens pas.", "I don't remember.", "I can't remember."],
      ["Nous pratiquons le chinois ensemble tous les jours.", "We practise Chinese together every day.", "practice, en anglais américain"]
    ]
  },
  {
    titreFr: "4. Remets les mots dans l'ordre",
    titreEn: "Put the words in the right order",
    langue: "en",
    questions: [
      ["lots / are / new / of / there / sentences", "There are lots of new sentences."],
      ["yesterday / the / I / conversation / reviewed", "I reviewed the conversation yesterday.", "Yesterday I reviewed the conversation."]
    ]
  },
  {
    titreFr: "5. Trouve l'erreur",
    titreEn: "Find the mistake",
    langue: "en",
    questions: [
      ["I haven't review the sentences.", "reviewed", "I didn't review the sentences."],
      ["She practise Chinese with me every day.", "practises", "practised"]
    ]
  },
  {
    titreFr: "6. Quel est le temps ?",
    titreEn: "Which tense is it?",
    langue: "en",
    questions: [
      ["We won't study together tomorrow.", "Future Simple"],
      ["We're not practising tomorrow.", "Present Continuous"]
    ]
  },
  {
    serieFr: "La vie quotidienne",
    serieEn: "Daily life",
    titreFr: "1. Choisis la bonne réponse",
    titreEn: "Choose the right answer",
    qcm: [
      ["He is eighty-eight years ___.", "old*", "age", "olds"],
      ["I get up ___ half past five.", "at*", "on", "in"]
    ]
  },
  {
    titreFr: "2. Complète la phrase",
    titreEn: "Complete the sentence",
    langue: "en",
    questions: [
      ["I stay in bed ___ thirty minutes. (pendant)", "for"],
      ["My neighbour wants ___ on holiday. (go)", "to go"]
    ]
  },
  {
    titreFr: "3. Traduis en anglais",
    titreEn: "Translate into English",
    langue: "fr",
    questions: [
      ["Je me réveille à cinq heures.", "I wake up at five.", "I wake up at five o'clock."],
      ["Elle est très timide.", "She is very shy."]
    ]
  },
  {
    titreFr: "4. Remets les mots dans l'ordre",
    titreEn: "Put the words in the right order",
    langue: "en",
    questions: [
      ["very / she / run / must / fast", "She must run very fast."],
      ["has / she / here / before / been", "She has been here before."]
    ]
  },
  {
    titreFr: "5. Trouve l'erreur",
    titreEn: "Find the mistake",
    langue: "en",
    questions: [
      ["He are retired.", "is", "was"],
      ["She is going back to home.", "going back home"]
    ]
  },
  {
    titreFr: "6. Quel est le temps ?",
    titreEn: "Which tense is it?",
    langue: "en",
    questions: [
      ["She is staying for just one night.", "Present Continuous"],
      ["My neighbour is retired.", "Present Simple"]
    ]
  },
  {
    serieFr: "Au restaurant",
    serieEn: "At the restaurant",
    titreFr: "1. Choisis la bonne réponse",
    titreEn: "Choose the right answer",
    qcm: [
      ["___ I have a glass of water, please?", "Could*", "Am", "Does"],
      ["There isn't ___ salt in the soup.", "much*", "many", "a"],
      ["We look forward to ___ you again.", "seeing*", "see", "saw"]
    ]
  },
  {
    titreFr: "2. Complète la phrase",
    titreEn: "Complete the sentence",
    qcm: [
      ["We ___ a table for two.", "would like*", "would likes", "are like"],
      ["I have never ___ this dessert.", "eaten*", "ate", "eating"]
    ]
  },
  {
    titreFr: "3. Traduis en anglais",
    titreEn: "Translate into English",
    langue: "fr",
    questions: [
      ["L'addition, s'il vous plaît.", "The bill, please.", "The check, please."],
      ["Je voudrais réserver une table.", "I would like to book a table.", "I'd like to reserve a table."]
    ]
  },
  {
    titreFr: "4. Remets les mots dans l'ordre",
    titreEn: "Put the words in the right order",
    langue: "en",
    questions: [
      ["like / would / what / you / to drink / ?", "What would you like to drink?"],
      ["meal / was / the / delicious / .", "The meal was delicious."]
    ]
  },
  {
    titreFr: "5. Trouve l'erreur",
    titreEn: "Find the mistake",
    langue: "en",
    questions: [
      ["I drink my coffee without to add sugar.", "I drink my coffee without adding sugar."],
      ["She don't like fish.", "She doesn't like fish."]
    ]
  },
  {
    titreFr: "6. Quel est le temps ?",
    titreEn: "Which tense is it?",
    qcm: [
      ["The waiter is bringing our dishes.", "Present Continuous*", "Present Simple", "Past Simple"]
    ]
  },
  {
    serieFr: "La santé",
    serieEn: "Health",
    titreFr: "1. Choisis la bonne réponse",
    titreEn: "Choose the right answer",
    qcm: [
      ["You look tired. You ___ rest.", "should*", "should to", "ought"],
      ["How ___ water do you drink a day?", "much*", "many", "long"],
      ["Don't forget ___ your medicine.", "to take*", "taking", "take"]
    ]
  },
  {
    titreFr: "2. Complète la phrase",
    titreEn: "Complete the sentence",
    qcm: [
      ["I have ___ a headache since this morning.", "had*", "have", "having"],
      ["If I ___ sick tomorrow, I will stay at home.", "am*", "will be", "would be"]
    ]
  },
  {
    titreFr: "3. Traduis en anglais",
    titreEn: "Translate into English",
    langue: "fr",
    questions: [
      ["J'ai mal à la gorge.", "I have a sore throat.", "My throat hurts."],
      ["Je dois prendre rendez-vous chez le médecin.", "I have to make an appointment with the doctor.", "I must make a doctor's appointment."]
    ]
  },
  {
    titreFr: "4. Remets les mots dans l'ordre",
    titreEn: "Put the words in the right order",
    langue: "en",
    questions: [
      ["how / you / feel / do / today / ?", "How do you feel today?"],
      ["sleep / should / more / you / .", "You should sleep more."]
    ]
  },
  {
    titreFr: "5. Trouve l'erreur",
    titreEn: "Find the mistake",
    langue: "en",
    questions: [
      ["You can stay healthy by to walk every day.", "You can stay healthy by walking every day."],
      ["I feel more better today.", "I feel better today.", "I feel much better today."]
    ]
  },
  {
    titreFr: "6. Quel est le temps ?",
    titreEn: "Which tense is it?",
    qcm: [
      ["She went to the doctor yesterday.", "Past Simple*", "Present Perfect", "Past Continuous"]
    ]
  },
  {
    serieFr: "Expressions courantes",
    serieEn: "Common expressions",
    titreFr: "1. Choisis la bonne réponse",
    titreEn: "Choose the right answer",
    qcm: [
      ["It's not ___ it.", "worth*", "value", "cost"],
      ["Sorry, it slipped my ___.", "mind*", "spirit", "idea"],
      ["I wouldn't mind ___ for a few minutes.", "waiting*", "to wait", "wait"]
    ]
  },
  {
    titreFr: "2. Complète la phrase",
    titreEn: "Complete the sentence",
    qcm: [
      ["I'm running ___ of time.", "out*", "off", "away"],
      ["It's easier said than ___.", "done*", "do", "doing"]
    ]
  },
  {
    titreFr: "3. Traduis en anglais",
    titreEn: "Translate into English",
    langue: "fr",
    questions: [
      ["J'en ai marre.", "I'm fed up.", "I've had enough."],
      ["Ne t'en fais pas.", "Don't worry.", "Don't worry about it."]
    ]
  },
  {
    titreFr: "4. Remets les mots dans l'ordre",
    titreEn: "Put the words in the right order",
    langue: "en",
    questions: [
      ["a / rings / that / bell / .", "That rings a bell."],
      ["call / day / let's / it / a / .", "Let's call it a day."]
    ]
  },
  {
    titreFr: "5. Trouve l'erreur",
    titreEn: "Find the mistake",
    langue: "en",
    questions: [
      ["I'm fed off.", "I'm fed up."],
      ["I didn't saw that coming.", "I didn't see that coming."]
    ]
  },
  {
    titreFr: "6. Choisis le sens",
    titreEn: "Choose the right meaning",
    qcm: [
      ["I couldn't care less.", "Je m'en moque complètement.*", "Je fais très attention.", "Je suis très inquiet."]
    ]
  },
  {
    serieFr: "La journée de Jacques",
    serieEn: "Jacques's day",
    titreFr: "1. Choisis la bonne réponse",
    titreEn: "Choose the right answer",
    qcm: [
      ["When his alarm clock ___, he didn't hear it.", "rang*", "ring", "has rung"],
      ["It takes him ten minutes ___ to the station.", "to walk*", "walk", "for walk"],
      ["He waited ___ his wife for two hours.", "for*", "to", "at"]
    ]
  },
  {
    titreFr: "2. Complète la phrase",
    titreEn: "Complete the sentence",
    qcm: [
      ["He didn't hear it because he ___ deeply.", "was sleeping*", "is sleeping", "has slept"],
      ["He phoned his office ___ the situation.", "to explain*", "for explain", "for to explain"]
    ]
  },
  {
    titreFr: "3. Traduis en anglais",
    titreEn: "Translate into English",
    langue: "fr",
    questions: [
      ["Il était très en retard.", "He was very late."],
      ["Il y avait une grève des transports.", "There was a transport strike.", "There was a transportation strike."]
    ]
  },
  {
    titreFr: "4. Remets les mots dans l'ordre",
    titreEn: "Put the words in the right order",
    langue: "en",
    questions: [
      ["a / took / he / shower / .", "He took a shower."],
      ["was / boss / his / furious / .", "His boss was furious."]
    ]
  },
  {
    titreFr: "5. Trouve l'erreur",
    titreEn: "Find the mistake",
    langue: "en",
    questions: [
      ["He didn't had time to have breakfast.", "He didn't have time to have breakfast.", "He had no time to have breakfast."],
      ["He realised that he has forgotten his keys.", "He realised that he had forgotten his keys.", "He realises that he has forgotten his keys."]
    ]
  },
  {
    titreFr: "6. Quel est le temps ?",
    titreEn: "Which tense is it?",
    qcm: [
      ["He was sleeping deeply.", "Past Continuous*", "Past Simple", "Past Perfect"]
    ]
  }
];
