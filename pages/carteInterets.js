
const interets = [
    {
        icone: "fa-solid fa-code",
        nom: "Programmation"
    },
    {
        icone: "fa-solid fa-futbol",
        nom: "Football"
    },
    {
        icone: "fa-solid fa-gamepad",
        nom: "Gaming"
    },
    {
        icone: "fa-solid fa-utensils",
        nom: "Cuisine"
    }
];

const interetsContainer = document.getElementById("interets-container");

if (interetsContainer) {
    interetsContainer.innerHTML = interets.map((interet) => `
        <div class="interet-item">
            <i class="${interet.icone}" aria-hidden="true"></i>
            <p>${interet.nom}</p>
        </div>
    `).join("");
}
