// Rubrique « Phrases utiles » : un bloc par thème, LE PLUS RÉCENT EN HAUT.
// Même format que textes.js. Audios : audio/<id>-fr.mp3 et audio/<id>-en.mp3
var THEMES = [
  {
    id: "nature",
    titreFr: "Jardin, nature et animaux",
    titreEn: "Garden, nature and animals",
    phrases: [
      { fr: [0, 1.99, "Nous avons vu beaucoup d'écureuils."],
        en: [0, 1.6, "We saw lots of squirrels."] },
      { fr: [2.37, 4.43, "Nous avons donné à manger aux écureuils."],
        en: [2.14, 3.66, "We fed the squirrels."] },
      { fr: [5.11, 7.78, "Cet après-midi, je suis allée dans mon potager."],
        en: [4.4, 6.42, "I went to my vegetable garden this afternoon."] },
      { fr: [8.19, 9.7, "J'ai nettoyé mon potager."],
        en: [7.09, 8.8, "I cleaned up my vegetable garden."] },
      { fr: [10.18, 12, "Les tomates sont tombées par terre."],
        en: [9.24, 11.04, "The tomatoes fell on the ground."] },
      { fr: [12.39, 13.26, "Elles sont pourries."],
        en: [11.59, 12.58, "They're rotten."] },
      { fr: [13.96, 15.76, "Je dois enlever les mauvaises herbes."],
        en: [13.16, 14.56, "I need to pull out the weeds."] },
      { fr: [16.2, 18.23, "On a vu beaucoup d'écureuils dans les bois."],
        en: [15.24, 17.17, "We saw lots of squirrels in the woods."] },
      { fr: [18.61, 20.44, "Il y a beaucoup de noix dans les bois."],
        en: [17.61, 19.58, "There are lots of nuts in the woods."] },
      { fr: [21, 22.52, "Les écureuils peuvent être gris."],
        en: [20.05, 21.41, "Squirrels can be grey."] },
      { fr: [22.94, 24.45, "Certains écureuils sont roux."],
        en: [21.9, 23.05, "Some squirrels are red."] }
    ]
  },
  {
    id: "maison",
    titreFr: "Maison et ménage",
    titreEn: "Home and chores",
    phrases: [
      { fr: [0, 3.16, "Après avoir envoyé mes devoirs, je vais faire la vaisselle."],
        en: [0, 2.87, "After sending my homework, I'm going to do the washing-up."] },
      { fr: [4.69, 6.42, "Je plie une feuille de papier en deux."],
        en: [4.42, 6.06, "I fold a sheet of paper in half."] },
      { fr: [7.36, 9.32, "Je plie une serviette de table en deux."],
        en: [7.69, 9.09, "I fold a napkin in half."] },
      { fr: [10.68, 12.23, "J'ai plié la couverture en deux."],
        en: [10.44, 11.95, "I folded the blanket in half."] },
      { fr: [13.31, 14.94, "Je ne veux pas allumer le chauffage."],
        en: [13.48, 15.07, "I don't want to turn the heating on."] },
      { fr: [15.79, 17.26, "J'ai besoin d'une couverture."],
        en: [15.61, 16.52, "I need a blanket."] },
      { fr: [18.2, 19.64, "Je veux nettoyer les toilettes."],
        en: [17.84, 19, "I want to clean the toilet."] },
      { fr: [20.53, 22.03, "Je veux nettoyer la salle de bains."],
        en: [20.12, 21.44, "I want to clean the bathroom."] },
      { fr: [23, 24.27, "Je veux nettoyer la douche."],
        en: [22.6, 23.7, "I want to clean the shower."] }
    ]
  },
  {
    id: "restaurant",
    titreFr: "Au restaurant",
    titreEn: "At the restaurant",
    phrases: [
      { fr: [0, 1.43, "Nous sommes allés au restaurant."],
        en: [0, 1.16, "We went to a restaurant."] },
      { fr: [1.79, 3.46, "C'était un restaurant marocain."],
        en: [1.5, 2.99, "It was a Moroccan restaurant."] },
      { fr: [4.09, 5.4, "Nous avons mangé dehors."],
        en: [3.47, 4.56, "We ate outside."] },
      { fr: [5.96, 7, "Il faisait très beau."],
        en: [5.26, 6.55, "The weather was lovely."] },
      { fr: [8.23, 11.11, "Au restaurant, le serveur m'a donné de l'eau très froide."],
        en: [7.22, 10.36, "At the restaurant, the waiter gave me very cold water."] },
      { fr: [11.9, 13.52, "Après, j'ai demandé de l'eau chaude."],
        en: [10.98, 12.57, "Then I asked for hot water."] },
      { fr: [14.08, 15.54, "Mais l'eau était trop chaude."],
        en: [12.99, 14.59, "But the water was too hot."] },
      { fr: [16.01, 17.07, "Je voulais de l'eau tiède."],
        en: [15.19, 16.78, "I wanted warm water."] },
      { fr: [18.02, 19.73, "Je voudrais de l'eau tiède, s'il vous plaît."],
        en: [17.54, 19.26, "I'd like some warm water, please."] },
      { fr: [20.46, 21.6, "C'est mieux pour l'estomac."],
        en: [19.35, 20.75, "It's better for your stomach."] },
      { fr: [23.03, 25.56, "Après le dîner, nous sommes allés nous promener dans la ville."],
        en: [21.66, 24.15, "After dinner, we went for a walk around the city."] }
    ]
  }
];
