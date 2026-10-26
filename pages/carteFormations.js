const formations = [
    {
        titre: "Master Mathématiques et Informatique Appliquées aux Sciences Humaines et Sociales",
        etablissement: "Université Grenoble Alpes",
        lieu: "Grenoble, France",
        dateDebut: "Septembre 2025",
        dateFin: "Juillet 2027",
        diplome: "Master"
    },
    {
        titre: "Licence 3 Administration Économique et Sociale",
        etablissement: "Université Rennes 2",
        lieu: "Campus Mazier, Saint-Brieuc, France",
        dateDebut: "Septembre 2024",
        dateFin: "Juin 2025",
        diplome: "Licence 3"
    },
    {
        titre: "Licence Commerce et Administration des Entreprises parcours Assurance",
        etablissement: "Institut National Polytechnique Houphouët Boigny",
        lieu: "Yamoussoukro, Côte d'Ivoire",
        dateDebut: "Septembre 2021",
        dateFin: "Juin 2024",
        diplome: "Licence",
        specialite: "Assurance et Gestion des Risques"
    },
    {
        titre: "Baccalauréat Littéraire",
        etablissement: "Lycée Martin Luther King",
        lieu: "Bouaké, Côte d'Ivoire",
        dateDebut: "Septembre 2018",
        dateFin: "Juillet 2021",
        diplome: "Baccalauréat"
    }
];


const formationsContainer = document.getElementById("formations-container");

formationsContainer.innerHTML = formations.map((formation) => `
    <div class="timeline-item">
        <div class="timeline-dot"></div>

        <div class="timeline-date">
            ${formation.dateDebut} - ${formation.dateFin}
        </div>

        <div class="timeline-content">
            <h3>${formation.titre}</h3>
            <p>
                ${formation.etablissement}, ${formation.lieu}
            </p>
        </div>
    </div>
`).join("");