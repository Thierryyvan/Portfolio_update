
const experiencesProfessionnelles = [
    {
        date: "Novembre 2024 - Mai 2025",
        entreprise: "ENTREPRENDRE POUR APPRENDRE BRETAGNE",
        lieu: "Saint-Brieuc, France",
        poste: "Responsable informatique",
        type: "Stage"
    },
    {
        date: "Février 2024 - Août 2024",
        entreprise: "NSIA ASSURANCES",
        lieu: "Abidjan - Plateau, Côte d'Ivoire",
        poste: "Producteur santé",
        type: "Stage"
    },
    {
        date: "Janvier 2023 - Juin 2024",
        entreprise: "KIV'EVENTS",
        lieu: "Yamoussoukro - INPHB, Côte d'Ivoire",
        poste: "Responsable production événementielle",
        type: "Entrepreneuriat"
    },
    {
        date: "Juin 2023 - Août 2023",
        entreprise: "ALLIANZ ASSURANCE",
        lieu: "Yamoussoukro, Côte d'Ivoire",
        poste: "Producteur automobile",
        type: "Stage"
    }
];

const experiencesAssociatives = [
    {
        date: "Septembre 2021 - Juin 2023",
        organisation: "ÉQUIPE DE FOOTBALL",
        lieu: "Yamoussoukro - INPHB, Côte d'Ivoire",
        poste: "Membre de l'équipe de football"
    },
    {
        date: "Septembre 2022 - Septembre 2023",
        organisation: "CLUB PROMO ASSURANCE",
        lieu: "Yamoussoukro - INPHB, Côte d'Ivoire",
        poste: "Responsable informatique - infographie"
    },
    {
        date: "Septembre 2022 - Septembre 2023",
        organisation: "CLUB PROMO ASSURANCE",
        lieu: "Yamoussoukro - INPHB, Côte d'Ivoire",
        poste: "Commissaire aux comptes adjoint"
    }
];

// Génération des expériences professionnelles
const travailContainer = document.getElementById("travail-items");

if (travailContainer) {
    travailContainer.innerHTML = experiencesProfessionnelles.map(exp => `
        <article class="travail-item">
            <div class="travail-date">${exp.date}</div>

            <div class="travail-content">
                <h3>${exp.entreprise}, ${exp.lieu}</h3>
                <p>${exp.poste}, ${exp.type}</p>
            </div>
        </article>
    `).join("");
}

// Génération des expériences associatives
const associationContainer = document.getElementById("association-items");

if (associationContainer) {
    associationContainer.innerHTML = experiencesAssociatives.map(exp => `
        <article class="association-item">
            <div class="association-date">${exp.date}</div>

            <div class="association-content">
                <h3>${exp.organisation}, ${exp.lieu}</h3>
                <p>${exp.poste}</p>
            </div>
        </article>
    `).join("");
}
