// Tous les textes du site, LE PLUS RÉCENT EN HAUT.
// Audios : audio/<id>-fr.mp3 et audio/<id>-en.mp3
// Chaque phrase : [début en secondes, fin en secondes, "texte"]
var TEXTES = [
  {
    id: "achat-en-ligne",
    titreFr: "Qu'as-tu acheté en ligne récemment ?",
    titreEn: "What have you bought online recently?",
    phrases: [
      { fr: [0, 3.5, "La semaine dernière, j'ai acheté des chaussures de course en ligne."],
        en: [0, 2.5, "Last week, I bought running shoes online."] },
      { fr: [3.6, 6.3, "J'ai comparé les prix sur plusieurs sites."],
        en: [2.65, 4.85, "I compared prices on several sites."] },
      { fr: [6.63, 9.05, "J'ai choisi une paire bleue, en promotion."],
        en: [5.1, 7.05, "I chose a blue pair, on sale."] },
      { fr: [9.58, 11.65, "Le colis est arrivé deux jours après."],
        en: [7.92, 9.75, "The parcel arrived two days later."] },
      { fr: [12.6, 15.45, "Malheureusement, les chaussures étaient trop petites."],
        en: [10.45, 12.4, "Unfortunately, the shoes were too small."] },
      { fr: [15.93, 20.12, "Alors, je les ai renvoyées et j'ai commandé une autre pointure."],
        en: [12.43, 15.2, "So I sent them back and ordered another size."] },
      { fr: [20.87, 23.88, "La prochaine fois, je vais les essayer en magasin !"],
        en: [15.9, 18.24, "Next time, I'll try them on in the shop!"] }
    ]
  },
  {
    id: "jardin",
    titreFr: "Le jardin sur le balcon",
    titreEn: "The Balcony Garden",
    phrases: [
      { fr: [0, 3.95, "Depuis quelques semaines, Thomas cultive des légumes sur le balcon de son appartement."],
        en: [0, 4.95, "For the past few weeks, Thomas has been growing vegetables on the small balcony of his apartment."] },
      { fr: [4.6, 9.75, "Il a commencé cette activité parce qu'il aime manger des produits frais et souhaite faire quelque chose dehors."],
        en: [5.4, 10.2, "He started this activity because he likes eating fresh food and wants to do something outside."] },
      { fr: [10.35, 14.25, "Chaque dimanche matin, il s'occupe de ses plantes avant de préparer le déjeuner."],
        en: [11.2, 14.85, "Every Sunday morning, he looks after his plants before making lunch."] },
      { fr: [14.9, 16.9, "Il utilise des pots près de la fenêtre."],
        en: [15.15, 17.35, "He uses large pots near the window."] },
      { fr: [17.4, 21.5, "Il plante des tomates, des carottes et quelques herbes."],
        en: [17.75, 20.85, "He plants tomatoes, carrots and some herbs."] },
      { fr: [22.05, 25.05, "Sa sœur vient parfois l'aider et apporte des graines."],
        en: [21.5, 25.05, "His sister sometimes comes to help him and brings small seeds."] },
      { fr: [26, 28.9, "La semaine dernière, ils ont récolté leurs premières tomates."],
        en: [25.5, 28.2, "Last week, they picked their first tomatoes."] },
      { fr: [29.3, 32.25, "Thomas les a utilisées pour préparer une salade."],
        en: [28.5, 30.2, "Thomas used them to make a salad."] },
      { fr: [32.6, 34.7, "Elle était simple mais très bonne."],
        en: [30.55, 32.4, "It was simple but very good."] },
      { fr: [35.2, 37.15, "Il est content de voir ses plantes grandir."],
        en: [32.6, 35.25, "He is happy to see his plants growing."] },
      { fr: [37.85, 39.91, "Maintenant, il veut aussi planter des fraises."],
        en: [35.5, 37.81, "Now, he also wants to plant strawberries."] }
    ]
  }
];
