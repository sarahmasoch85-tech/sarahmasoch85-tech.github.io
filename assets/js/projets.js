/* =====================================================================
   MES PROJETS : le seul fichier à modifier pour ajouter du contenu
   =====================================================================
   Chaque { ... } ci-dessous = un livre (un « chapitre ») du portfolio.
   Pour en ajouter un : copie un bloc existant, colle-le avant le dernier
   (« contact » doit rester à la fin), puis change les textes.

   id        identifiant court, sans espace ni accent (sert au lien partageable
             https://sarahmasoch85-tech.github.io/#mon-id)
   title     titre complet
   cover     lignes du titre sur la couverture (2 à 3 lignes courtes)
   author    sous-titre (client, lieu, cadre…)
   cat       catégorie : « À propos », « Expériences », « Projets », « Créations »
             (une nouvelle catégorie crée automatiquement un nouveau filtre)
   year      année ou période
   c / sp / end / ink   couleurs : couverture / tranche / page de garde / texte
   tag       accroche en majuscules
   note      résumé (2 lignes)
   stats     3 chiffres clés : [valeur, légende]
   sections  paragraphes de la fiche : [titre, texte]
   links     liens : [texte, adresse]
   media     galerie : [légende, fichier]. Accepte :
               - images  : "assets/projets/mon-id/visuel.jpg" (ou .png, .webp)
               - vidéos  : "assets/projets/mon-id/film.mp4" ou un lien YouTube
               - PDF     : "assets/projets/mon-id/dossier.pdf"
   type      étiquette en haut de la couverture (Stage, Bénévolat, Projet fictif…)
   art       (facultatif) image de couverture. Si tu l'enlèves, une couverture
             est dessinée automatiquement avec tes couleurs et ton titre.

   Attention : chaque texte entre guillemets droits "…", une virgule entre
   chaque élément, pas de virgule après le dernier.
   ===================================================================== */
const data = [
  {
    "id": "sarah",
    "title": "Enchantée, moi c’est Sarah",
    "cover": [
      "Enchantée,",
      "moi c’est",
      "Sarah."
    ],
    "author": "Portrait",
    "cat": "À propos",
    "year": "2026",
    "c": "#e3d6fb",
    "sp": "#b4a2e8",
    "end": "#7a5ad8",
    "ink": "#251a3b",
    "tag": "SÉRIEUSEMENT CRÉATIVE",
    "note": "Diplômée en relations publiques. Je gère des réseaux sociaux, j’écris, je photographie et je monte des vidéos, surtout pour des associations et des institutions.",
    "stats": [
      [
        "Master",
        "Relations publiques"
      ],
      [
        "Belgique",
        "Mons / Bruxelles"
      ],
      [
        "Diplôme",
        "Grande distinction"
      ]
    ],
    "sections": [
      [
        "Mon parcours",
        "Master en relations publiques à l’IHECS (2024–2026), obtenu en juin 2026 avec grande distinction. Bachelier en information et communication à l’UCLouvain FUCaM Mons (2021–2024)."
      ],
      [
        "Ce que j’aime faire",
        "Comprendre à qui je parle, trouver le bon angle, puis faire vivre un contenu après sa publication."
      ],
      [
        "Ma personnalité",
        "D’origine italienne, suédoise et belge. Plus à l’aise derrière l’objectif que devant, chineuse à mes heures (oui, ce maillot de foot vient d’une brocante), passionnée de randonnée, avec un humour parfois douteux (souvent)."
      ],
      [
        "À l’oral",
        "Au premier contact, je suis parfois moins éloquente et il m’arrive de bégayer un peu. Ça passe dès que je suis à l’aise : laissez-moi quelques minutes, la suite vaut le détour."
      ],
      [
        "Hors du bureau",
        "Photographie, randonnée, vélo, lecture de science-fiction et découverte de cultures. J’aime observer autant que créer."
      ],
      [
        "Et maintenant ?",
        "Je recherche une première opportunité professionnelle en communication, relations publiques ou coordination de projets."
      ]
    ],
    "links": [
      [
        "LinkedIn",
        "https://be.linkedin.com/in/sarah-masoch-2ba96422b"
      ]
    ],
    "media": [
      [
        "Porto, entre deux ruelles",
        "assets/projets/sarah/portrait-porto.jpg"
      ],
      [
        "Le fameux maillot chiné",
        "assets/projets/sarah/portrait-maillot.jpg"
      ]
    ],
    "art": "assets/couvertures/sarah.jpg",
    "type": "À propos",
    "label": "À PROPOS",
    "size": 1
  },
  {
    "id": "stockholm",
    "title": "Une Belge à Stockholm",
    "cover": [
      "Une Belge",
      "à Stockholm"
    ],
    "author": "Ambassade de Belgique en Suède et en Lettonie",
    "cat": "Expériences",
    "year": "2026",
    "c": "#1d5ea8",
    "sp": "#134680",
    "end": "#f8ce46",
    "ink": "#ffffff",
    "tag": "DIPLOMATIE & RP",
    "note": "Deux mois au pôle politique de l’Ambassade à Stockholm : veille, rapports pour le SPF Affaires étrangères, briefings européens, conférences et réseaux sociaux.",
    "stats": [
      [
        "8 mai – 12 juil.",
        "2026, Stockholm"
      ],
      [
        "Français, anglais, néerlandais",
        "Langues de travail"
      ],
      [
        "SPF",
        "Rapports pour Bruxelles"
      ]
    ],
    "sections": [
      [
        "Le contexte",
        "Stage de fin d’études de mon master en relations publiques (IHECS), au sein du pôle politique de l’Ambassade de Belgique en Suède et en Lettonie, sous la supervision de l’attaché politique."
      ],
      [
        "Veille et rapports diplomatiques",
        "Chaque matin, veille de la presse suédoise et lettone, des communiqués et des publications officielles. Rédaction de notes d’information et de rapports de deux à trois pages pour le SPF Affaires étrangères : identifier ce qui compte pour la Belgique et le présenter de façon neutre, précise et directement exploitable."
      ],
      [
        "Préparation des réunions européennes",
        "Analyse des positions suédoises avant les Conseils de l’UE (ECOFIN, Affaires étrangères, Affaires générales) et préparation de briefings pour les services à Bruxelles."
      ],
      [
        "Conférences et événements",
        "J’ai représenté l’ambassade lors de conférences d’International IDEA, de panels sur le journalisme politique et la sécurité, et d’événements du SIPRI (dont la présentation du SIPRI Yearbook et ses 60 ans), puis rédigé un compte rendu après chacun."
      ],
      [
        "Communication et événementiel",
        "Création de publications pour la page Facebook de l’ambassade (Midsommar, Chocolate Day, conseils aux voyageurs…), préparation de la Summer Party pour la communauté belge, et cartographie des acteurs belges et des institutions culturelles en Suède."
      ],
      [
        "Ce que j’en retiens",
        "Vérifier mes sources, résumer vite et juste, travailler en français, en anglais et un peu en néerlandais. Aucun document interne n’est publié ici."
      ]
    ],
    "links": [
      [
        "Site de l’ambassade",
        "https://sweden.diplomatie.belgium.be/fr"
      ],
      [
        "LinkedIn",
        "https://be.linkedin.com/in/sarah-masoch-2ba96422b"
      ]
    ],
    "media": [
      [
        "Publications réalisées pour la page Facebook de l’ambassade",
        "assets/projets/stockholm/posts-facebook.jpg"
      ],
      [
        "D’autres publications Facebook",
        "assets/projets/stockholm/posts-facebook-2.jpg"
      ],
      [
        "Summer Reception : l’invitation",
        "assets/projets/stockholm/summer-reception.jpg"
      ],
      [
        "Summer Party : la signalétique",
        "assets/projets/stockholm/summer-party-signaletique.jpg"
      ],
      [
        "Les lieux découverts pendant le stage",
        "assets/projets/stockholm/lieux-visites.jpg"
      ],
      [
        "Conférences et réunions",
        "assets/projets/stockholm/reunions-evenements.jpg"
      ]
    ],
    "art": "assets/couvertures/stockholm.jpg",
    "type": "Stage",
    "label": "STAGE",
    "size": 1.2
  },
  {
    "id": "toit",
    "title": "1Toit2Âges",
    "cover": [
      "1Toit",
      "2Âges"
    ],
    "author": "1Toit2Âges, cohabitation intergénérationnelle",
    "cat": "Expériences",
    "year": "2026",
    "c": "#1d5ea8",
    "sp": "#134680",
    "end": "#f8ce46",
    "ink": "#ffffff",
    "tag": "COMMUNIQUER POUR RELIER",
    "note": "Trois mois au service d’une ASBL qui relie seniors et étudiants : réseaux sociaux, vidéo, TikTok créé de zéro et campagne des 20 km de Bruxelles.",
    "stats": [
      [
        "3 mois",
        "Fév.–mai 2026"
      ],
      [
        "TikTok",
        "Créé de zéro, 7 vidéos"
      ],
      [
        "99 réactions",
        "Record : reportage RTBF"
      ]
    ],
    "sections": [
      [
        "Le contexte",
        "Stage volontaire de trois mois (1er février – 1er mai 2026), en plus de mon stage obligatoire, au sein de l’équipe bruxelloise de 1Toit2Âges, l’ASBL qui lutte contre l’isolement des seniors et la précarité étudiante grâce à la cohabitation intergénérationnelle (plus de 6 000 binômes depuis 2009)."
      ],
      [
        "Réseaux sociaux au quotidien",
        "Gestion de Facebook et Instagram : visuels sur Canva, légendes, programmation via Meta Business Suite et modération. J’ai lancé la série « Questions/Réponses du Jeudi » et « Les Binômes du Mois », relayé les publications sur toutes les pages Facebook régionales (Namur, Liège…) et uniformisé les photos de profil."
      ],
      [
        "TikTok, une initiative personnelle",
        "1Toit2Âges n’était pas sur TikTok. J’ai proposé et créé le compte : profil, vidéo d’introduction, mini-reportage en maison de repos, tournage, montage et sous-titres (CapCut). 7 premières vidéos publiées."
      ],
      [
        "Campagnes et site internet",
        "Carrousel « 5 raisons d’habiter ensemble », relais du reportage RTBF (record du stage : 99 réactions, 20 commentaires, 20 partages), annonce du nouveau site et du nouveau logo, et la communication de l’équipe aux 20 km de Bruxelles : événement Facebook, portraits en polo rose et cagnotte Leetchi qui a récolté 240 € pour un objectif de 100 €."
      ],
      [
        "Ce que j’ai laissé derrière moi",
        "Un dossier d’accueil de plusieurs dizaines de pages pour les futurs stagiaires : stratégie par réseau, calendrier éditorial annuel et guides pratiques. Et une présentation en anglais de l’ASBL pour des étudiants de la VUB."
      ],
      [
        "Résultats",
        "Plus de 50 nouveaux abonnés Instagram en trois mois, un engagement en hausse grâce aux Reels et aux séries, et une présence TikTok posée."
      ]
    ],
    "links": [
      [
        "Site de 1Toit2Âges",
        "https://www.1toit2ages.be/"
      ],
      [
        "LinkedIn",
        "https://be.linkedin.com/in/sarah-masoch-2ba96422b"
      ]
    ],
    "media": [
      [
        "Questions/Réponses du Jeudi",
        "assets/projets/toit/questions-reponses-jeudi.jpg"
      ],
      [
        "Les Binômes du Mois : Anne & Alice",
        "assets/projets/toit/binome-anne-alice.jpg"
      ],
      [
        "Le reportage RTBF relayé sur Facebook",
        "assets/projets/toit/reportage-rtbf.jpg"
      ],
      [
        "6 000 binômes depuis 2009",
        "assets/projets/toit/6000-binomes.jpg"
      ],
      [
        "« On se refait un nouveau look » : nouveau site et nouveau logo",
        "assets/projets/toit/nouveau-look-site.jpg"
      ],
      [
        "Le site 1toit2ages.be",
        "assets/projets/toit/site-internet.jpg"
      ],
      [
        "20 km de Bruxelles : les portraits de l’équipe",
        "assets/projets/toit/20km-portraits.jpg"
      ],
      [
        "La cagnotte Leetchi des 20 km",
        "assets/projets/toit/leetchi-20km.jpg"
      ],
      [
        "Le compte TikTok créé de zéro",
        "assets/projets/toit/tiktok.jpg"
      ],
      [
        "Le saviez-vous ? Vivre ensemble et CO₂",
        "assets/projets/toit/saviez-vous-co2.jpg"
      ],
      [
        "Témoignage d’un étudiant",
        "assets/projets/toit/temoignage.jpg"
      ],
      [
        "Résultats Instagram",
        "assets/projets/toit/resultats-instagram.jpg"
      ],
      [
        "Carrousel « 5 raisons », visuel 1/7",
        "assets/projets/toit/5-raisons-1.jpg"
      ],
      [
        "Carrousel « 5 raisons », visuel 2/7",
        "assets/projets/toit/5-raisons-2.jpg"
      ],
      [
        "Carrousel « 5 raisons », visuel 3/7",
        "assets/projets/toit/5-raisons-3.jpg"
      ],
      [
        "Carrousel « 5 raisons », visuel 4/7",
        "assets/projets/toit/5-raisons-4.jpg"
      ],
      [
        "Carrousel « 5 raisons », visuel 5/7",
        "assets/projets/toit/5-raisons-5.jpg"
      ],
      [
        "Carrousel « 5 raisons », visuel 6/7",
        "assets/projets/toit/5-raisons-6.jpg"
      ],
      [
        "Carrousel « 5 raisons », visuel 7/7",
        "assets/projets/toit/5-raisons-7.jpg"
      ]
    ],
    "art": "assets/couvertures/toit.jpg",
    "type": "Stage",
    "label": "STAGE",
    "size": 1.2
  },
  {
    "id": "esop",
    "title": "ESoP, magasin solidaire",
    "cover": [
      "La solidarité",
      "au quotidien"
    ],
    "author": "ESoP, magasin solidaire",
    "cat": "Expériences",
    "year": "Depuis 2018",
    "c": "#1d5ea8",
    "sp": "#134680",
    "end": "#f8ce46",
    "ink": "#ffffff",
    "tag": "SECONDE MAIN, PREMIER LIEN",
    "note": "Bénévole depuis 2018 dans un magasin de seconde main à Cuesmes : à la caisse, et sur Instagram, Facebook et le site.",
    "stats": [
      [
        "+350",
        "Abonnés Instagram en un an"
      ],
      [
        "2 000+",
        "Membres du groupe Facebook"
      ],
      [
        "40 ans",
        "Anniversaire de l’association"
      ]
    ],
    "sections": [
      [
        "Mon engagement",
        "Bénévole depuis plus de cinq ans à ESoP (Entraide et Solidarité Protestante), magasin de seconde main à Cuesmes qui œuvre dans l’économie sociale : accueil, caisse, organisation et communication."
      ],
      [
        "Instagram @esop_cuesmes",
        "En 2024, j’ai repris la gestion du compte Instagram pour renforcer la visibilité locale et attirer de nouveaux visiteurs. Résultat : plus de 350 abonnés en un an, une ligne graphique cohérente (posts, stories, reels), un engagement accru et davantage de passage en boutique."
      ],
      [
        "Facebook : une communauté de 2 000 membres",
        "J’anime le groupe « Les amis d’ESOP » : événements, actions solidaires, temps forts comme les 40 ans de l’association, mise en avant des bénévoles, des dons et des missions sociales, avec des formats comme le mur de portraits, le repas autour du monde ou la soirée académique."
      ],
      [
        "Le site esop.be",
        "Participation à la mise à jour du site officiel : visibilité des événements, valorisation du bénévolat et lien avec les réseaux sociaux et les appels aux dons."
      ],
      [
        "Les 40 ans d’ESoP",
        "Une présentation retraçant 40 ans d’engagement solidaire (1985–2025) : histoire, services, partenariats et appels aux dons."
      ]
    ],
    "links": [
      [
        "Instagram @esop_cuesmes",
        "https://www.instagram.com/esop_cuesmes/"
      ],
      [
        "Site esop.be",
        "https://www.esop.be/"
      ]
    ],
    "media": [
      [
        "Le compte Instagram @esop_cuesmes et ses publications",
        "assets/projets/esop/instagram.jpg"
      ],
      [
        "Les 40 ans d’ESoP sur Facebook",
        "assets/projets/esop/facebook-40-ans.jpg"
      ],
      [
        "Le site esop.be",
        "assets/projets/esop/site-web.jpg"
      ],
      [
        "Présentation « 40 ans d’engagement solidaire »",
        "assets/projets/esop/presentation-40-ans-1.jpg"
      ],
      [
        "Présentation « 40 ans d’engagement solidaire »",
        "assets/projets/esop/presentation-40-ans-2.jpg"
      ],
      [
        "Présentation « 40 ans d’engagement solidaire »",
        "assets/projets/esop/presentation-40-ans-3.jpg"
      ],
      [
        "Présentation « 40 ans d’engagement solidaire »",
        "assets/projets/esop/presentation-40-ans-4.jpg"
      ],
      [
        "Présentation « 40 ans d’engagement solidaire »",
        "assets/projets/esop/presentation-40-ans-5.jpg"
      ],
      [
        "Présentation « 40 ans d’engagement solidaire »",
        "assets/projets/esop/presentation-40-ans-6.jpg"
      ],
      [
        "Affiche horaires de fêtes – maquette réalisée avec IA, décembre 2026",
        "assets/projets/esop/affiche-fetes.jpg"
      ]
    ],
    "art": "assets/couvertures/esop.jpg",
    "type": "Bénévolat",
    "label": "BÉNÉVOLAT",
    "size": 1.04
  },
  {
    "id": "cefuc",
    "title": "Le cercle étudiant de la FUCaM",
    "cover": [
      "Créer une",
      "communauté"
    ],
    "author": "CEFUC, cercle étudiant de la FUCaM",
    "cat": "Expériences",
    "year": "2022–2026",
    "c": "#1d5ea8",
    "sp": "#134680",
    "end": "#f8ce46",
    "ink": "#ffffff",
    "tag": "SOCIAL MEDIA & ÉVÉNEMENTS",
    "note": "Quatre ans de communication pour le CEFUC : un compte Instagram créé de zéro et les photos de tous les événements.",
    "stats": [
      [
        "1 000+",
        "Abonnés Instagram"
      ],
      [
        "440 k",
        "Vues Instagram"
      ],
      [
        "4 ans",
        "Photographe des événements"
      ]
    ],
    "sections": [
      [
        "Un compte créé de zéro",
        "En 2022, j’ai créé le compte Instagram @cefuc_fucam et développé sa stratégie : planification, visuels, communication événementielle (barbecue, TDéchaîné, chasse aux œufs, élections…). Il dépasse aujourd’hui les 1 000 abonnés."
      ],
      [
        "Photographe du cercle",
        "Pendant quatre ans, j’ai photographié tous les événements du cercle."
      ],
      [
        "Les résultats",
        "Environ 440 000 vues Instagram et 44 contenus d’après mon suivi, plus de 1 000 abonnés."
      ]
    ],
    "links": [
      [
        "Instagram @cefuc_fucam",
        "https://www.instagram.com/cefuc_fucam/"
      ],
      [
        "LinkedIn",
        "https://be.linkedin.com/in/sarah-masoch-2ba96422b"
      ]
    ],
    "media": [
      [
        "Le compte @cefuc_fucam",
        "assets/projets/cefuc/instagram.jpg"
      ],
      [
        "Visuels d’événements",
        "assets/projets/cefuc/publications.jpg"
      ],
      [
        "Albums photo des événements",
        "assets/projets/cefuc/albums-photos.jpg"
      ]
    ],
    "art": "assets/couvertures/cefuc.jpg",
    "type": "Association étudiante",
    "label": "PROJET PERSO",
    "size": 1.04
  },
  {
    "id": "cercle-art",
    "title": "Un artiste par jour",
    "cover": [
      "Un artiste",
      "par jour."
    ],
    "author": "Cercle des Arts, FUCaM Mons",
    "cat": "Expériences",
    "year": "2023",
    "c": "#1d5ea8",
    "sp": "#134680",
    "end": "#f8ce46",
    "ink": "#ffffff",
    "tag": "PRÉSIDENCE & ÉVÉNEMENTIEL",
    "note": "Présidente du Cercle des Arts de la FUCaM, j’ai lancé un calendrier de l’Avent sur Instagram : un artiste par jour.",
    "stats": [
      [
        "Présidente",
        "Cercle des Arts"
      ],
      [
        "24 jours",
        "Calendrier de l’Avent"
      ],
      [
        "Ateliers",
        "Perles, toiles, Noël"
      ]
    ],
    "sections": [
      [
        "Mon rôle",
        "En tant que présidente du Cercle des Arts de la FUCaM à Mons, j’ai géré la communication et l’organisation d’événements pour promouvoir la culture artistique auprès des étudiants."
      ],
      [
        "Le calendrier de l’Avent artistique",
        "Chaque jour de l’Avent, une story Instagram présentait un artiste et ses œuvres (Frida Kahlo, par exemple). Le cercle organisait aussi des ateliers : perles, toiles, Noël."
      ]
    ],
    "links": [],
    "media": [
      [
        "Le compte du Cercle des Arts",
        "assets/projets/cercle-art/instagram.jpg"
      ],
      [
        "Stories du calendrier de l’Avent",
        "assets/projets/cercle-art/calendrier-avent.jpg"
      ]
    ],
    "type": "Présidente de cercle",
    "art": "assets/couvertures/cercle-art.jpg",
    "label": "PROJET PERSO",
    "size": 0.88
  },
  {
    "id": "apaq",
    "title": "Ta coloc mange local",
    "cover": [
      "Ta coloc",
      "mange",
      "local."
    ],
    "author": "Mémoire médiatique, APAQ-W × IHECS",
    "cat": "Projets",
    "year": "2025–2026",
    "c": "#ffcf3f",
    "sp": "#d9a51c",
    "end": "#e2502f",
    "ink": "#1e1e1c",
    "tag": "CAMPAGNE 360°",
    "note": "Mémoire médiatique en équipe pour l’APAQ-W : une campagne pour donner envie aux étudiants en colocation de manger local.",
    "stats": [
      [
        "18–25 ans",
        "Public cible"
      ],
      [
        "29",
        "Points de vente"
      ],
      [
        "Jury",
        "Grande distinction"
      ]
    ],
    "sections": [
      [
        "Le brief",
        "Mémoire médiatique à l’IHECS, en équipe, pour l’APAQ-W : sensibiliser les 18–25 ans à la consommation de produits locaux."
      ],
      [
        "L’idée",
        "Partir de la vie en colocation : les courses, les repas partagés, le calendrier des tâches."
      ],
      [
        "Les livrables",
        "Une vidéo de campagne, des affiches, une brochure, des fruits et légumes de saison, et un kit pour les colocs : calendrier des tâches, bons d’achat, macaron, carton et stickers."
      ],
      [
        "Résultat",
        "Projet présenté devant l’APAQ-W et le jury de l’IHECS le 20 janvier 2026 ; 29 points de vente dans le dispositif et grande distinction pour le travail."
      ]
    ],
    "links": [
      [
        "Présentation sur LinkedIn",
        "https://be.linkedin.com/in/sarah-masoch-2ba96422b"
      ],
      [
        "APAQ-W",
        "https://www.apaqw.be/"
      ]
    ],
    "media": [
      [
        "La vidéo de la campagne « Ta coloc mange local »",
        "assets/projets/apaq/video-ta-coloc-mange-local.mp4",
        "assets/projets/apaq/poster.jpg"
      ],
      [
        "Affiche « Ta coloc mange local »",
        "assets/projets/apaq/affiche-jeunes-travailleurs.jpg"
      ],
      [
        "Affiche des fruits et légumes de saison",
        "assets/projets/apaq/affiche-fruits-legumes.jpg"
      ],
      [
        "Brochure, recto",
        "assets/projets/apaq/brochure-1.jpg"
      ],
      [
        "Brochure, verso",
        "assets/projets/apaq/brochure-2.jpg"
      ],
      [
        "Kit : calendrier des tâches",
        "assets/projets/apaq/kit-calendrier-taches.jpg"
      ],
      [
        "Kit : bic et calendrier",
        "assets/projets/apaq/kit-bic-calendrier.jpg"
      ],
      [
        "Kit : bons d’achat",
        "assets/projets/apaq/kit-bon-achat.jpg"
      ],
      [
        "Kit : carton",
        "assets/projets/apaq/kit-carton.jpg"
      ],
      [
        "Macaron pour les points de vente",
        "assets/projets/apaq/macaron.jpg"
      ]
    ],
    "art": "assets/couvertures/apaq.jpg",
    "type": "Mémoire médiatique",
    "label": "PROJET SCOLAIRE",
    "size": 1.14
  },
  {
    "id": "dans-leurs-bottes",
    "title": "Dans leurs bottes",
    "cover": [
      "Dans",
      "leurs",
      "bottes."
    ],
    "author": "Projet fictif, concept créatif",
    "cat": "Projets",
    "year": "2026",
    "c": "#ffcf3f",
    "sp": "#d9a51c",
    "end": "#e2502f",
    "ink": "#1e1e1c",
    "tag": "CAMPAGNE DE SENSIBILISATION",
    "note": "Connecter les jeunes Wallons au monde agricole en allant les chercher là où ils sont : au Festival de Dour.",
    "stats": [
      [
        "4 phases",
        "Déploiement"
      ],
      [
        "18–25 ans",
        "Public cible"
      ],
      [
        "Dour",
        "Festival"
      ]
    ],
    "sections": [
      [
        "Le contexte",
        "Projet fictif : c’est le premier jet du concept créatif de mon mémoire créatif. L’idée : une campagne de sensibilisation imaginée pour l’APAQ-W, pour rapprocher les jeunes Wallons de l’alimentation durable et du monde agricole."
      ],
      [
        "L’idée",
        "Se mettre à la place des agriculteurs, avec des visuels très colorés pensés pour le public du Festival de Dour."
      ],
      [
        "Le dispositif",
        "Affiches, publications et stories, concours Instagram, visuels « Plus de lait ni après les céréales », stickers et un déploiement en quatre phases : notoriété, intérêt, action sur le festival, puis fidélisation."
      ],
      [
        "Mon rôle",
        "Conception de la stratégie, création des contenus pour les réseaux sociaux et planification de la campagne."
      ],
      [
        "À savoir",
        "Projet fictif, non commandité par l’APAQ-W ni par le Festival de Dour."
      ]
    ],
    "links": [],
    "media": [
      [
        "Les affiches",
        "assets/projets/dour/affiches.jpg"
      ],
      [
        "Publications Instagram",
        "assets/projets/dour/mockups.jpg"
      ],
      [
        "Le concours",
        "assets/projets/dour/concours.jpg"
      ],
      [
        "« Plus de… ni… » : les visuels",
        "assets/projets/dour/visuels.jpg"
      ],
      [
        "Phase 4 : les stickers",
        "assets/projets/dour/stickers.jpg"
      ],
      [
        "Déroulé de la campagne 2026",
        "assets/projets/dour/deroule.jpg"
      ]
    ],
    "type": "Projet fictif",
    "art": "assets/couvertures/dans-leurs-bottes.jpg",
    "label": "PROJET SCOLAIRE",
    "size": 0.86
  },
  {
    "id": "kenzo",
    "title": "KENZO – Take a break",
    "cover": [
      "Take a",
      "break."
    ],
    "author": "Projet fictif, KENZO L’Eau Pure",
    "cat": "Projets",
    "year": "2025",
    "c": "#ffcf3f",
    "sp": "#d9a51c",
    "end": "#e2502f",
    "ink": "#1e1e1c",
    "tag": "LANCEMENT DE PARFUM",
    "note": "Une stratégie de lancement pour le parfum L’Eau Pure de KENZO, de la direction artistique jusqu’aux photomatons connectés.",
    "stats": [
      [
        "Moodboard",
        "Direction artistique"
      ],
      [
        "Instagram",
        "Phase 1"
      ],
      [
        "QR codes",
        "Photomatons, phase 2"
      ]
    ],
    "sections": [
      [
        "Le projet",
        "Projet fictif de marketing digital : imaginer la stratégie de lancement d’un nouveau parfum, « L’Eau Pure » de KENZO."
      ],
      [
        "La direction artistique",
        "Moodboard complet, charte graphique, logo, typographie, couleurs et signature, autour d’un concept visuel clé : « Take a break », une pause dans le temps."
      ],
      [
        "Les activations",
        "Phase 1 : déclinaison en publications Instagram. Phase 2 : des photomatons interactifs avec QR codes pour prolonger l’expérience de marque, plus une playlist « La balade Kenzo »."
      ],
      [
        "À savoir",
        "Projet fictif, non commandité par KENZO."
      ]
    ],
    "links": [],
    "media": [
      [
        "Direction artistique (moodboard)",
        "assets/projets/kenzo/moodboard.jpg"
      ],
      [
        "Visuel clé « Take a break »",
        "assets/projets/kenzo/visuel-cle.jpg"
      ],
      [
        "Phase 1 : publications Instagram",
        "assets/projets/kenzo/instagram.jpg"
      ],
      [
        "Playlist « La balade Kenzo »",
        "assets/projets/kenzo/playlist.jpg"
      ],
      [
        "Phase 2 : photomatons et QR codes",
        "assets/projets/kenzo/photomatons.jpg"
      ]
    ],
    "type": "Projet fictif",
    "art": "assets/couvertures/kenzo.jpg",
    "label": "PROJET FICTIF",
    "size": 0.86
  },
  {
    "id": "international",
    "title": "Erasmus Days et accueil international",
    "cover": [
      "Beyond",
      "borders."
    ],
    "author": "Bureau International, IHECS",
    "cat": "Expériences",
    "year": "2025–2026",
    "c": "#1d5ea8",
    "sp": "#134680",
    "end": "#f8ce46",
    "ink": "#ffffff",
    "tag": "INTERNATIONAL & ERASMUS",
    "note": "Des carrousels et des stories en français et en anglais pour le Bureau International de l’IHECS.",
    "stats": [
      [
        "FR / EN",
        "Contenus"
      ],
      [
        "Oct. 2025",
        "Erasmus Days"
      ],
      [
        "ARES",
        "Accueil"
      ]
    ],
    "sections": [
      [
        "Erasmus Days",
        "Conception de carrousels et stories en français et anglais pour les Erasmus Days du 13 au 18 octobre 2025."
      ],
      [
        "Accueil international",
        "Soutien au Bureau International de l’IHECS, notamment à l’accueil de stagiaires ARES."
      ]
    ],
    "links": [
      [
        "IHECS – international",
        "https://www.ihecs.be/fr/international-et-mobilite"
      ],
      [
        "Réseaux officiels IHECS",
        "https://linktr.ee/ihecs"
      ],
      [
        "IHECSperience – Instagram",
        "https://www.instagram.com/ihecsperience/"
      ],
      [
        "LinkedIn",
        "https://be.linkedin.com/in/sarah-masoch-2ba96422b"
      ]
    ],
    "media": [],
    "art": "assets/couvertures/international.jpg",
    "type": "Bureau International",
    "label": "JOB ÉTUDIANT",
    "size": 0.94
  },
  {
    "id": "memoire",
    "title": "Le numérique transforme-t-il le lien religieux ?",
    "cover": [
      "Le numérique",
      "crée-t-il",
      "du lien ?"
    ],
    "author": "Mémoire de master, IHECS",
    "cat": "Projets",
    "year": "2026",
    "c": "#ffcf3f",
    "sp": "#d9a51c",
    "end": "#e2502f",
    "ink": "#1e1e1c",
    "tag": "RECHERCHE & ANALYSE",
    "note": "La communication protestante francophone en Belgique à l’ère numérique : ce que les outils numériques changent, et ce qu’ils ne remplacent pas.",
    "stats": [
      [
        "10",
        "Entretiens semi-directifs"
      ],
      [
        "43",
        "Jeunes adultes interrogés"
      ],
      [
        "Juin 2026",
        "Master RP, IHECS"
      ]
    ],
    "sections": [
      [
        "La question",
        "Dans quelle mesure les dispositifs numériques participent-ils au maintien ou à la transformation du lien religieux, dans un contexte de déclin de la pratique collective ?"
      ],
      [
        "La méthode",
        "Approche qualitative par étude de cas : 10 entretiens semi-directifs avec des acteurs de l’EPUB, du SPJ, de l’APRT et de communautés brésiliennes, un questionnaire auprès de 43 jeunes adultes francophones, et l’analyse de supports (site, Facebook, newsletter, Pro News)."
      ],
      [
        "Les résultats",
        "Le site web fonctionne comme une « place publique », Facebook sert à prendre position, YouTube et WhatsApp entretiennent la continuité relationnelle et la catéchèse."
      ],
      [
        "La conclusion",
        "Le numérique modifie les formes, les temporalités et les modalités du lien communautaire, mais il ne le recrée pas. Il transforme le lien, il ne peut pas faire Église."
      ],
      [
        "Encadrement",
        "Promoteur : Pascal Chabot. Le mémoire complet est disponible sur demande."
      ]
    ],
    "links": [
      [
        "IHECS",
        "https://www.ihecs.be/"
      ]
    ],
    "media": [
      [
        "L’affiche qui résume mon mémoire (cliquez pour agrandir)",
        "assets/projets/memoire/affiche-memoire.jpg",
        "large"
      ]
    ],
    "art": "assets/couvertures/memoire.jpg",
    "type": "Mémoire de master",
    "label": "PROJET SCOLAIRE",
    "size": 1.1
  },
  {
    "id": "menus-de-voyage",
    "title": "Que faire à… ?",
    "cover": [
      "Que faire",
      "à… ?"
    ],
    "author": "Menus de voyage, projet personnel",
    "cat": "Créations",
    "year": "2025",
    "c": "#2f8f4e",
    "sp": "#1f6638",
    "end": "#f5d04a",
    "ink": "#fff8e6",
    "tag": "GRAPHISME & VOYAGES",
    "note": "J’adore voyager : j’ai imaginé un carnet en forme de menus qui retrace mes voyages et les lieux à visiter.",
    "stats": [
      [
        "6",
        "Destinations"
      ],
      [
        "4 rubriques",
        "Visiter, manger, souvenir, bonus"
      ],
      [
        "Mazok",
        "Ma signature"
      ]
    ],
    "sections": [
      [
        "L’idée",
        "Transformer mes carnets de voyage en menus de restaurant : à visiter, à manger, souvenirs et bonus pour chaque destination."
      ],
      [
        "Les destinations",
        "Montréal, Sherbrooke, Boston, Porto, Lisbonne, Cascais et Sintra."
      ]
    ],
    "links": [],
    "media": [
      [
        "Montréal, Sherbrooke, Boston",
        "assets/projets/menus/menus-1.jpg"
      ],
      [
        "Porto, Lisbonne, Cascais et Sintra",
        "assets/projets/menus/menus-2.jpg"
      ]
    ],
    "type": "Projet perso",
    "art": "assets/couvertures/menus-de-voyage.jpg",
    "label": "PERSO",
    "size": 0.84
  },
  {
    "id": "photo",
    "title": "Le monde dans mon viseur",
    "cover": [
      "Le monde",
      "dans mon",
      "viseur."
    ],
    "author": "Photographie & voyages",
    "cat": "Créations",
    "year": "2021–2026",
    "c": "#2f8f4e",
    "sp": "#1f6638",
    "end": "#f5d04a",
    "ink": "#fff8e6",
    "tag": "OBSERVER, CADRER, RACONTER",
    "note": "Je photographie surtout en voyage : architecture, fêtes foraines, détails du quotidien.",
    "stats": [
      [
        "Berlin",
        "Architecture"
      ],
      [
        "Voyages",
        "Culture visuelle"
      ],
      [
        "Nature",
        "Détails"
      ]
    ],
    "sections": [
      [
        "Mon regard",
        "Composition, contrastes, lumière naturelle, architecture et scènes de voyage."
      ],
      [
        "Séries",
        "Berlin, Paris, Montréal, Boston, fêtes foraines, architecture et nature : un aperçu de ce que je partage sur mon Instagram personnel."
      ]
    ],
    "links": [],
    "media": [
      [
        "Photos prises cette année",
        "assets/projets/photo/photo-1.jpg"
      ],
      [
        "Photos prises cette année",
        "assets/projets/photo/photo-2.jpg"
      ],
      [
        "Photos prises cette année",
        "assets/projets/photo/photo-3.jpg"
      ],
      [
        "Photos prises cette année",
        "assets/projets/photo/photo-4.jpg"
      ],
      [
        "Photos prises cette année",
        "assets/projets/photo/photo-5.jpg"
      ],
      [
        "Photos prises cette année",
        "assets/projets/photo/photo-6.jpg"
      ],
      [
        "Photos prises cette année",
        "assets/projets/photo/photo-7.jpg"
      ],
      [
        "Photos prises cette année",
        "assets/projets/photo/photo-8.jpg"
      ],
      [
        "Mes voyages sur Instagram",
        "assets/projets/photo/instagram-voyages.jpg"
      ],
      [
        "Berlin, la tour de télévision",
        "assets/projets/photo/berlin-tour-tv.jpg"
      ],
      [
        "Berlin en publications",
        "assets/projets/photo/berlin-publications.jpg"
      ]
    ],
    "art": "assets/couvertures/photo.jpg",
    "type": "Photographie",
    "label": "PERSO",
    "size": 0.86
  },
  {
    "id": "outils",
    "title": "Ma boîte à outils",
    "cover": [
      "Ma boîte",
      "à outils."
    ],
    "author": "Compétences & langues",
    "cat": "À propos",
    "year": "2026",
    "c": "#e3d6fb",
    "sp": "#b4a2e8",
    "end": "#7a5ad8",
    "ink": "#251a3b",
    "tag": "FAIRE, APPRENDRE, ADAPTER",
    "note": "Ce que je sais faire, les logiciels que j’utilise et les langues que je parle.",
    "stats": [
      [
        "6",
        "langues"
      ],
      [
        "10",
        "logiciels"
      ],
      [
        "C1",
        "en anglais"
      ]
    ],
    "sections": [],
    "links": [],
    "media": [],
    "art": "assets/couvertures/outils.jpg",
    "type": "Compétences",
    "skills": [
      [
        "Compétences professionnelles",
        [
          "Relations publiques",
          "Communication digitale",
          "Stratégie de contenu",
          "Rédaction",
          "Événementiel",
          "Réseaux sociaux",
          "Photographie",
          "Montage vidéo"
        ]
      ],
      [
        "Logiciels",
        [
          "Canva",
          "Premiere Pro",
          "WordPress",
          "Excel",
          "Illustrator",
          "InDesign",
          "Photoshop",
          "Figma",
          "Word",
          "PowerPoint"
        ]
      ]
    ],
    "langs": [
      [
        "Français",
        "Natif"
      ],
      [
        "Anglais",
        "C1"
      ],
      [
        "Suédois",
        "B2"
      ],
      [
        "Néerlandais",
        "A2"
      ],
      [
        "Finnois",
        "A2"
      ],
      [
        "Espagnol",
        "A2"
      ]
    ],
    "label": "À PROPOS",
    "size": 0.86
  },
  {
    "id": "contact",
    "title": "Me contacter",
    "cover": [
      "Et si on",
      "travaillait",
      "ensemble ?"
    ],
    "author": "Contact professionnel",
    "cat": "À propos",
    "year": "2026",
    "c": "#e3d6fb",
    "sp": "#b4a2e8",
    "end": "#7a5ad8",
    "ink": "#251a3b",
    "tag": "LE PROCHAIN CHAPITRE",
    "note": "Je cherche un premier poste en communication, relations publiques ou coordination de projets, en Belgique.",
    "stats": [
      [
        "04 87 14 56 45",
        "Téléphone"
      ],
      [
        "E-mail",
        "sarahmasoch85@icloud.com"
      ],
      [
        "Disponible",
        "Belgique"
      ]
    ],
    "sections": [
      [
        "Discutons",
        "Pour une opportunité, un projet ou une rencontre professionnelle : appelez-moi au 04 87 14 56 45 ou écrivez-moi à sarahmasoch85@icloud.com."
      ]
    ],
    "links": [
      [
        "Appeler le 04 87 14 56 45",
        "tel:+32487145645"
      ],
      [
        "Écrire à sarahmasoch85@icloud.com",
        "mailto:sarahmasoch85@icloud.com"
      ],
      [
        "LinkedIn",
        "https://be.linkedin.com/in/sarah-masoch-2ba96422b"
      ]
    ],
    "media": [],
    "art": "assets/couvertures/contact.jpg",
    "type": "Contact",
    "label": "CONTACT",
    "size": 1
  }
];
