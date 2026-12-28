// Rubrique « Prononciation » : un bloc par règle, LE PLUS RÉCENT EN HAUT.
// parcours : "francais" ou "anglais" = la règle n'apparaît que dans ce parcours.
// en: "phrase" au lieu de [début, fin, "phrase"] = traduction écrite, sans audio.
// mot: ["mot", 1, 2 ou 3] = mot souligné en couleur (1 = muet, 2 = son entendu, 3 = autre son) ; legende: [["exemple", couleur, "français", "anglais"], ...]
// Même format que phrases.js, avec en plus l'explication « Pourquoi ? ». Audios : audio/<id>-fr.mp3 et audio/<id>-en.mp3
var PRONONCIATION = [
  {
    id: "prononciation-ent",
    titreFr: "Pièges de prononciation : -ent",
    titreEn: "Pronunciation traps: -ent",
    parcours: "francais",
    legende: [["-ent", 1, "muet", "silent"], ["-ent", 2, "on entend \"an\"", "you hear a nasal \"an\" sound"]],
    pourquoi: [
      { fr: "À la fin d'un verbe avec \"ils\" ou \"elles\", \"-ent\" est muet. Dans les autres mots de cette liste, on entend \"an\".",
        en: "At the end of a verb with \"ils\" or \"elles\", \"-ent\" is silent. In the other words in this list, you hear a nasal \"an\" sound." }
    ],
    phrases: [
      { fr: [0, 1.47, "Ils parlent français."], mot: ["parlent", 1],
        en: "They speak French." },
      { fr: [2.19, 3.81, "Je viens souvent."], mot: ["souvent", 2],
        en: "I often come." },
      { fr: [4.62, 5.81, "Elles chantent bien."], mot: ["chantent", 1],
        en: "They sing well." },
      { fr: [6.58, 8.1, "Elle parle lentement."], mot: ["lentement", 2],
        en: "She speaks slowly." },
      { fr: [8.84, 10.38, "Ils mangent ensemble."], mot: ["mangent", 1],
        en: "They eat together." },
      { fr: [11.09, 12.33, "Attends un moment."], mot: ["moment", 2],
        en: "Wait a moment." },
      { fr: [13.1, 14.55, "Les poules couvent."], mot: ["couvent", 1],
        en: "The hens are brooding." },
      { fr: [15.32, 16.88, "Elle visite un couvent."], mot: ["couvent", 2],
        en: "She is visiting a convent." },
      { fr: [17.59, 20.48, "Ils président la réunion."], mot: ["président", 1],
        en: "They chair the meeting." },
      { fr: [21.21, 22.78, "Le président est là."], mot: ["président", 2],
        en: "The president is here." },
      { fr: [23.45, 25.3, "Ils excellent en cuisine."], mot: ["excellent", 1],
        en: "They excel at cooking." },
      { fr: [25.96, 27.13, "C'est excellent."], mot: ["excellent", 2],
        en: "It's excellent." }
    ]
  },
  {
    id: "prononciation-s",
    titreFr: "Pièges de prononciation : le S",
    titreEn: "Pronunciation traps: the S",
    parcours: "francais",
    legende: [["s, x", 1, "muet", "silent"], ["s, x", 2, "son S", "S sound"], ["s, x", 3, "son Z", "Z sound"]],
    pourquoi: [
      { titre: "1. PLUS",
        fr: "\"Plus\" = davantage, en fin de phrase : on entend le S. \"Ne... plus\" = c'est fini : on n'entend pas le S.",
        en: "When \"plus\" means \"more\", at the end of a sentence: you hear the S. \"Ne... plus\" (no longer): the S is silent.",
        exemples: [["J'en veux plus. (S)", "I want more."], ["Je n'en veux plus. (pas de S)", "I don't want any more."]] },
      { titre: "2. TOUS",
        fr: "Devant un nom : on n'entend pas le S. Quand \"tous\" remplace les personnes ou les choses : on entend le S.",
        en: "Before a noun: the S is silent. When \"tous\" means \"all of them\": you hear the S.",
        exemples: [["Tous les jours. (pas de S)", "Every day."], ["Ils sont tous là. (S)", "They are all here."]] },
      { titre: "3. SIX et DIX devant une consonne",
        fr: "On dit \"si\", \"di\".",
        en: "SIX and DIX before a consonant: the last sound is silent.",
        exemples: [["six pommes", "six apples"], ["dix livres", "ten books"]] },
      { titre: "4. SIX et DIX devant une voyelle ou un H muet",
        fr: "On dit \"siz\", \"diz\".",
        en: "Before a vowel or a silent H: it sounds like Z.",
        exemples: [["six amis", "six friends"], ["dix heures", "ten o'clock"]] },
      { titre: "5. SIX et DIX à la fin",
        fr: "On dit \"siss\", \"diss\".",
        en: "At the end: it sounds like S.",
        exemples: [["J'en ai six.", "I have six of them."], ["J'en ai dix.", "I have ten of them."]] }
    ],
    phrases: [
      { fr: [0, 0.87, "Elle en veut plus."], mot: ["plus", 2],
        en: [0, 1.02, "She wants more."] },
      { fr: [1.42, 2.38, "Elle n'en veut plus."], mot: ["plus", 1],
        en: [1.35, 2.76, "She doesn't want any more."] },
      { fr: [3.17, 4.24, "Je travaille plus."], mot: ["plus", 2],
        en: [3.31, 4.23, "I work more."] },
      { fr: [4.81, 5.79, "Je ne travaille plus."], mot: ["plus", 1],
        en: [4.61, 5.78, "I don't work any more."] },
      { fr: [6.67, 7.85, "Tous les jours, je marche."], mot: ["Tous", 1],
        en: [6.6, 7.94, "Every day, I walk."] },
      { fr: [8.63, 9.76, "Je les aime tous."], mot: ["tous", 2],
        en: [8.45, 9.28, "I love them all."] },
      { fr: [10.53, 11.56, "Tous mes amis sont là."], mot: ["Tous", 1],
        en: [9.84, 11.12, "All my friends are here."] },
      { fr: [12.33, 13.53, "Mes amis sont tous là."], mot: ["tous", 2],
        en: [11.55, 12.77, "My friends are all here."] },
      { fr: [14.35, 15.34, "J'ai six pommes."], mot: ["six", 1],
        en: [13.52, 14.79, "I have six apples."] },
      { fr: [16.13, 16.91, "J'en ai six."], mot: ["six", 2],
        en: [15.19, 16.06, "I have six of them."] },
      { fr: [17.63, 18.57, "J'ai six amis."], mot: ["six", 3],
        en: [16.65, 17.89, "I have six friends."] },
      { fr: [19.34, 20.36, "J'ai dix livres."], mot: ["dix", 1],
        en: [18.34, 19.64, "I have ten books."] },
      { fr: [21.1, 21.96, "J'en ai dix."], mot: ["dix", 2],
        en: [20.01, 20.95, "I have ten of them."] },
      { fr: [22.69, 23.5, "Il est dix heures."], mot: ["dix", 3],
        en: [21.37, 22.31, "It's ten o'clock."] }
    ]
  }
];
