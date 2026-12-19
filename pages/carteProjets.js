const projetsData = [
    {
        titre: "Annuaire téléphonique Full Stack",
        description: "Application web de gestion d'un annuaire téléphonique développée avec React et Spring Boot. Elle permet de gérer les utilisateurs et leurs contacts à travers une API REST connectée à une base de données MySQL. Le backend intègre notamment le hachage des mots de passe avec BCrypt, des DTO pour maîtriser les données exposées, la validation des entrées et une gestion centralisée des erreurs.",
        image: "https://images.unsplash.com/photo-1553877522-43269d4ea984",
        technos: ["React", "Java", "Spring Boot", "Spring Data JPA", "MySQL", "Maven", "BCrypt"],
        date: "2026",
        savoirPlus: "https://github.com/Thierryyvan/annuaire-telephonique-fullstack",
        details: [
            "Développement d'une interface frontend avec React",
            "Conception d'une API REST avec Java et Spring Boot",
            "Gestion des utilisateurs et des contacts : création, consultation, modification et suppression",
            "Persistance des données avec Spring Data JPA et MySQL",
            "Hachage des mots de passe avec BCrypt et exclusion des mots de passe des réponses API",
            "Validation des données avec Jakarta Bean Validation",
            "Gestion centralisée des erreurs et des réponses HTTP"
        ],
        defis: [
            "Structurer les échanges entre le frontend React et l'API REST",
            "Séparer les données reçues et les données renvoyées grâce aux DTO",
            "Protéger les mots de passe stockés en base de données",
            "Contrôler les données entrantes et gérer les erreurs de manière cohérente"
        ],
        objectifs: [
            "Approfondir le développement Full Stack avec React et Spring Boot",
            "Concevoir et consommer une API REST",
            "Mettre en pratique la persistance relationnelle avec JPA et MySQL",
            "Appliquer de bonnes pratiques de validation et de protection des données"
        ]
    },

    {
        titre: "Création de jeu Bomberman multijoueurs",
        description: "Développement d'un jeu Web multijoueur inspiré de Bomberman, permettant à plusieurs joueurs de participer à une même partie depuis leurs propres machines via Internet. Le projet repose sur Node.js pour la logique serveur, HTML, CSS et JavaScript pour l'interface et le gameplay, ainsi que MongoDB pour la persistance des données. La communication en temps réel permet de synchroniser les déplacements des joueurs, les bombes, les explosions et l'état de la partie. Une page Web dédiée au scoreboard affiche les scores et les résultats des joueurs.",
        image: "https://images.unsplash.com/photo-1542751371-adc38448a05e",
        technos: ["Node.js", "JavaScript", "HTML", "CSS", "MongoDB", "Socket.IO"],
        date: "2026",
        savoirPlus: "https://github.com/Thierryyvan/bomberman-webclient2-grp2",
        details: [
            "Développement d'un jeu Bomberman accessible depuis un navigateur Web",
            "Mise en place de parties multijoueurs à distance depuis plusieurs machines",
            "Communication en temps réel avec Socket.IO pour synchroniser les actions des joueurs",
            "Gestion des déplacements, des bombes, des explosions et des collisions",
            "Utilisation de MongoDB pour stocker les joueurs, les scores et l'historique des parties",
            "Création d'une page scoreboard en HTML, CSS et JavaScript pour afficher les classements"
        ],
        defis: [
            "Synchronisation des actions et de l'état du jeu entre plusieurs clients",
            "Gestion de la communication en temps réel entre le serveur et les joueurs",
            "Détection des collisions et gestion des explosions",
            "Conception d'une architecture client-serveur fiable",
            "Modélisation des données et persistance des scores avec MongoDB",
            "Affichage dynamique des classements sur une page Web classique"
        ],
        objectifs: [
            "Maîtriser le développement Web multijoueur avec Node.js et Socket.IO",
            "Comprendre l'architecture client-serveur et les communications en temps réel",
            "Développer un gameplay interactif et synchronisé sur plusieurs machines",
            "Apprendre à utiliser MongoDB pour stocker et exploiter les données du jeu",
            "Créer une page scoreboard avec HTML, CSS et JavaScript",
            "Concevoir une application Web interactive, évolutive et accessible en ligne"
        ]
    },
    {
        titre: "Application GameStore mobile avec Flutter",
        description: "Application mobile développée avec Flutter simulant une plateforme de type GameStore. Le projet met en avant la création d'interfaces modernes et dynamiques ainsi que l'intégration de Firebase pour la gestion des données. L'application n'est pas finalisée et se concentre principalement sur la structure UI et les composants (widgets), sans intégration de jeux réels.",
        image: "https://images.unsplash.com/photo-1511512578047-dfb367046420",
        technos: ["FLUTTER", "DART", "FIREBASE"],
        date: "2026",
        savoirPlus: "",
        details: [
            "Création d'une interface mobile inspirée des plateformes de jeux",
            "Utilisation avancée des widgets Flutter",
            "Mise en place d'une navigation entre les pages",
            "Intégration de Firebase pour la structure des données"
        ],
        defis: [
            "Conception d'une UI fluide et moderne",
            "Organisation des widgets de manière modulaire",
            "Gestion de la navigation entre écrans",
            "Compréhension de l'intégration Firebase"
        ],
        objectifs: [
            "Maîtriser le développement mobile avec Flutter",
            "Construire des interfaces utilisateur performantes",
            "Découvrir l'écosystème Firebase",
            "Structurer une application mobile scalable"
        ]
    },    
    {
        titre: "Plateforme de formation en ligne type Udemy",
        description: "Application web développée avec Laravel permettant de proposer une plateforme de formation en ligne similaire à Udemy. Les utilisateurs peuvent parcourir des cours, s'inscrire à des formations et effectuer des paiements via Mobile Money. Le projet exploite Livewire pour des interactions fluides sans rechargement de page.",
        image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3",
        technos: ["PHP", "LARAVEL", "SQL", "LIVEWIRE"],
        date: "2026",
        savoirPlus: "",
        details: [
            "Création d'une plateforme de gestion de cours en ligne",
            "Système d'inscription et connexion utilisateur",
            "Intégration d'un système de paiement Mobile Money",
            "Affichage dynamique des contenus avec Livewire",
            "Gestion des cours, chapitres et utilisateurs en base de données"
        ],
        defis: [
            "Structuration d'une application complexe avec Laravel",
            "Gestion des transactions et sécurisation des paiements",
            "Gestion des relations en base de données (cours, utilisateurs, contenus)",
            "Mise en place d'interactions dynamiques avec Livewire"
        ],
        objectifs: [
            "Développer une application web complète et monétisable",
            "Maîtriser Laravel et ses fonctionnalités avancées",
            "Implémenter un système de paiement intégré",
            "Créer une expérience utilisateur fluide et professionnelle"
        ]
    },
    {
        titre: "Application de messagerie instantanée en Java",
        description: "Application de chat développée en Java inspirée des plateformes de messagerie modernes. Elle permet aux utilisateurs de communiquer en temps réel, de créer des groupes de discussion et d'échanger des fichiers. Le projet met l'accent sur la gestion des communications réseau et l'organisation du code.",
        image: "https://images.unsplash.com/photo-1525182008055-f88b95ff7980",
        technos: ["JAVA", "SOCKETS", "SQL"],
        date: "2026",
        savoirPlus: "https://github.com/Thierryyvan/DCISSChatService",
        details: [
            "Mise en place d'un système de messagerie en temps réel",
            "Communication entre utilisateurs via sockets",
            "Création et gestion de groupes de discussion",
            "Envoi et réception de fichiers"
        ],
        defis: [
            "Gestion des connexions réseau simultanées",
            "Synchronisation des messages en temps réel",
            "Implémentation du transfert de fichiers",
            "Gestion des utilisateurs et des groupes"
        ],
        objectifs: [
            "Comprendre les communications réseau en Java",
            "Créer un système de messagerie fonctionnel",
            "Gérer des interactions multi-utilisateurs",
            "Structurer une application client-serveur"
        ]
    },
    {
        titre: "Création d'un site de planification de voyages",
        description: "Application web complète permettant aux utilisateurs de planifier leurs voyages en ligne. Elle intègre un système d'authentification sécurisé (inscription/connexion) ainsi qu'un tableau de bord personnalisé où chaque utilisateur peut créer, organiser et suivre ses itinéraires de voyage.",
        image: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fHBocHxlbnwwfHwwfHx8MA%3D%3D",
        technos: ["PHP", "LARAVEL", "SQL"],
        date: "2026",
        savoirPlus: "https://github.com/Thierryyvan/Trip-Planning",
        details: [
            "Conception du design responsive de la page vitrine",
            "Système d'inscription et connexion sécurisé",
            "Gestion des sessions utilisateur en PHP",
            "Base de données MySQL pour les comptes"
        ],
        defis: [
            "Sécurisation des formulaires contre les injections SQL",
            "Gestion des sessions et cookies",
            "Compatibilité mobile"
        ],
        objectifs: [
            "Créer une interface professionnelle et responsive",
            "Mettre en place une authentification sécurisée",
            "Connecter le front-end au back-end PHP"
        ]
    },
    {
        titre: "Création de jeu de Bataille Navale multijoueurs",
        description: "Développement d’un jeu de Bataille Navale en Java permettant de jouer contre un autre joueur ou contre une intelligence artificielle. Le jeu intègre la gestion du placement des navires, des tirs, des tours de jeu et de la détection des navires coulés. Un système de difficulté permet d’affronter l’IA selon trois niveaux : facile, intermédiaire et difficile, avec un comportement et une stratégie adaptés à chaque niveau. Le projet met ainsi en œuvre la programmation orientée objet, la gestion des interactions entre joueurs et l’implémentation d’une logique décisionnelle pour l’intelligence artificielle.",
        image: "https://images.unsplash.com/photo-1610563166150-b34df4f3bcd6?ixlib=rb-4.1.0&auto=format&fit=crop&q=80&w=1076",
        technos: ["JAVA", "IA"],
        date: "2026",
        savoirPlus: "https://github.com/Thierryyvan/BatailleNavale",
        details: [
            "Développement de la logique du jeu en Java",
            "Implémentation des règles de placement des bateaux",
            "Gestion des tours de jeu joueur vs ordinateur",
            "Interface graphique avec affichage de la grille"
        ],
        defis: [
            "Algorithme de tir intelligent pour l'IA",
            "Gestion des collisions entre bateaux",
            "Synchronisation de l'état du jeu"
        ],
        objectifs: [
            "Maîtriser la programmation orientée objet en Java",
            "Implémenter une IA basique",
            "Produire un jeu jouable et stable"
        ]
    },    
    {
        titre: "Calculatrice hexadécimale et convertisseurs de distance",
        description: "Application web développée en JavaScript permettant d'effectuer des calculs en base hexadécimale ainsi que des conversions de distances (km, m, cm, etc.). Le projet est structuré selon le modèle MVC et exploite la programmation orientée objet pour une meilleure organisation du code.",
        image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&auto=format&fit=crop&q=60",
        technos: ["JAVASCRIPT", "HTML", "CSS"],
        date: "2026",
        savoirPlus: "",
        details: [
            "Implémentation d'une calculatrice en base hexadécimale",
            "Création de convertisseurs de distance (km, m, cm, mm)",
            "Organisation du code selon l'architecture MVC",
            "Utilisation de classes JavaScript (POO)"
        ],
        defis: [
            "Gestion des conversions entre bases numériques",
            "Séparation claire entre modèle, vue et contrôleur",
            "Manipulation du DOM dynamique",
            "Structuration du code en programmation orientée objet"
        ],
        objectifs: [
            "Appliquer le modèle MVC en JavaScript",
            "Comprendre et utiliser la programmation orientée objet",
            "Créer une interface simple et intuitive",
            "Implémenter des fonctionnalités mathématiques fiables"
        ]
    },    
    {
        titre: "Application web de prédiction de demande pour restauration rapide",
        description: "Application web développée en HTML, CSS et Python permettant de prédire la demande client dans le secteur de la restauration rapide grâce à un modèle d'intelligence artificielle. Elle aide à anticiper les pics d'activité et à optimiser la gestion des ressources.",
        image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836",
        technos: ["HTML", "CSS", "PYTHON", "IA"],
        date: "2025",
        savoirPlus: "",
        details: [
            "Création d'une interface web pour visualiser les prévisions",
            "Développement d'un modèle de prédiction en Python",
            "Analyse de données historiques de fréquentation",
            "Affichage des tendances et des pics de demande"
        ],
        defis: [
            "Collecte et préparation des données",
            "Choix et entraînement du modèle d'intelligence artificielle",
            "Interprétation des résultats",
            "Connexion entre le front-end et le modèle Python"
        ],
        objectifs: [
            "Découvrir les bases du machine learning",
            "Créer une application utile pour un cas réel",
            "Exploiter les données pour la prise de décision",
            "Développer une interface claire et informative"
        ]
    },    

,
];

function creerCarteProjet(projet, index) {
    const technosHTML = projet.technos
        .map(techno => `<span class="techno-tag">${techno}</span>`)
        .join("");

    return `
        <article class="projet-item">
            <div class="projet-image-wrapper">
                <img src="${projet.image}" alt="${projet.titre}" loading="lazy">
                <span class="projet-date">${projet.date}</span>
            </div>
            <div class="projet-body">
                <h3>${projet.titre}</h3>
                <p>${projet.description}</p>
                <div class="technos">${technosHTML}</div>
            </div>
            <div class="projet-footer">
                <button class="btn" onclick="ouvrirProjet(${index})">En savoir plus →</button>
            </div>
        </article>
    `;
}

function ouvrirProjet(index) {
    localStorage.setItem("projetActif", JSON.stringify(projetsData[index]));
    window.location.href = `pages/details-projets.html?id=${index}`;
}

function afficherProjets() {
    const container = document.querySelector(".projets-container");
    if (!container) return;

    container.innerHTML = projetsData
        .map((projet, index) => creerCarteProjet(projet, index))
        .join("");
}

document.addEventListener("DOMContentLoaded", afficherProjets);