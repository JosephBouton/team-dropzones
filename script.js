// === TES DONNÉES ICI ===
// x, y = position en % sur l'image (0 à 100)
// size = diamètre de la zone en % de la largeur de l'image
// winrate: null = pas encore de donnée (affiche "N/A")
// equipes: [] = aucune info -> la zone sera grise
const zones = [
  {
    nom: "Marina",
    x: 33,
    y: 25,
    size: 8,
    equipes: [
      { nom: "4 AND HALF SWEDE", drops: 1, winrate: null },
      { nom: "AimAssistAbuser", drops: 4, winrate: null },
      { nom: "Black Templars", drops: 1, winrate: null },
      { nom: "Maricarmen", drops: 1, winrate: null }
    ]
  },
  {
    nom: "Vista Hills",
    x: 43,
    y: 20,
    size: 8,
    equipes: [ ]
  },
  {
    nom: "Crash Site",
    x: 44,
    y: 34,
    size: 8,
    equipes: [
      { nom: "Loot Goblins", drops: 4, winrate: null }
    ]
  },
  {
    nom: "Golf Course",
    x: 53,
    y: 26,
    size: 8,
    equipes: [ { nom: "To Be Announced", drops: 4, winrate: null }]
  },
  {
    nom: "Evac Alpha",
    x: 30,
    y: 39,
    size: 8,
    equipes: []
  },
  {
    nom: "Downtown",
    x: 39,
    y: 49,
    size: 8,
    equipes: [ 
      { nom: "JEHP", drops: 1, winrate: null },
       { nom: "Maricarmen", drops: 1, winrate: null }
             ]
  },
  {
    nom: "Ocean Park",
    x: 30,
    y: 56,
    size: 8,
    equipes: [
      { nom: "Maricarmen", drops: 1, winrate: null }
    ]
  },
  {
    nom: "Boutique District",
    x: 39,
    y: 62,
    size: 8,
    equipes: []
  },
  {
    nom: "Lighthouse",
    x: 33,
    y: 73.5,
    size: 8,
    equipes: [ { nom: "Black Templars", drops: 1, winrate: null }]
  },
  {
    nom: "Defense Nexus",
    x: 53,
    y: 59,
    size: 8,
    equipes: [{ nom: "AimAssistAbuser", drops: 1, winrate: null },
             { nom: "Diaz Academy", drops: 6, winrate: null }]
  },
  {
    nom: "Evac Bravo",
    x: 51,
    y: 84,
    size: 8,
    equipes: []
  },
  {
    nom: "Security Gate",
    x: 62,
    y: 73,
    size: 8,
    equipes: [{ nom: "Black Templars", drops: 1, winrate: null }]
  },
  {
    nom: "Ground Zero",
    x: 57,
    y: 43.5,
    size: 8,
    equipes: []
  },
  {
    nom: "Redline Storage",
    x: 69,
    y: 63,
    size: 8,
    equipes: [
      { nom: "AimAssistAbuser", drops: 1, winrate: null },
      { nom: "JEHP", drops: 5, winrate: null },
       { nom: "Maricarmen", drops: 2, winrate: null }
    ]
  },
  {
    nom: "Lyndon Oilworks",
    x: 62,
    y: 54,
    size: 8,
    equipes: [ { nom: "HUNT", drops: 6, winrate: null }]
  },
  {
    nom: "Chemical Storage",
    x: 67,
    y: 37,
    size: 8,
    equipes: [ ]
  },
  {
    nom: "Area 22B",
    x: 69,
    y: 20,
    size: 8,
    equipes: [{ nom: "Black Templars", drops: 1, winrate: null }]
  },
  {
    nom: "Combat Training",
    x: 81,
    y: 32,
    size: 8,
    equipes: [ ]
  },
  {
    nom: "The Seal",
    x: 76,
    y: 47,
    size: 8,
    equipes: [ ]
  },
  {
    nom: "Radar Site",
    x: 79,
    y: 56,
    size: 8,
    equipes: [
      { nom: "4 AND HALF SWEDE", drops: 5, winrate: null },
      { nom: "Loot Goblins", drops: 1, winrate: null }
    ]
  },
  {
    nom: "Treatment Plant",
    x: 77,
    y: 76.5,
    size: 8,
    equipes: [
      { nom: "Loot Goblins", drops: 1, winrate: null },
      { nom: "Nothing But Uncs", drops: 6, winrate: null }
    ]
  },
  {
    nom: "USS Grant",
    x: 55,
    y: 95,
    size: 8,
    equipes: [
      { nom: "Black Templars", drops: 2, winrate: null },
      { nom: "Maricarmen", drops: 1, winrate: 0 }
    ]
  }

  // Ajoute tes zones ici...
];

// === CODE (pas besoin d'y toucher) ===
const container = document.getElementById("map-container");
const panel = document.getElementById("info-panel");
const filtre = document.getElementById("team-filter");

let zoneSelectionnee = null;   // zone actuellement ouverte dans le panneau
const elements = [];           // { zone, el } pour pouvoir recolorer

// Équipes visibles d'une zone selon le filtre actuel
function equipesVisibles(zone) {
  const choix = filtre.value;
  if (choix === "") return zone.equipes;
  return zone.equipes.filter(e => e.nom === choix);
}

// Remplit le menu déroulant avec toutes les équipes trouvées dans les données
function remplirFiltre() {
  const noms = new Set();
  zones.forEach(z => z.equipes.forEach(e => noms.add(e.nom)));
  [...noms]
    .sort((a, b) => a.localeCompare(b, "fr", { sensitivity: "base" }))
    .forEach(nom => {
      const opt = document.createElement("option");
      opt.value = nom;
      opt.textContent = nom;
      filtre.appendChild(opt);
    });
}

// Jaune si l'équipe filtrée (ou n'importe laquelle) a des données, gris sinon
function mettreAJourCouleurs() {
  elements.forEach(({ zone, el }) => {
    const aDesDonnees = equipesVisibles(zone).length > 0;
    el.classList.toggle("has-data", aDesDonnees);
    el.classList.toggle("no-data", !aDesDonnees);
  });
}

function creerZones() {
  zones.forEach(zone => {
    const el = document.createElement("div");
    el.className = "zone";
    el.style.left = zone.x + "%";
    el.style.top = zone.y + "%";
    el.style.width = zone.size + "%";
    el.style.aspectRatio = "1 / 1";
    el.title = zone.nom;

    el.addEventListener("click", () => {
      document.querySelectorAll(".zone").forEach(z => z.classList.remove("active"));
      el.classList.add("active");
      zoneSelectionnee = zone;
      afficherInfos(zone);
    });

    container.appendChild(el);
    elements.push({ zone, el });
  });
}

function afficherInfos(zone) {
  const equipes = equipesVisibles(zone);
  let html = `<h2>${zone.nom}</h2>`;

  if (filtre.value !== "") {
    html += `<p class="filter-note">Filtre : ${filtre.value}</p>`;
  }

  if (equipes.length === 0) {
    html += filtre.value === ""
      ? "<p>Aucune donnée.</p>"
      : "<p>Aucune donnée pour cette équipe sur cette zone.</p>";
  } else {
    equipes.forEach(e => {
      const winrateTexte = (e.winrate === null || e.winrate === undefined)
        ? "N/A"
        : e.winrate + "%";
      html += `
        <div class="team">
          <strong>${e.nom}</strong><br>
          Drops : ${e.drops}<br>
          Winrate : ${winrateTexte}
        </div>`;
    });
  }

  panel.innerHTML = html;
}

// Quand on change de filtre : recolore la carte et met à jour le panneau
filtre.addEventListener("change", () => {
  mettreAJourCouleurs();
  if (zoneSelectionnee) afficherInfos(zoneSelectionnee);
});

remplirFiltre();
creerZones();
mettreAJourCouleurs();

// === OUTIL TEMPORAIRE : trouver les coordonnées ===
// Clique sur la carte, regarde la console (F12).
// À SUPPRIMER une fois les zones placées.
document.getElementById("map").addEventListener("click", e => {
  const r = document.getElementById("map").getBoundingClientRect();
  const x = ((e.clientX - r.left) / r.width * 100).toFixed(1);
  const y = ((e.clientY - r.top) / r.height * 100).toFixed(1);
  console.log(`x: ${x}, y: ${y}`);
});
