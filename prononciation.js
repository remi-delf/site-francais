// Rubrique « Prononciation » : un bloc par règle, LE PLUS RÉCENT EN HAUT.
// parcours : "francais" ou "anglais" = la règle n'apparaît que dans ce parcours.
// Même format que phrases.js, avec en plus l'explication « Pourquoi ? ». Audios : audio/<id>-fr.mp3 et audio/<id>-en.mp3
var PRONONCIATION = [
  {
    id: "prononciation-s",
    titreFr: "Pièges de prononciation : le S",
    titreEn: "Pronunciation traps: the S",
    parcours: "francais",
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
      { fr: [0, 0.87, "Elle en veut plus."],
        en: [0, 1.02, "She wants more."] },
      { fr: [1.42, 2.38, "Elle n'en veut plus."],
        en: [1.35, 2.76, "She doesn't want any more."] },
      { fr: [3.17, 4.24, "Je travaille plus."],
        en: [3.31, 4.23, "I work more."] },
      { fr: [4.81, 5.79, "Je ne travaille plus."],
        en: [4.61, 5.78, "I don't work any more."] },
      { fr: [6.67, 7.85, "Tous les jours, je marche."],
        en: [6.6, 7.94, "Every day, I walk."] },
      { fr: [8.63, 9.76, "Je les aime tous."],
        en: [8.45, 9.28, "I love them all."] },
      { fr: [10.53, 11.56, "Tous mes amis sont là."],
        en: [9.84, 11.12, "All my friends are here."] },
      { fr: [12.33, 13.53, "Mes amis sont tous là."],
        en: [11.55, 12.77, "My friends are all here."] },
      { fr: [14.35, 15.34, "J'ai six pommes."],
        en: [13.52, 14.79, "I have six apples."] },
      { fr: [16.13, 16.91, "J'en ai six."],
        en: [15.19, 16.06, "I have six of them."] },
      { fr: [17.63, 18.57, "J'ai six amis."],
        en: [16.65, 17.89, "I have six friends."] },
      { fr: [19.34, 20.36, "J'ai dix livres."],
        en: [18.34, 19.64, "I have ten books."] },
      { fr: [21.1, 21.96, "J'en ai dix."],
        en: [20.01, 20.95, "I have ten of them."] },
      { fr: [22.69, 23.5, "Il est dix heures."],
        en: [21.37, 22.31, "It's ten o'clock."] }
    ]
  }
];
