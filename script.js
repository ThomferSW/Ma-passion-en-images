

// On sélectionne toutes les images qui ont la classe "zoomable"
const images = document.querySelectorAll(".zoomable");
// On sélectionne la popup qui affichera l'image agrandie
const popup = document.getElementById("popup");
// On sélectionne l'image à l'intérieur de la popup
const popupImg = document.getElementById("popup-img");
// On sélectionne le bouton de fermeture de la popup
const close = document.querySelector(".close");
// Pour chaque image "zoomable"

images.forEach(img => {
    // On ajoute un événement au clic

  img.addEventListener("click", () => {
        // On affiche la popup (flex pour centrer le contenu par exemple) 
    popup.style.display = "flex";
        // On change la source de l'image de la popup pour qu'elle affiche celle cliquée
    popupImg.src = img.src;
  });
});
// Quand on clique sur le bouton de fermeture
close.addEventListener("click", () => {
    // On cache la popup
  popup.style.display = "none";
});
// Quand on clique n'importe ou sur la popup
popup.addEventListener("click", (e) => {
    // Si le clic est fait directement sur le fond de la popup (et non sur l'image)
  if (e.target === popup) {
        // On cache la popup
    popup.style.display = "none";
  }
});







// LA PARTIE SI DESSOUS A ETE REALISEE AVEC L'IA

const titre = document.querySelector(".titre em");

// Séparer par mots pour garder les espaces
const words = titre.textContent.split(" ").map(word => {
    // Chaque lettre dans le mot devient un span
    const letters = word.split("").map(l => `<span class="wave">${l}</span>`).join("");
    return letters;
}).join(" "); // IMPORTANT : on remet un espace entre chaque mot

titre.innerHTML = words;

const spans = titre.querySelectorAll("span");

spans.forEach(span => {
    span.addEventListener("mouseenter", () => {
        // Valeurs aléatoires
        const rotate = (Math.random() * 60 - 30) + "deg";
        const scale = (Math.random() * 0.5 + 1.2).toFixed(2);
        const x = (Math.random() * 20 - 10) + "px";
        const y = (Math.random() * 20 - 10) + "px";
        const color = `hsl(${Math.random()*360}, 100%, 50%)`;

        span.style.setProperty("--rotate", rotate);
        span.style.setProperty("--scale", scale);
        span.style.setProperty("--x", x);
        span.style.setProperty("--y", y);
        span.style.setProperty("--color", color);

        // Ajouter la classe hovered
        span.classList.add("hovered");

        // Retirer après 0.8s
        setTimeout(() => {
            span.classList.remove("hovered");
        }, 800);
    });
});