export type ArticleCategory =
  | 'Relaxation & Détente'
  | 'Thérapeutique & Dos'
  | 'Rituels Marocains'
  | 'Maternité & Récupération';

export interface ArticleSection {
  heading: string;
  paragraphs: string[];
}

export interface MassageArticle {
  id: string;
  number: string;
  slug: string;
  title: string;
  subtitle: string;
  category: ArticleCategory;
  neighborhood: string;
  duration: string;
  priceIndicatif: string;
  readTime: string;
  publishedDate: string;
  excerpt: string;
  highlights: string[];
  sections: ArticleSection[];
  seoKeywords: string[];
  whatsappPrefill: string;
  imagePath?: string;
  imageAlt?: string;
  botanicalPlate?: 'gauthier' | 'bourgogne' | 'valfleuri' | 'belvedere' | 'domicile';
}

export const WHATSAPP_NUMBER = '212700170411';
export const WHATSAPP_DISPLAY = '+212 700 17 04 11';

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const MASSAGE_ARTICLES: MassageArticle[] = [
  {
    id: 'art-01',
    number: '01',
    slug: 'massage-relaxant-huile-argan-bio-maarif-racine',
    title: 'Massage Relaxant à l’Huile d’Argan Bio au Cœur de Maârif & Racine',
    subtitle: 'Une parenthèse de douceur 100 % féminine pour dénouer le stress casablancais.',
    category: 'Relaxation & Détente',
    neighborhood: 'Maârif & Racine',
    duration: '60 min ou 90 min',
    priceIndicatif: 'Sur demande via WhatsApp',
    readTime: '4 min de lecture',
    publishedDate: 'Décembre 2026',
    excerpt:
      'Entre le rythme intense du boulevard Zerktouni et les journées chargées à Maârif, ce soin enveloppant à l’huile d’argan tiède restaure le calme nerveux et nourrit la peau en profondeur.',
    highlights: [
      'Huile d’argan cosmétique première pression à froid',
      'Cadre calme et strictement réservé aux femmes',
      'Pressions lentes adaptées à votre sensibilité'
    ],
    sections: [
      {
        heading: 'Pourquoi choisir le massage à l’argan à Casablanca ?',
        paragraphs: [
          'À Maârif comme à Racine, les journées s’enchaînent entre circulation dense, responsabilités professionnelles et vie familiale. Le massage relaxant Morih a été conçu pour offrir aux femmes de Casablanca un refuge immédiat, loin du bruit urbain.',
          'Chauffée délicatement au bain-marie, notre huile d’argan pure du Souss glisse sur l’épiderme avec des manœuvres longues et fluides. Riche en vitamine E et en acides gras essentiels, elle assouplit les tissus tout en apaisant le système nerveux.'
        ]
      },
      {
        heading: 'Déroulement de votre séance féminine',
        paragraphs: [
          'Chaque rendez-vous débute par un échange discret afin de cibler vos zones de fatigue : nuque, bas du dos ou jambes lourdes. L’installation se fait sur linge en coton biologique chauffé, dans une atmosphère tamisée à la fleur d’oranger.',
          'À l’issue de la séance, un temps de retour au calme avec une tisane de verveine marocaine prolonge les bienfaits de la relaxation.'
        ]
      }
    ],
    seoKeywords: ['massage Maârif femme', 'massage huile argan Casablanca', 'Massage Morih'],
    whatsappPrefill:
      'Bonjour Massage Morih, je souhaite réserver ou avoir les tarifs pour l’annonce 01 : Massage Relaxant à l’Huile d’Argan Bio (Maârif & Racine).',
    imagePath: '/src/assets/images/article_argan_relax_1797548316222.jpg',
    imageAlt: 'Flacon ambré d’huile d’argan bio marocaine et serviettes en coton sur pierre de travertin chez Massage Morih Casablanca'
  },
  {
    id: 'art-02',
    number: '02',
    slug: 'soin-dos-nuque-epaules-femmes-actives-cfc-casablanca',
    title: 'Soin Ciblé Dos, Nuque & Épaules pour Femmes Actives à Casablanca Finance City',
    subtitle: 'Libérer les tensions posturales liées au bureau et à la conduite quotidienne.',
    category: 'Thérapeutique & Dos',
    neighborhood: 'Casablanca Finance City & Anfa',
    duration: '45 min ou 60 min',
    priceIndicatif: 'Sur demande via WhatsApp',
    readTime: '3 min de lecture',
    publishedDate: 'Décembre 2026',
    excerpt:
      'Annonce dédiée aux cadres, entrepreneures et étudiantes de Casablanca souffrant de raideurs cervicales, trapèzes noués et fatigue lombaire après de longues heures sur écran.',
    highlights: [
      'Décontraction profonde des trapèzes et omoplates',
      'Étirements doux de la colonne cervicale',
      'Créneaux flexibles en fin de journée'
    ],
    sections: [
      {
        heading: 'Soulager les nœuds musculaires sans brutalité',
        paragraphs: [
          'Les tensions accumulées face à l’ordinateur ou dans les embouteillages de Casablanca se concentrent presque toujours sur le haut du dos et la base du crâne. Notre protocole cible ces points gâchettes avec précision, sans jamais provoquer de douleur excessive.',
          'Par des pétrissages lents, des pressions digitales maîtrisées et un travail respiratoire synchronisé, les fibres musculaires retrouvent leur élasticité naturelle dès la première séance.'
        ]
      },
      {
        heading: 'Un suivi régulier pour préserver votre posture',
        paragraphs: [
          'Ce soin s’adresse uniquement aux femmes souhaitant prévenir les migraines de tension et retrouver un sommeil réparateur. Plusieurs clientes des quartiers Anfa et CFC l’adoptent en rituel bimensuel.'
        ]
      }
    ],
    seoKeywords: ['massage dos Casablanca femme', 'massage CFC Casablanca', 'soulager nuque Casablanca'],
    whatsappPrefill:
      'Bonjour Massage Morih, je suis intéressée par l’annonce 02 : Soin Ciblé Dos, Nuque & Épaules pour Femmes Actives à Casablanca.',
    imagePath: '/src/assets/images/article_hot_stones_1797548317882.jpg',
    imageAlt: 'Pierres chaudes volcaniques et feuilles d’eucalyptus sur plateau de cèdre pour massage du dos à Casablanca'
  },
  {
    id: 'art-03',
    number: '03',
    slug: 'massage-pierres-chaudes-volcaniques-anfa-casablanca',
    title: 'Massage aux Pierres Chaudes Volcaniques : Détente Profonde à Anfa',
    subtitle: 'La chaleur minérale au service d’un lâcher-prise musculaire et émotionnel total.',
    category: 'Relaxation & Détente',
    neighborhood: 'Anfa & Triangle d’Or',
    duration: '75 min',
    priceIndicatif: 'Sur demande via WhatsApp',
    readTime: '4 min de lecture',
    publishedDate: 'Décembre 2026',
    excerpt:
      'Découvrez notre annonce phare de saison à Anfa : des galets de basalte poli chauffés à température idéale qui diffusent une chaleur apaisante jusqu’au cœur des muscles fatigués.',
    highlights: [
      'Basalte volcanique lisse maintenu à 50 °C contrôlés',
      'Synergie d’huile de sésame et bois de cèdre de l’Atlas',
      'Idéal contre la fatigue hivernale et l’insomnie'
    ],
    sections: [
      {
        heading: 'L’alliance de la thermothérapie et du toucher féminin',
        paragraphs: [
          'Lorsque la fraîcheur atlantique s’installe sur la corniche d’Anfa, le corps réclame une chaleur enveloppante. La thermothérapie par pierres chaudes dilate les vaisseaux superficiels, améliore l’oxygénation cellulaire et invite l’esprit à ralentir.',
          'Les pierres glissent le long des méridiens dorsaux puis reposent délicatement sur des points clés pendant que la praticienne travaille en douceur les membres et le cuir chevelu.'
        ]
      },
      {
        heading: 'Hygiène irréprochable et intimité préservée',
        paragraphs: [
          'Chaque pierre est stérilisée entre chaque cliente et le linge est renouvelé intégralement. Chez Massage Morih, vous profitez de ce rituel dans une confidentialité absolue, exclusivement entre femmes.'
        ]
      }
    ],
    seoKeywords: ['massage pierres chaudes Casablanca', 'spa femme Anfa', 'massage détente Casablanca'],
    whatsappPrefill:
      'Bonjour Massage Morih, je voudrais réserver l’annonce 03 : Massage aux Pierres Chaudes Volcaniques à Anfa.',
    imagePath: '/src/assets/images/article_neroli_aroma_1797548317076.jpg',
    imageAlt: 'Bols en céramique artisanale et huile de néroli marocain entourés de fleurs d’oranger chez Massage Morih'
  },
  {
    id: 'art-04',
    number: '04',
    slug: 'massage-prenatal-futurs-mamans-californie-oasis-casablanca',
    title: 'Massage Prénatal Doux pour Futures Mamans à Californie & Oasis',
    subtitle: 'Un cocon sécurisant dès le 2e trimestre pour alléger le dos et les jambes.',
    category: 'Maternité & Récupération',
    neighborhood: 'Californie & Oasis',
    duration: '60 min',
    priceIndicatif: 'Sur demande via WhatsApp',
    readTime: '5 min de lecture',
    publishedDate: 'Décembre 2026',
    excerpt:
      'Annonce spécialement pensée pour les femmes enceintes à Casablanca : installation latérale ergonomique sur coussins moelleux, gestes lents sans huiles essentielles contre-indiquées.',
    highlights: [
      'Adapté à partir du 4e mois de grossesse',
      'Huile végétale pure d’amande douce sans parfum agressif',
      'Soulagement du bassin, des lombaires et de la rétention d’eau'
    ],
    sections: [
      {
        heading: 'Accompagner les transformations du corps avec bienveillance',
        paragraphs: [
          'La grossesse transforme l’équilibre postural de la future maman et sollicite intensément la zone lombaire ainsi que le retour veineux. Notre massage prénatal à Californie et Oasis s’adapte à chaque semaine de votre maternité.',
          'Installée confortablement sur le côté grâce à des traversins dédiés, vous bénéficiez de manœuvres douces et rassurantes qui apaisent les tensions ligamentaires et favorisent un lien serein avec bébé.'
        ]
      },
      {
        heading: 'Précautions et accueil sur mesure',
        paragraphs: [
          'Avant toute séance prénatale, nous vérifions ensemble l’absence de contre-indication médicale. Nos huiles 100 % naturelles et vierges respectent pleinement la sensibilité olfactive et cutanée des femmes enceintes.'
        ]
      }
    ],
    seoKeywords: ['massage prénatal Casablanca', 'massage femme enceinte Casablanca', 'massage Oasis Californie'],
    whatsappPrefill:
      'Bonjour Massage Morih, je souhaite des informations sur l’annonce 04 : Massage Prénatal Doux pour Futures Mamans à Casablanca.',
    imagePath: '/src/assets/images/article_prenatal_gentle_1797548319110.jpg',
    imageAlt: 'Coin détente lumineux avec coussins en coton biologique et tisane chaude pour massage prénatal à Casablanca'
  },
  {
    id: 'art-05',
    number: '05',
    slug: 'reflexologie-plantaire-bain-rose-damas-ain-diab-casablanca',
    title: 'Rituel Réflexologie Plantaire & Bain aux Pétales de Rose à Ain Diab',
    subtitle: 'Retrouver la légèreté des jambes face à l’air marin de la corniche.',
    category: 'Rituels Marocains',
    neighborhood: 'Ain Diab & Corniche',
    duration: '50 min',
    priceIndicatif: 'Sur demande via WhatsApp',
    readTime: '4 min de lecture',
    publishedDate: 'Décembre 2026',
    excerpt:
      'Commencez par un bain de pieds tiède aux pétales de rose de Dadès dans une bassine en cuivre martelé, suivi d’une réflexologie précise pour rééquilibrer toute votre énergie.',
    highlights: [
      'Bain de pieds tiède aux pétales de rose et sel de l’Atlas',
      'Stimulation des zones réflexes plantaires et mollets',
      'Sensation immédiate de fraîcheur et de légèreté'
    ],
    sections: [
      {
        heading: 'Le pouvoir insoupçonné des pieds sur tout le bien-être',
        paragraphs: [
          'Nos pieds supportent le poids de chaque journée et abritent des milliers de terminaisons nerveuses reliées à l’ensemble des organes. En stimulant les zones réflexes avec justesse, la réflexologie plantaire aide à réguler la digestion, le sommeil et la vitalité générale.',
          'Le soin s’étend ensuite aux chevilles et aux mollets avec un baume fondant au karité et à l’eau de rose, idéal après une marche sur la corniche d’Ain Diab ou une journée en talons.'
        ]
      }
    ],
    seoKeywords: ['réflexologie plantaire Casablanca', 'massage pieds femme Ain Diab', 'rituel rose Dadès'],
    whatsappPrefill:
      'Bonjour Massage Morih, je désire réserver l’annonce 05 : Rituel Réflexologie Plantaire & Bain aux Pétales de Rose à Ain Diab.',
    imagePath: '/src/assets/images/article_reflexology_botanical_1797548317669.jpg',
    imageAlt: 'Bassine traditionnelle en cuivre martelé remplie d’eau tiède et pétales de rose pour réflexologie à Casablanca'
  },
  {
    id: 'art-06',
    number: '06',
    slug: 'aromatherapie-neroli-fleur-oranger-gauthier-casablanca',
    title: 'Aromathérapie Néroli & Fleur d’Oranger au Cœur de Gauthier',
    subtitle: 'Un voyage olfactif et sensoriel pour apaiser l’anxiété et éclaircir l’esprit.',
    category: 'Rituels Marocains',
    neighborhood: 'Gauthier & Boulevard d’Anfa',
    duration: '60 min',
    priceIndicatif: 'Sur demande via WhatsApp',
    readTime: '4 min de lecture',
    publishedDate: 'Décembre 2026',
    excerpt:
      'L’essence précieuse de fleur d’oranger distillée au Maroc rencontre des gestes lents et respiratoires pour calmer la charge mentale des femmes actives de Gauthier.',
    highlights: [
      'Synergie aromatique exclusive au néroli pur du Maroc',
      'Travail doux du plexus solaire, visage et cuir chevelu',
      'Effet anti-stress immédiat et peau satinée'
    ],
    sections: [
      {
        heading: 'La noblesse du néroli dans la tradition marocaine',
        paragraphs: [
          'Reconnu depuis des siècles pour ses propriétés calmantes exceptionnelles, le néroli (fleur d’oranger amère) agit directement sur le système limbique. Dès les premières inspirations profondes guidées par votre praticienne, le rythme cardiaque ralentit.',
          'Au-delà du corps, cette annonce inclut un effleurage apaisant du visage et des tempes qui décrispe les traits et redonne de l’éclat au teint.'
        ]
      }
    ],
    seoKeywords: ['aromathérapie Casablanca femme', 'massage Gauthier Casablanca', 'massage fleur oranger'],
    whatsappPrefill:
      'Bonjour Massage Morih, je souhaite réserver l’annonce 06 : Aromathérapie Néroli & Fleur d’Oranger à Gauthier.',
    botanicalPlate: 'gauthier'
  },
  {
    id: 'art-07',
    number: '07',
    slug: 'drainage-lymphatique-esthetique-bien-etre-bourgogne-casablanca',
    title: 'Drainage Lymphatique Doux & Remodelage Bien-Être à Bourgogne',
    subtitle: 'Relancer la circulation, dégonfler la silhouette et retrouver un confort léger.',
    category: 'Maternité & Récupération',
    neighborhood: 'Bourgogne & Phare El Hank',
    duration: '60 min',
    priceIndicatif: 'Sur demande via WhatsApp',
    readTime: '5 min de lecture',
    publishedDate: 'Décembre 2026',
    excerpt:
      'Une méthode manuelle rythmée et indolore très demandée par les Casablancaises souhaitant lutter contre la rétention d’eau, les ballonnements et la sensation de jambes lourdes.',
    highlights: [
      'Manœuvres manuelles précises sans machines agressives',
      'Stimulation de la lymphe et détoxification naturelle',
      'Résultat visible de légèreté dès la sortie de séance'
    ],
    sections: [
      {
        heading: 'Un drainage respectueux de votre physiologie féminine',
        paragraphs: [
          'Contrairement aux techniques brutales qui laissent des bleus, le drainage lymphatique pratiqué chez Massage Morih respecte la délicatesse des vaisseaux lymphatiques situés juste sous la peau.',
          'Par des pressions circulaires rythmées en direction des ganglions, le corps élimine plus facilement les toxines accumulées, diminue les œdèmes des chevilles et affine harmonieusement le galbe des jambes et du ventre.'
        ]
      }
    ],
    seoKeywords: ['drainage lymphatique Casablanca femme', 'massage Bourgogne Casablanca', 'jambes lourdes Casablanca'],
    whatsappPrefill:
      'Bonjour Massage Morih, je souhaite prendre rendez-vous pour l’annonce 07 : Drainage Lymphatique Doux à Bourgogne.',
    botanicalPlate: 'bourgogne'
  },
  {
    id: 'art-08',
    number: '08',
    slug: 'massage-suedois-recuperation-sportive-femme-val-fleuri',
    title: 'Massage Suédois & Récupération Sportive Féminine à Val Fleuri',
    subtitle: 'Pour les adeptes de pilates, fitness et course sur la corniche de Casablanca.',
    category: 'Thérapeutique & Dos',
    neighborhood: 'Val Fleuri & Riviera',
    duration: '60 min ou 75 min',
    priceIndicatif: 'Sur demande via WhatsApp',
    readTime: '4 min de lecture',
    publishedDate: 'Décembre 2026',
    excerpt:
      'Après vos entraînements de salle, yoga dynamique ou running, offrez à vos muscles un soin suédois tonique mais fluide pour limiter les courbatures et optimiser la souplesse.',
    highlights: [
      'Pétrissage profond des quadriceps, ischio-jambiers et dos',
      'Huile de camphre doux et romarin officinal bio',
      'Prévention des contractures post-effort'
    ],
    sections: [
      {
        heading: 'Accompagner le corps des femmes actives et sportives',
        paragraphs: [
          'De plus en plus de femmes à Casablanca pratiquent le pilates reformer, la musculation ou la course à pied. Pour progresser sans blessure, la récupération musculaire est aussi essentielle que l’entraînement lui-même.',
          'Le massage suédois combine frictions toniques, percussions douces et drainages musculaires afin d’évacuer l’acide lactique et redonner toute leur amplitude à vos articulations.'
        ]
      }
    ],
    seoKeywords: ['massage sportif femme Casablanca', 'massage suédois Val Fleuri', 'récupération fitness Casablanca'],
    whatsappPrefill:
      'Bonjour Massage Morih, je souhaite réserver l’annonce 08 : Massage Suédois & Récupération Sportive à Val Fleuri.',
    botanicalPlate: 'valfleuri'
  },
  {
    id: 'art-09',
    number: '09',
    slug: 'rituel-oriental-ghassoul-miel-amande-belvedere-palmier',
    title: 'Rituel Oriental Doux au Miel, Amande & Beurre de Karité à Palmier & Belvédère',
    subtitle: 'Soin nourrissant inspiration traditionnelle pour sublimer peau et détente.',
    category: 'Rituels Marocains',
    neighborhood: 'Palmier & Belvédère',
    duration: '75 min',
    priceIndicatif: 'Sur demande via WhatsApp',
    readTime: '4 min de lecture',
    publishedDate: 'Décembre 2026',
    excerpt:
      'Inspiré des secrets de beauté des riads marocains, ce rituel féminin associe modelage oriental enveloppant et baume fondant au karité parfumé à l’amande douce.',
    highlights: [
      'Texture onctueuse nourrissante spéciale peaux sèches',
      'Gestuelle ample et rythmée des traditions orientales',
      'Moment idéal avant un événement ou mariage'
    ],
    sections: [
      {
        heading: 'Un héritage de soin féminin revisité avec raffinement',
        paragraphs: [
          'Conçu pour les femmes recherchant à la fois un profond délassement physique et une mise en beauté satinée de la peau, ce rituel puise dans les ingrédients nobles de notre patrimoine marocain.',
          'La chaleur des mains expertes fait fondre lentement le beurre végétal enrichi, laissant la peau souple, lumineuse et délicatement parfumée sans effet gras.'
        ]
      }
    ],
    seoKeywords: ['massage oriental Casablanca femme', 'massage Palmier Casablanca', 'rituel beauté Maroc'],
    whatsappPrefill:
      'Bonjour Massage Morih, je veux découvrir l’annonce 09 : Rituel Oriental Doux à Palmier & Belvédère.',
    botanicalPlate: 'belvedere'
  },
  {
    id: 'art-10',
    number: '10',
    slug: 'massage-a-domicile-femme-uniquement-tout-casablanca',
    title: 'Massage Privé à Domicile Partout à Casablanca — Service 100 % Femmes',
    subtitle: 'Votre sanctuaire de bien-être s’installe chez vous avec table professionnelle et huiles bio.',
    category: 'Relaxation & Détente',
    neighborhood: 'Tout Casablanca (À domicile)',
    duration: '60 min ou 90 min',
    priceIndicatif: 'Sur demande via WhatsApp',
    readTime: '4 min de lecture',
    publishedDate: 'Décembre 2026',
    excerpt:
      'Pas envie de reprendre la voiture après votre massage ? Massage Morih se déplace directement à votre domicile ou hôtel à Casablanca avec table confortable, draps propres et bougies.',
    highlights: [
      'Déplacement féminin sécurisé dans tous les quartiers',
      'Matériel complet fourni : table ergonomique, linge, huiles bio',
      'Prolongez immédiatement votre détente chez vous'
    ],
    sections: [
      {
        heading: 'Le luxe de rester dans votre cocon après la séance',
        paragraphs: [
          'Le véritable secret d’un massage réussi est de ne pas casser la bulle de sérénité en affrontant les boulevards casablancais juste après le soin. Avec notre service à domicile réservé exclusivement aux femmes, vous passez directement de la table de massage à votre salon ou votre lit.',
          'Votre praticienne arrive ponctuellement avec sa table professionnelle pliable, un jeu complet de serviettes fraîches, des huiles végétales bio et une ambiance sonore apaisante.'
        ]
      },
      {
        heading: 'Comment réserver votre créneau à domicile sur WhatsApp ?',
        paragraphs: [
          'Envoyez simplement votre quartier à Casablanca, le type de soin souhaité et vos disponibilités au +212 700 17 04 11. Nous confirmons votre rendez-vous rapidement en toute discrétion.'
        ]
      }
    ],
    seoKeywords: ['massage à domicile Casablanca femme', 'massage femme chez soi Casablanca', 'Massage Morih WhatsApp'],
    whatsappPrefill:
      'Bonjour Massage Morih, je souhaite réserver l’annonce 10 : Massage Privé à Domicile pour Femme à Casablanca.',
    botanicalPlate: 'domicile'
  }
];
