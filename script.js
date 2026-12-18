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
      { nom: "HARD TIMES", drops: 3, winrate: null }
    ]
  },
  {
    nom: "Vista Hills",
    x: 43,
    y: 20,
    size: 8,
    equipes: [
      { nom: "67 on the field", drops: 4, winrate: null }
    ]
  },
  {
    nom: "Crash Site",
    x: 44,
    y: 34,
    size: 8,
    equipes: [
      { nom: "Try Again", drops: 1, winrate: null }
    ]
  },
  {
    nom: "Golf Course",
    x: 53,
    y: 26,
    size: 8,
    equipes: [
      { nom: "Team Alpha", drops: 12, winrate: 58 },
      { nom: "Team Bravo", drops: 5, winrate: 40 }
    ]
  },
  {
    nom: "Evac Alpha",
    x: 30,
    y: 39,
    size: 8,
    equipes: [
      { nom: "Team Alpha", drops: 12, winrate: 58 },
      { nom: "Team Bravo", drops: 5, winrate: 40 }
    ]
  },
  {
    nom: "Downtown",
    x: 39,
    y: 49,
    size: 8,
    equipes: [
      { nom: "Team Alpha", drops: 12, winrate: 58 },
      { nom: "Team Bravo", drops: 5, winrate: 40 }
    ]
  },
  {
    nom: "Ocean Park",
    x: 30,
    y: 56,
    size: 8,
    equipes: [
      { nom: "Team Alpha", drops: 12, winrate: 58 },
      { nom: "Team Bravo", drops: 5, winrate: 40 }
    ]
  },
  {
    nom: "Boutique District",
    x: 39,
    y: 62,
    size: 8,
    equipes: [
      { nom: "Team Alpha", drops: 12, winrate: 58 },
      { nom: "Team Bravo", drops: 5, winrate: 40 }
    ]
  },
  {
    nom: "Lighthouse",
    x: 33,
    y: 73.5,
    size: 8,
    equipes: [
      { nom: "Team Alpha", drops: 12, winrate: 58 },
      { nom: "Team Bravo", drops: 5, winrate: 40 }
    ]
  },
  {
    nom: "Defense Nexus",
    x: 53,
    y: 59,
    size: 8,
    equipes: [
      { nom: "Team Alpha", drops: 12, winrate: 58 },
      { nom: "Team Bravo", drops: 5, winrate: 40 }
    ]
  },
  {
    nom: "Evac Bravo",
    x: 51,
    y: 84,
    size: 8,
    equipes: [
      { nom: "Team Alpha", drops: 12, winrate: 58 },
      { nom: "Team Bravo", drops: 5, winrate: 40 }
    ]
  },
  {
    nom: "Security Gate",
    x: 62,
    y: 73,
    size: 8,
    equipes: [
      { nom: "Team Alpha", drops: 12, winrate: 58 },
      { nom: "Team Bravo", drops: 5, winrate: 40 }
    ]
  },
  {
    nom: "Ground Zero",
    x: 57,
    y: 43.5,
    size: 8,
    equipes: [
      { nom: "Team Alpha", drops: 12, winrate: 58 },
      { nom: "Team Bravo", drops: 5, winrate: 40 }
    ]
  },
  {
    nom: "Redline Storage",
    x: 69,
    y: 63,
    size: 8,
    equipes: [
      { nom: "Team Alpha", drops: 12, winrate: 58 },
      { nom: "Team Bravo", drops: 5, winrate: 40 }
    ]
  },
  {
    nom: "Lyndon Oilworks",
    x: 62,
    y: 54,
    size: 8,
    equipes: [
      { nom: "Team Alpha", drops: 12, winrate: 58 },
      { nom: "Team Bravo", drops: 5, winrate: 40 }
    ]
  },
  {
    nom: "Chemical Storage",
    x: 67,
    y: 37,
    size: 8,
    equipes: [
      { nom: "Team Alpha", drops: 12, winrate: 58 },
      { nom: "Team Bravo", drops: 5, winrate: 40 }
    ]
  },
  {
    nom: "Area 22B",
    x: 69,
    y: 20,
    size: 8,
    equipes: [
      { nom: "Team Alpha", drops: 12, winrate: 58 },
      { nom: "Team Bravo", drops: 5, winrate: 40 }
    ]
  },
  {
    nom: "Combat Training",
    x: 81,
    y: 32,
    size: 8,
    equipes: [
      { nom: "HARD TIMES", drops: 2, winrate: 0 }
    ]
  },
  {
    nom: "The Seal",
    x: 76,
    y: 47,
    size: 8,
    equipes: [
      { nom: "Try Again", drops: 1, winrate: null }
    ]
  },
  {
    nom: "Radar Site",
    x: 79,
    y: 56,
    size: 8,
    equipes: [
      { nom: "Try Again", drops: 2, winrate: null }
    ]
  },
  {
    nom: "Treatment Plant",
    x: 77,
    y: 76.5,
    size: 8,
    equipes: [
      { nom: "HARD TIMES", drops: 1, winrate: null }
    ]
  },
  {
    nom: "USS Grant",
    x: 55,
    y: 95,
    size: 8,
    equipes: [
      { nom: "BurnsFamilyTeam", drops: 4, winrate: 25 }
    ]
  }

  // Ajoute tes zones ici...
];

// === CODE (pas besoin d'y toucher) ===
const container = document.getElementById("map-container");
const panel = document.getElementById("info-panel");

zones.forEach(zone => {
  const el = document.createElement("div");
  el.className = "zone";
  // Jaune si la zone a des infos, grise sinon
  el.classList.add(zone.equipes.length > 0 ? "has-data" : "no-data");
  el.style.left = zone.x + "%";
  el.style.top = zone.y + "%";
  el.style.width = zone.size + "%";
  el.style.aspectRatio = "1 / 1";
  el.title = zone.nom;

  el.addEventListener("click", () => {
    document.querySelectorAll(".zone").forEach(z => z.classList.remove("active"));
    el.classList.add("active");
    afficherInfos(zone);
  });

  container.appendChild(el);
});

function afficherInfos(zone) {
  let html = `<h2>${zone.nom}</h2>`;
  if (zone.equipes.length === 0) {
    html += "<p>Aucune donnée.</p>";
  } else {
    zone.equipes.forEach(e => {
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

// === OUTIL TEMPORAIRE : trouver les coordonnées ===
// Clique sur la carte, regarde la console (F12).
// À SUPPRIMER une fois les zones placées.
document.getElementById("map").addEventListener("click", e => {
  const r = document.getElementById("map").getBoundingClientRect();
  const x = ((e.clientX - r.left) / r.width * 100).toFixed(1);
  const y = ((e.clientY - r.top) / r.height * 100).toFixed(1);
  console.log(`x: ${x}, y: ${y}`);
});
