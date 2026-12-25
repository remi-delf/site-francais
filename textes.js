// Tous les textes du site, LE PLUS RÉCENT EN HAUT.
// Audios : audio/<id>-fr.mp3 et audio/<id>-en.mp3
// Chaque phrase : [début en secondes, fin en secondes, "texte"]
var TEXTES = [
  {
    id: "jour-de-conge",
    titreFr: "Que fais-tu un jour de congé ?",
    titreEn: "What do you do on a day off?",
    phrases: [
      { fr: [2.39, 6.93, "Quand j'ai un jour de congé, j'en profite pour me reposer et ne rien planifier."],
        en: [0, 3.48, "When I have a day off, I take the chance to rest and plan nothing."] },
      { fr: [7.56, 11.84, "D'habitude, je me lève tard et je prends un long petit-déjeuner."],
        en: [4.06, 6.73, "Usually, I get up late and have a long breakfast."] },
      { fr: [12.53, 15.97, "Ensuite, je fais une promenade dans le parc si le temps le permet."],
        en: [7.07, 9.43, "Then, I take a walk in the park if the weather allows."] },
      { fr: [16.99, 21.07, "L'après-midi, j'aime bricoler à la maison ou regarder un bon film."],
        en: [10.1, 14.24, "In the afternoon, I like doing DIY at home or watching a good film."] },
      { fr: [21.7, 25.53, "Ce que j'apprécie le plus, c'est de ne pas avoir à regarder l'heure."],
        en: [14.66, 17.86, "What I appreciate most is not having to watch the clock."] },
      { fr: [26.55, 28.42, "Parfois, j'invite des amis à dîner le soir."],
        en: [18.8, 21.47, "Sometimes, I invite friends over for dinner in the evening."] },
      { fr: [29.02, 30.72, "Ces journées me font vraiment du bien."],
        en: [21.71, 23.43, "These days really do me good."] }
    ]
  },
  {
    id: "teletravail",
    titreFr: "Comment se passe une journée en télétravail ?",
    titreEn: "What is a day of working from home like?",
    phrases: [
      { fr: [2.7, 5.74, "Depuis quelques mois, je travaille de chez moi trois jours par semaine."],
        en: [0, 2.86, "For a few months now, I've been working from home three days a week."] },
      { fr: [6.27, 9.67, "Le matin, je commence vers huit heures, après avoir bu un café."],
        en: [3.18, 6.88, "In the morning, I start around eight, after having a coffee."] },
      { fr: [10.04, 12.47, "L'avantage, c'est que je ne perds plus de temps dans les transports."],
        en: [7.05, 10.21, "The advantage is that I no longer waste time commuting."] },
      { fr: [13.07, 15.96, "En revanche, il faut être vraiment discipliné pour rester concentré."],
        en: [10.65, 14.34, "On the other hand, you have to be really disciplined to stay focused."] },
      { fr: [16.72, 18.71, "De temps en temps, je fais une pause pour marcher un peu."],
        en: [14.77, 17.7, "From time to time, I take a break to walk a little."] },
      { fr: [19.38, 23.33, "À mon avis, le télétravail offre plus de liberté mais demande de l'organisation."],
        en: [18.27, 23.02, "In my opinion, working from home offers more freedom but requires organisation."] },
      { fr: [23.95, 25.38, "Dans l'ensemble, je m'y sens plutôt bien."],
        en: [23.52, 25.72, "On the whole, I feel quite good about it."] }
    ]
  },
  {
    id: "sport",
    titreFr: "Pourquoi faire du sport ?",
    titreEn: "Why exercise?",
    phrases: [
      { fr: [2.16, 5.53, "Selon moi, faire du sport régulièrement est indispensable."],
        en: [0, 3.22, "In my view, regular exercise is essential."] },
      { fr: [5.81, 9.75, "D'abord, l'activité physique protège la santé et réduit le stress."],
        en: [3.5, 7.3, "First, physical activity protects your health and reduces stress."] },
      { fr: [10.02, 13.1, "Ensuite, c'est un excellent moyen de rencontrer des gens."],
        en: [7.69, 10.2, "Next, it's an excellent way to meet people."] },
      { fr: [13.61, 17.93, "Certes, il n'est pas toujours facile de trouver le temps après une longue journée de travail."],
        en: [10.69, 14.56, "Admittedly, it isn't always easy to find the time after a long day at work."] },
      { fr: [18.62, 21.02, "Pourtant, trente minutes de marche suffisent déjà."],
        en: [15, 17.64, "Yet thirty minutes of walking is already enough."] },
      { fr: [21.36, 24.61, "Il ne s'agit pas de devenir champion, mais de bouger davantage."],
        en: [18.08, 21.49, "It isn't about becoming a champion, but about moving more."] },
      { fr: [25.18, 28.26, "En somme, le sport est un investissement pour l'avenir."],
        en: [21.95, 24.67, "All in all, sport is an investment in the future."] }
    ]
  },
  {
    id: "refuser-invitation",
    titreFr: "Comment refuser une invitation ?",
    titreEn: "How do you turn down an invitation?",
    phrases: [
      { fr: [2.13, 6.14, "Merci beaucoup pour ton invitation, c'est vraiment gentil de penser à moi."],
        en: [0, 4.08, "Thank you so much for your invitation, it's really kind of you to think of me."] },
      { fr: [6.44, 9.85, "Malheureusement, je ne pourrai pas venir samedi, car je dois aider mes parents à déménager."],
        en: [4.72, 9.61, "Unfortunately I won't be able to come on Saturday, because I have to help my parents move house."] },
      { fr: [9.95, 13.72, "Je suis sincèrement désolée, j'aurais adoré fêter ton anniversaire avec vous."],
        en: [10.16, 13.96, "I'm truly sorry, I would have loved to celebrate your birthday with you all."] },
      { fr: [13.98, 16.25, "Et si on se voyait la semaine prochaine ?"],
        en: [14.65, 16.16, "How about we meet next week?"] },
      { fr: [16.58, 18.41, "Je t'invite à boire un café pour me faire pardonner."],
        en: [16.35, 17.91, "I'll buy you a coffee to make it up to you."] },
      { fr: [18.58, 21.14, "Passe une excellente soirée, et profite bien de ta fête !"],
        en: [18.51, 21.2, "Have a wonderful evening, and enjoy your party!"] }
    ]
  },
  {
    id: "demain",
    titreFr: "Que feras-tu demain ?",
    titreEn: "What will you do tomorrow?",
    phrases: [
      { fr: [1.83, 4.69, "Demain, je partirai en week-end à la montagne avec mes amis."],
        en: [0.05, 3.29, "Tomorrow, I'll go away for the weekend in the mountains with my friends."] },
      { fr: [4.95, 8.67, "D'abord, je prendrai le premier train et j'arriverai vers midi."],
        en: [3.7, 7.16, "First, I'll take the first train and arrive around noon."] },
      { fr: [9.25, 13.22, "Nous poserons nos affaires à l'hôtel, puis nous déjeunerons dans un chalet."],
        en: [7.54, 10.75, "We'll drop our things at the hotel, then have lunch in a chalet."] },
      { fr: [13.87, 17.31, "L'après-midi, nous ferons une longue randonnée jusqu'au sommet."],
        en: [11.13, 14.17, "In the afternoon, we'll go on a long hike to the summit."] },
      { fr: [17.77, 21.7, "Le soir, nous dînerons au restaurant et nous parlerons pendant des heures."],
        en: [14.58, 18.47, "In the evening, we'll have dinner at a restaurant and talk for hours."] },
      { fr: [22.23, 24.78, "Le lendemain, nous nous reposerons avant de rentrer."],
        en: [18.89, 21.11, "The next day, we'll rest before heading home."] },
      { fr: [25.19, 27.11, "Ce sera un week-end inoubliable."],
        en: [21.33, 23.16, "It'll be an unforgettable weekend."] }
    ]
  },
  {
    id: "hier",
    titreFr: "Qu'as-tu fait hier ?",
    titreEn: "What did you do yesterday?",
    phrases: [
      { fr: [1.89, 4.81, "Hier, je me suis levé tôt et j'ai pris mon petit-déjeuner sur la terrasse."],
        en: [0, 3.4, "Yesterday, I got up early and had breakfast on the terrace."] },
      { fr: [5.24, 9.11, "Ensuite, je suis allé au bureau à vélo, où j'ai eu une longue réunion avec mon équipe."],
        en: [3.44, 6.72, "Then I cycled to the office, where I had a long meeting with my team."] },
      { fr: [9.99, 13.03, "À midi, j'ai déjeuné avec des collègues dans un petit restaurant italien."],
        en: [7.37, 10.67, "At noon, I had lunch with colleagues at a little Italian restaurant."] },
      { fr: [14.04, 17.6, "L'après-midi, j'ai répondu à beaucoup d'e-mails et j'ai terminé un projet important."],
        en: [11.09, 15.09, "In the afternoon, I answered a lot of emails and finished an important project."] },
      { fr: [18.43, 21.13, "En rentrant, je me suis arrêté au marché pour acheter des légumes."],
        en: [15.78, 18.49, "On the way home, I stopped at the market to buy vegetables."] },
      { fr: [21.54, 25.09, "Le soir, j'ai cuisiné un bon dîner et j'ai regardé un film avant de me coucher."],
        en: [18.96, 22.82, "In the evening, I cooked a nice dinner and watched a film before going to bed."] }
    ]
  },
  {
    id: "plat",
    titreFr: "Quel plat de ton pays recommandes-tu ?",
    titreEn: "What dish from your country do you recommend?",
    phrases: [
      { fr: [2.88, 6.26, "Le plat que je préfère, c'est la poutine, une spécialité du Québec."],
        en: [0, 3.28, "My favourite dish is poutine, a speciality from Quebec."] },
      { fr: [6.26, 10.25, "C'est un plat simple : des frites, du fromage en grains et une sauce brune."],
        en: [3.78, 7.55, "It's a simple dish: fries, cheese curds and a brown gravy."] },
      { fr: [10.6, 12.8, "On le mange surtout en hiver, car il est très nourrissant."],
        en: [8.14, 11.12, "People eat it mostly in winter, because it's very filling."] },
      { fr: [13.22, 16.15, "Le secret, c'est le fromage frais qui couine sous la dent."],
        en: [11.41, 15.41, "The secret is the fresh cheese that squeaks when you bite it."] },
      { fr: [16.67, 18.89, "On en trouve partout, même dans les grands restaurants."],
        en: [15.76, 18.34, "You can find it everywhere, even in big restaurants."] },
      { fr: [19.4, 22.05, "Si tu viens au Québec, tu dois absolument y goûter !"],
        en: [18.7, 21.45, "If you come to Quebec, you absolutely have to try it!"] }
    ]
  },
  {
    id: "activite",
    titreFr: "Une nouvelle activité",
    titreEn: "A New Activity",
    phrases: [
      { fr: [0.35, 4.68, "Depuis quelques semaines, Marie participe à un club de jardinage dans son quartier."],
        en: [0, 4.52, "For the past few weeks, Marie has been taking part in a gardening club in her neighbourhood."] },
      { fr: [5.28, 10.04, "Elle a choisi cette activité parce qu'elle aime les plantes et souhaite apprendre à s'occuper des fleurs."],
        en: [4.55, 9.46, "She chose this activity because she likes plants and wants to learn how to look after flowers."] },
      { fr: [10.55, 16.05, "Le club se réunit tous les samedis matin, de neuf heures à onze heures, dans un grand jardin près de chez elle."],
        en: [10.2, 16.05, "The club meets every Saturday morning, from nine o'clock to eleven o'clock, in a large garden near her home."] },
      { fr: [16.5, 18.33, "Marie y va avec son voisin Paul."],
        en: [16.13, 18.12, "Marie goes there with her neighbour Paul."] },
      { fr: [18.85, 21.8, "Ensemble, ils plantent des fleurs et arrosent les légumes."],
        en: [18.34, 21.19, "Together, they plant flowers and water the vegetables."] },
      { fr: [22.42, 25.76, "La semaine dernière, ils ont planté des tomates et des salades."],
        en: [21.77, 24.52, "Last week, they planted tomatoes and lettuce."] },
      { fr: [26.26, 30.07, "Le responsable leur a expliqué comment préparer la terre et utiliser les outils."],
        en: [24.95, 28.5, "The organiser explained how to prepare the soil and use the tools."] },
      { fr: [30.73, 32.6, "Marie est très contente de cette activité."],
        en: [28.92, 31.22, "Marie is very happy with this activity."] },
      { fr: [33.05, 35.24, "Elle souhaite maintenant avoir un petit jardin chez elle."],
        en: [31.47, 33.55, "She now wants to have a small garden at home."] }
    ]
  },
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
