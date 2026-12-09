# Portfolio — Thierry Yvan

[Français](#français) · [English](#english)

---

## Français

### À propos

Bienvenue sur mon portfolio personnel. Je suis étudiant en **Master 1 MIASHS (Mathématiques et Informatique Appliquées aux Sciences Humaines et Sociales) à l’Université Grenoble Alpes**. Je m’intéresse au développement logiciel et web, à l’analyse de données et à la conception d’applications utiles.

Ce site présente mon parcours, mes compétences, mes expériences et quelques projets réalisés dans le cadre de mes études ou à titre personnel.

### Contenu du portfolio

- **Accueil** : présentation et liens professionnels.
- **Formations** : parcours universitaire.
- **Compétences** : langages, outils et technologies pratiqués.
- **Expériences** : expériences professionnelles et associatives.
- **Projets** : aperçu de réalisations personnelles, universitaires et professionnelles.
- **Contact** : formulaire pour me joindre.

### Technologies

| Technologie | Utilisation |
| --- | --- |
| HTML5 | Structure des pages |
| CSS3 | Mise en page, styles et adaptation aux écrans |
| JavaScript | Interactions et affichage dynamique des contenus |
| Node.js / Express | Serveur et endpoint de traitement des messages |
| Nodemailer | Envoi d’e-mails côté serveur |
| EmailJS | Intégration du formulaire de contact dans l’interface |

Le dépôt contient une intégration EmailJS côté interface ainsi qu’un serveur Express/Nodemailer. Les paramètres sensibles du serveur doivent être fournis par variables d’environnement et ne doivent jamais être publiés dans le dépôt.

### Structure du projet

```text
.
├── index.html
├── styles/
│   └── style.css
├── scripts/
│   └── script.js
├── pages/
│   ├── carteCompetences.js
│   ├── carteExperiences.js
│   ├── carteFormations.js
│   ├── carteInterets.js
│   ├── carteProjets.js
│   └── details-projets.html
├── backend/
│   └── server.cjs
├── images/
└── favicon/
```

### Lancer le portfolio

Le portfolio étant principalement composé de fichiers statiques, vous pouvez ouvrir `index.html` dans un navigateur ou utiliser un serveur web local pour le tester.

Le dossier `backend/` contient une implémentation Express/Nodemailer. Pour l’utiliser, configurez les variables d’environnement nécessaires (`EMAIL` et `EMAIL_PASSWORD`) dans un fichier local `.env`, qui ne doit pas être ajouté à Git. Les dépendances Node.js doivent être installées dans votre environnement.

### Me contacter

- **GitHub** : [@Thierryyvan](https://github.com/Thierryyvan)
- **LinkedIn** : [Profil LinkedIn](https://www.linkedin.com/in/thierry-yvan-kon%C3%A9-846428263/)

---

## English

### About

Welcome to my personal portfolio. I am a **first-year Master’s student in MIASHS (Applied Mathematics and Computer Science for Humanities and Social Sciences) at Université Grenoble Alpes, France**. My interests include software and web development, data analysis, and building useful applications.

This website showcases my academic background, skills, professional experience, and selected projects developed during my studies or in my own time.

### Portfolio sections

- **Home**: introduction and professional links.
- **Education**: academic background.
- **Skills**: programming languages, tools, and technologies.
- **Experience**: professional and extracurricular experience.
- **Projects**: selected personal, academic, and professional work.
- **Contact**: a form to get in touch.

### Technologies

| Technology | Purpose |
| --- | --- |
| HTML5 | Page structure |
| CSS3 | Layout, styling, and responsive presentation |
| JavaScript | Interactivity and dynamic content rendering |
| Node.js / Express | Server and message-processing endpoint |
| Nodemailer | Server-side email delivery |
| EmailJS | Contact form integration in the frontend |

The repository includes an EmailJS integration in the frontend and an Express/Nodemailer server implementation. Server credentials must be provided through environment variables and must never be committed to the repository.

### Run locally

The portfolio is primarily made of static files. Open `index.html` in a browser or serve the project with a local web server.

The `backend/` directory contains an Express/Nodemailer implementation. To use it, provide the required environment variables (`EMAIL` and `EMAIL_PASSWORD`) in a local `.env` file and keep that file out of Git. Install the Node.js dependencies in your environment.

### Contact

- **GitHub**: [@Thierryyvan](https://github.com/Thierryyvan)
- **LinkedIn**: [LinkedIn profile](https://www.linkedin.com/in/thierry-yvan-kon%C3%A9-846428263/)

---

*This portfolio is a work in progress and will evolve as I build and publish new projects.*
