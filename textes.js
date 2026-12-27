// Tous les textes du site, LE PLUS RÉCENT EN HAUT.
// Audios : audio/<id>-fr.mp3 et audio/<id>-en.mp3
// Chaque phrase : [début en secondes, fin en secondes, "texte"]
var TEXTES = [
  {
    id: "livre",
    titreFr: "Quel livre t'a marqué ?",
    titreEn: "Which book left a mark on you?",
    phrases: [
      { fr: [0, 2.61, "Un livre qui m'a marqué, c'est Le Petit Prince."],
        en: [0, 3.05, "A book that left a mark on me is The Little Prince."] },
      { fr: [3.11, 6.74, "Je l'ai lu pour la première fois à dix ans, puis je l'ai relu adulte."],
        en: [3.54, 7.84, "I read it for the first time at ten, then I read it again as an adult."] },
      { fr: [7.19, 9.74, "Enfant, j'y voyais seulement un joli conte."],
        en: [8.41, 11.12, "As a child, I only saw a pretty tale in it."] },
      { fr: [10.23, 14.29, "Adulte, j'ai compris qu'il parlait d'amitié et de ce qui compte vraiment."],
        en: [11.73, 16.39, "As an adult, I understood it was about friendship and what really matters."] },
      { fr: [14.92, 18.69, "La phrase qui me touche le plus, c'est : « On ne voit bien qu'avec le cœur. »"],
        en: [16.95, 21.32, "The line that moves me most is: \"One sees clearly only with the heart.\""] },
      { fr: [19.19, 20.7, "Depuis, je l'offre à tous mes amis."],
        en: [22.01, 24.45, "Since then, I've given it to all my friends."] }
    ]
  },
  {
    id: "demenagement",
    titreFr: "Le déménagement",
    titreEn: "Moving house",
    phrases: [
      { fr: [1.91, 5.25, "Le mois dernier, j'ai déménagé dans un appartement plus grand."],
        en: [0, 1.9, "Last month I moved into a bigger flat."] },
      { fr: [5.41, 7.47, "Au départ, tout semblait bien organisé."],
        en: [2.39, 4.93, "At first, everything seemed well organised."] },
      { fr: [8, 11.1, "Mais le jour J, le camion est arrivé avec deux heures de retard."],
        en: [5, 7.93, "But on the day, the van arrived two hours late."] },
      { fr: [11.73, 14.87, "Pendant que mes amis portaient les cartons, il s'est mis à pleuvoir."],
        en: [8.26, 11.77, "While my friends were carrying the boxes, it started to rain."] },
      { fr: [15.4, 17.69, "Résultat : certains livres ont été abîmés."],
        en: [11.8, 13.7, "As a result, some books were damaged."] },
      { fr: [18.23, 21.21, "Malgré tout, nous avons fini par tout installer avant minuit."],
        en: [14.26, 17.43, "Despite everything, we managed to set everything up before midnight."] },
      { fr: [22.02, 25.6, "Avec le recul, c'était une journée épuisante, mais pleine de bons souvenirs."],
        en: [17.86, 21.48, "Looking back, it was an exhausting day, but full of good memories."] }
    ]
  },
  {
    id: "langues-parlees",
    titreFr: "Quelles langues parles-tu ?",
    titreEn: "What languages do you speak?",
    phrases: [
      { fr: [2.04, 4.76, "Je parle anglais, c'est ma langue maternelle."],
        en: [0, 2.1, "I speak English, it's my mother tongue."] },
      { fr: [5, 6.95, "J'apprends le français depuis six mois."],
        en: [2.55, 4.63, "I've been learning French for six months."] },
      { fr: [7.38, 9.82, "Je comprends bien, mais je parle encore lentement."],
        en: [4.74, 8.14, "My understanding is good, but I still speak slowly."] },
      { fr: [10.44, 12.32, "Je connais aussi quelques mots d'espagnol."],
        en: [8.54, 10.31, "I also know a few words of Spanish."] },
      { fr: [13.16, 17.27, "Ma langue préférée, c'est le français, parce que c'est une langue très musicale."],
        en: [11.17, 14.86, "My favourite language is French, because it's a very musical language."] },
      { fr: [18, 20.71, "Mon rêve : parler avec mes voisins à Montréal."],
        en: [15.46, 18.89, "My dream: chatting with my neighbours in Montreal."] },
      { fr: [21.29, 23.22, "Et toi, tu parles combien de langues ?"],
        en: [19.61, 21.8, "And you, how many languages do you speak?"] }
    ]
  },
  {
    id: "musique",
    titreFr: "Quelle musique écoutes-tu ?",
    titreEn: "What music do you listen to?",
    phrases: [
      { fr: [2.04, 4.39, "J'écoute souvent de la musique, surtout le matin."],
        en: [0, 2.76, "I often listen to music, especially in the morning."] },
      { fr: [4.88, 6.54, "J'aime beaucoup la pop et le jazz."],
        en: [2.76, 4.65, "I really like pop and jazz."] },
      { fr: [7.04, 10.04, "Mon style préféré, c'est la chanson française, pour les paroles."],
        en: [4.89, 7.79, "My favourite style is French chanson, for the lyrics."] },
      { fr: [10.91, 13.4, "Dans le bus, j'écoute mes chansons avec mes écouteurs."],
        en: [8.29, 10.66, "On the bus, I listen to my songs with my earphones."] },
      { fr: [14.03, 16.98, "Le soir, je chante dans la cuisine, mais pas très bien !"],
        en: [11.01, 14.73, "In the evening, I sing in the kitchen, but not very well!"] },
      { fr: [17.59, 19.02, "Je n'aime pas la musique trop forte."],
        en: [14.95, 16.55, "I don't like music that's too loud."] },
      { fr: [19.27, 20.9, "Et toi, quelle musique aimes-tu ?"],
        en: [17.14, 18.47, "And you, what music do you like?"] }
    ]
  },
  {
    id: "aller-au-travail",
    titreFr: "Comment vas-tu au travail ?",
    titreEn: "How do you get to work?",
    phrases: [
      { fr: [2.31, 3.85, "Pour aller au travail, je prends le métro."],
        en: [0, 1.86, "To get to work, I take the metro."] },
      { fr: [4.19, 6.02, "Le trajet dure vingt minutes."],
        en: [2.3, 4.09, "The journey takes twenty minutes."] },
      { fr: [6.38, 8.08, "D'abord, je marche jusqu'à la station."],
        en: [4.58, 6.08, "First, I walk to the station."] },
      { fr: [8.37, 10.13, "Ensuite, je change de ligne une fois."],
        en: [6.44, 7.9, "Then I change lines once."] },
      { fr: [10.77, 13.28, "Dans le métro, je lis ou j'écoute un podcast."],
        en: [8.39, 11.29, "On the metro, I read or listen to a podcast."] },
      { fr: [13.69, 15.46, "Quand il fait beau, je préfère prendre mon vélo."],
        en: [11.9, 14.1, "When the weather is nice, I prefer to take my bike."] },
      { fr: [15.73, 17.48, "C'est plus rapide et c'est bon pour la santé."],
        en: [14.54, 16.24, "It's faster and better for my health."] },
      { fr: [18.16, 19.66, "Et toi, comment vas-tu au travail ?"],
        en: [16.92, 18.51, "And you, how do you get to work?"] }
    ]
  },
  {
    id: "cafe-ou-the",
    titreFr: "Café ou thé ?",
    titreEn: "Coffee or tea?",
    phrases: [
      { fr: [1.46, 3.77, "Moi, je préfère le café, sans hésiter."],
        en: [0, 2.13, "Me, I prefer coffee, no question."] },
      { fr: [4.29, 6.44, "Le matin, je bois un grand café au lait."],
        en: [2.61, 5.4, "In the morning, I drink a big milky coffee."] },
      { fr: [6.97, 9.63, "Au bureau, je prends un petit expresso avec mes collègues."],
        en: [5.83, 8.77, "At the office, I have a small espresso with my colleagues."] },
      { fr: [10.05, 12.04, "Je ne bois pas de café le soir, sinon je ne dors pas."],
        en: [9.16, 11.68, "I don't drink coffee in the evening, otherwise I can't sleep."] },
      { fr: [12.93, 15.23, "Le thé, j'en bois seulement quand je suis malade."],
        en: [12.18, 14.13, "Tea, I only drink it when I'm ill."] },
      { fr: [15.81, 18.33, "Mon endroit préféré, c'est le petit café en bas de chez moi."],
        en: [14.7, 17.67, "My favourite place is the little café downstairs from my flat."] },
      { fr: [18.85, 20.44, "Et toi, tu es plutôt café ou thé ?"],
        en: [18.21, 20.76, "And you, are you more of a coffee or a tea person?"] }
    ]
  },
  {
    id: "jour-prefere",
    titreFr: "Quel est ton jour préféré ?",
    titreEn: "What is your favourite day?",
    phrases: [
      { fr: [2.63, 4.66, "Mon jour préféré, c'est le vendredi."],
        en: [0, 1.41, "My favourite day is Friday."] },
      { fr: [5, 7.5, "Le vendredi, je finis le travail à seize heures."],
        en: [1.76, 3.93, "On Fridays, I finish work at four."] },
      { fr: [8.17, 10.24, "Le soir, je retrouve mes amis au restaurant."],
        en: [4.14, 6.36, "In the evening, I meet my friends at a restaurant."] },
      { fr: [10.59, 13.5, "On parle, on rit et on oublie la semaine."],
        en: [6.56, 9.29, "We talk, we laugh and we forget the week."] },
      { fr: [14.44, 17.03, "Je n'aime pas beaucoup le lundi, parce que je me lève très tôt."],
        en: [9.83, 12.53, "I don't really like Mondays, because I get up very early."] },
      { fr: [17.72, 21.59, "Le samedi, c'est bien aussi, mais il y a les courses et le ménage !"],
        en: [13.05, 16.82, "Saturday is nice too, but there's the shopping and the cleaning!"] },
      { fr: [22.2, 24, "Et toi, quel est ton jour préféré ?"],
        en: [17.37, 18.93, "And you, what's your favourite day?"] }
    ]
  },
  {
    id: "langues-etrangeres",
    titreFr: "Pourquoi apprendre des langues étrangères ?",
    titreEn: "Why learn foreign languages?",
    phrases: [
      { fr: [3.22, 7.76, "À l'heure de la mondialisation, apprendre des langues étrangères est devenu essentiel."],
        en: [0, 4.42, "In this era of globalisation, learning foreign languages has become essential."] },
      { fr: [8.17, 11.68, "Tout d'abord, cela ouvre de nombreuses portes sur le plan professionnel."],
        en: [5.23, 7.73, "First of all, it opens many doors professionally."] },
      { fr: [12.2, 17.57, "De plus, parler une autre langue permet de découvrir de nouvelles cultures et de voyager plus facilement."],
        en: [8.1, 12.44, "Moreover, speaking another language lets you discover new cultures and travel more easily."] },
      { fr: [17.82, 20.97, "Il est prouvé que l'apprentissage des langues stimule aussi la mémoire."],
        en: [13.1, 15.89, "It's been proven that learning languages also boosts memory."] },
      { fr: [21.47, 24.22, "Bien sûr, cela demande du temps et beaucoup de pratique."],
        en: [16.32, 18.5, "Of course, it takes time and a lot of practice."] },
      { fr: [24.37, 27.5, "Néanmoins, je suis convaincu que les efforts en valent la peine."],
        en: [19.02, 21.5, "Nevertheless, I'm convinced the effort is worth it."] },
      { fr: [27.8, 30.58, "Chaque langue est une fenêtre ouverte sur le monde."],
        en: [21.91, 24.34, "Every language is a window open onto the world."] }
    ]
  },
  {
    id: "animal",
    titreFr: "As-tu un animal de compagnie ?",
    titreEn: "Do you have a pet?",
    phrases: [
      { fr: [2.66, 5.26, "Oui, j'ai un chat, il s'appelle Biscuit."],
        en: [0, 2.27, "Yes, I have a cat, his name is Biscuit."] },
      { fr: [5.65, 6.68, "Il a trois ans."],
        en: [2.46, 3.16, "He's three."] },
      { fr: [7.13, 10.14, "Il est roux et blanc, avec de grands yeux verts."],
        en: [3.7, 6.4, "He's ginger and white, with big green eyes."] },
      { fr: [10.55, 12.87, "Il est très calme, mais un peu paresseux."],
        en: [6.68, 9.37, "He's very calm, but also a bit lazy."] },
      { fr: [12.88, 15.23, "Il dort toute la journée sur le canapé."],
        en: [9.77, 11.71, "All day long, he sleeps on the sofa."] },
      { fr: [15.82, 18.04, "Le soir, il joue avec une petite balle."],
        en: [12.11, 14.1, "In the evening, he plays with a little ball."] },
      { fr: [18.69, 21.16, "J'adore rentrer à la maison et le voir derrière la porte."],
        en: [14.85, 17.04, "I love coming home and seeing him behind the door."] },
      { fr: [21.54, 23, "Et toi, tu as un animal ?"],
        en: [17.56, 18.67, "And you, do you have a pet?"] }
    ]
  },
  {
    id: "saison",
    titreFr: "Quelle est ta saison préférée ?",
    titreEn: "What is your favourite season?",
    phrases: [
      { fr: [1.98, 3.95, "Ma saison préférée, c'est l'automne."],
        en: [0, 1.93, "My favourite season is autumn."] },
      { fr: [4.46, 8.8, "J'aime les couleurs des arbres : rouges, jaunes et orange."],
        en: [2.27, 5.88, "I love the colours of the trees: red, yellow and orange."] },
      { fr: [9.23, 10.91, "Il fait frais, mais pas trop froid."],
        en: [6.34, 7.97, "It's cool, but not too cold."] },
      { fr: [11.56, 14.54, "En automne, je me promène dans le parc et je ramasse des feuilles."],
        en: [8.48, 11.07, "In autumn, I walk in the park and pick up leaves."] },
      { fr: [15.07, 17.14, "Le week-end, je prépare une bonne soupe."],
        en: [11.52, 13.39, "At the weekend, I make a nice soup."] },
      { fr: [17.38, 20.03, "Je n'aime pas l'été, parce qu'il fait trop chaud pour moi."],
        en: [13.88, 16.65, "I don't like summer, because it's too hot for me."] },
      { fr: [20.48, 22.02, "Et toi, quelle saison préfères-tu ?"],
        en: [17.33, 19.23, "And you, which season do you prefer?"] }
    ]
  },
  {
    id: "promenade",
    titreFr: "Où aimes-tu te promener ?",
    titreEn: "Where do you like to go for a walk?",
    phrases: [
      { fr: [2.1, 4.44, "J'aime me promener au bord du fleuve, près de chez moi."],
        en: [0, 2.72, "I like walking along the river, near my home."] },
      { fr: [4.88, 7.49, "Il y a un long chemin avec des arbres et des bancs."],
        en: [2.93, 5.86, "There's a long path with trees and benches."] },
      { fr: [8.06, 9.97, "Le dimanche matin, j'y vais avec mon chien."],
        en: [6.34, 8.44, "On Sunday mornings, I go there with my dog."] },
      { fr: [10.45, 12.4, "On croise des familles et des cyclistes."],
        en: [8.87, 11.7, "We pass lots of families and cyclists."] },
      { fr: [12.92, 15.18, "Quand il fait beau, je m'arrête pour boire un café."],
        en: [12.28, 14.78, "When the weather is nice, I stop for a coffee."] },
      { fr: [15.94, 18.91, "Cette promenade me fait beaucoup de bien après une longue semaine."],
        en: [15.42, 17.93, "This walk does me a lot of good after a long week."] },
      { fr: [19.56, 21.53, "Et toi, où aimes-tu te promener ?"],
        en: [18.41, 20.62, "And you, where do you like to go for a walk?"] }
    ]
  },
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
