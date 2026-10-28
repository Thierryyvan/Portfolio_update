
const competences = [
    {
        icone: "bx bxl-java",
        nom: "JAVA",
        description: "Programmation Orientée Objet",
        niveau: 40
    },
    {
        icone: "devicon-csharp-plain",
        nom: "C#",
        description: "Programmation Objet, Backend",
        niveau: 40
    },
    {
        icone: "bx bxs-data",
        nom: "BASE DE DONNÉES",
        description: "MySQL, PostgreSQL, MongoDB",
        niveau: 70
    },
    {
        icone: "bx bxl-php",
        nom: "PHP, LARAVEL",
        description: "Programmation Backend",
        niveau: 45
    },
    {
        icone: "bx bxl-javascript",
        nom: "JAVASCRIPT, NODEJS",
        description: "Programmation JavaScript",
        niveau: 40
    },
    {
        icone: "bx bxl-python",
        nom: "PYTHON",
        description: "Scripting Python",
        niveau: 30
    },
    {
        icone: "bx bxl-flutter",
        nom: "FLUTTER",
        description: "Développement App Mobile",
        niveau: 20
    },
    {
        icone: "fa-solid fa-file-excel",
        nom: "VBA EXCEL",
        description: "Automatisation en VBA Excel",
        niveau: 65
    },
    {
        icone: "fa-brands fa-microsoft",
        nom: "BUREAUTIQUE",
        description: "Excel, Word, PowerPoint",
        niveau: 76
    },
    {
        icone: "bx bxl-css3",
        nom: "HTML, CSS, TAILWIND",
        description: "Stylisation de pages web",
        niveau: 60
    },
    {
        icone: "bx bxs-terminal",
        nom: "LINUX",
        description: "Système d'exploitation",
        niveau: 50
    },
    {
        icone: "fa-brands fa-git-alt",
        nom: "GIT",
        description: "Gestion de versions",
        niveau: 60
    }
];

const skillsContainer = document.getElementById("skills-items");

if (skillsContainer) {
    skillsContainer.innerHTML = competences.map((competence) => `
        <div class="skills-item">
            <div class="skill-content">
                <h3>
                    <i class="${competence.icone}" aria-hidden="true"></i>
                    ${competence.nom}
                </h3>

                <p>${competence.description}</p>

                <div
                    class="progress-bar"
                    role="progressbar"
                    aria-label="${competence.nom}"
                    aria-valuenow="${competence.niveau}"
                    aria-valuemin="0"
                    aria-valuemax="100"
                >
                    <div
                        class="progress"
                        data-width="${competence.niveau}%"
                    ></div>
                </div>
            </div>
        </div>
    `).join("");
}
