// Les 200 mots du jeu, par catégorie. Ajoute ou retire un mot ici : le site suit.
const CATEGORIES = [
  {
    nom: "Objets du quotidien",
    mots: [
      "Parapluie", "Boussole", "Miroir", "Horloge", "Clé",
      "Ciseaux", "Lampe", "Valise", "Lunettes", "Téléphone",
      "Livre", "Crayon", "Fourchette", "Casserole", "Oreiller",
      "Brosse à dents", "Bougie", "Cadenas", "Jumelles", "Appareil photo",
      "Montre", "Portefeuille", "Guitare", "Aspirateur", "Bouteille",
    ],
  },
  {
    nom: "Animaux",
    mots: [
      "Lion", "Éléphant", "Dauphin", "Pingouin", "Aigle",
      "Tigre", "Girafe", "Kangourou", "Ours", "Loup",
      "Renard", "Tortue", "Requin", "Pieuvre", "Chien",
      "Chat", "Cheval", "Vache", "Cochon", "Lapin",
      "Hibou", "Papillon", "Abeille", "Crocodile", "Panda",
    ],
  },
  {
    nom: "Nourriture & Boissons",
    mots: [
      "Pizza", "Croissant", "Chocolat", "Sushi", "Hamburger",
      "Baguette", "Fromage", "Glace", "Crêpe", "Frites",
      "Salade", "Soupe", "Pâtes", "Riz", "Pomme",
      "Banane", "Fraise", "Carotte", "Œuf", "Café",
      "Thé", "Jus d'orange", "Pop-corn", "Gâteau", "Miel",
    ],
  },
  {
    nom: "Lieux & Monuments",
    mots: [
      "Plage", "Montagne", "Forêt", "Désert", "Aéroport",
      "Gare", "Hôpital", "École", "Cinéma", "Musée",
      "Bibliothèque", "Restaurant", "Boulangerie", "Supermarché", "Piscine",
      "Stade", "Château", "Phare", "Pont", "Tour Eiffel",
      "Pyramide", "Volcan", "Île", "Zoo", "Cirque",
    ],
  },
  {
    nom: "Métiers",
    mots: [
      "Pompier", "Médecin", "Policier", "Boulanger", "Pilote",
      "Astronaute", "Cuisinier", "Avocat", "Professeur", "Architecte",
      "Dentiste", "Vétérinaire", "Musicien", "Acteur", "Peintre",
      "Photographe", "Jardinier", "Coiffeur", "Mécanicien", "Facteur",
      "Journaliste", "Capitaine", "Détective", "Magicien", "Plombier",
    ],
  },
  {
    nom: "Sports & Loisirs",
    mots: [
      "Football", "Tennis", "Basketball", "Natation", "Ski",
      "Surf", "Cyclisme", "Boxe", "Judo", "Golf",
      "Escalade", "Danse", "Rugby", "Échecs", "Bowling",
      "Ping-pong", "Yoga", "Camping", "Pêche", "Jardinage",
      "Peinture", "Karaoké", "Pétanque", "Théâtre", "Marathon",
    ],
  },
  {
    nom: "Nature & Météo",
    mots: [
      "Soleil", "Lune", "Étoile", "Nuage", "Pluie",
      "Neige", "Orage", "Arc-en-ciel", "Vent", "Éclair",
      "Océan", "Rivière", "Cascade", "Lac", "Arbre",
      "Fleur", "Rose", "Feuille", "Cactus", "Champignon",
      "Sable", "Pierre", "Brouillard", "Tempête", "Comète",
    ],
  },
  {
    nom: "Transports & Technologie",
    mots: [
      "Voiture", "Avion", "Train", "Bateau", "Vélo",
      "Moto", "Bus", "Métro", "Hélicoptère", "Fusée",
      "Sous-marin", "Tracteur", "Trottinette", "Ordinateur", "Télévision",
      "Tablette", "Radio", "Drone", "Robot", "Imprimante",
      "Clavier", "Souris", "Satellite", "GPS", "Micro-ondes",
    ],
  },
];
