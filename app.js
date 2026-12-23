"use strict";

const $ = (id) => document.getElementById(id);
const CLE = "jeu-imposteur-v1";
const TOUS = CATEGORIES.flatMap((c) => c.mots.map((mot) => ({ mot, categorie: c.nom })));

// Mémoire du téléphone : les mots déjà tirés ne reviennent pas à la partie suivante.
const etat = { tires: [], actuel: null, exclues: [] };
try {
  const lu = JSON.parse(localStorage.getItem(CLE)) || {};
  const connus = new Set(TOUS.map((m) => m.mot));
  if (Array.isArray(lu.tires)) etat.tires = lu.tires.filter((m) => connus.has(m));
  if (Array.isArray(lu.exclues)) etat.exclues = lu.exclues;
  if (connus.has(lu.actuel)) etat.actuel = lu.actuel;
} catch { /* mémoire indisponible : le site marche quand même */ }

function enregistrer() {
  try { localStorage.setItem(CLE, JSON.stringify(etat)); } catch { /* idem */ }
}

const restants = () =>
  TOUS.filter((m) => !etat.exclues.includes(m.categorie) && !etat.tires.includes(m.mot));

function hasard(n) {
  const limite = Math.floor(2 ** 32 / n) * n;
  const t = new Uint32Array(1);
  do crypto.getRandomValues(t); while (t[0] >= limite);
  return t[0] % n;
}

let visible = false;
let effacement;

function ajuster() {
  const el = $("mot");
  const place = el.parentElement.clientWidth - 92;
  let taille = 68;
  do el.style.fontSize = taille + "px"; while (el.scrollWidth > place && --taille > 20);
}

function montrer(oui) {
  visible = oui && etat.actuel !== null;
  clearTimeout(effacement);
  if (visible) {
    const m = TOUS.find((x) => x.mot === etat.actuel);
    $("mot").textContent = m.mot;
    $("categorie").textContent = m.categorie;
    ajuster();
  } else {
    // Le mot ne reste pas dans la page quand la plaquette est retournée.
    effacement = setTimeout(() => { $("mot").textContent = $("categorie").textContent = ""; }, 450);
  }
  $("plaquette").setAttribute("aria-pressed", String(visible));
  $("plaquette").setAttribute("aria-label", visible
    ? `${etat.actuel}. Toucher pour cacher le mot`
    : etat.actuel ? "Toucher pour voir le mot" : "Aucun mot tiré");
}

function afficher() {
  const n = restants().length;
  const aucune = etat.exclues.length >= CATEGORIES.length;
  $("plaquette").disabled = etat.actuel === null;
  $("consigne").textContent = etat.actuel ? "Touche pour voir le mot" : "Aucun mot tiré";
  $("tirer").disabled = n === 0;
  $("tirer").textContent = etat.actuel ? "Tirer un autre mot" : "Tirer un mot";
  $("etat").textContent = aucune
    ? "Coche au moins une catégorie pour tirer un mot."
    : n === 0
      ? "Tous les mots de ces catégories sont sortis. Remets-les en jeu ou coche une autre catégorie."
      : n === 1 ? "Il reste 1 mot à tirer." : `Il reste ${n} mots à tirer.`;
  $("toutes").disabled = etat.exclues.length === 0;

  // Le mot en cours n'apparaît pas ici, pour ne pas le dévoiler.
  const anciens = etat.tires.filter((m) => m !== etat.actuel);
  $("tires").textContent = anciens.length
    ? anciens.join(", ")
    : "Les mots des parties précédentes s'afficheront ici.";
  $("remettre").disabled = etat.tires.length === 0;
}

for (const c of CATEGORIES) {
  const label = document.createElement("label");
  const case_ = document.createElement("input");
  case_.type = "checkbox";
  case_.checked = !etat.exclues.includes(c.nom);
  case_.addEventListener("change", () => {
    etat.exclues = etat.exclues.filter((x) => x !== c.nom);
    if (!case_.checked) etat.exclues.push(c.nom);
    enregistrer();
    afficher();
  });
  label.append(case_, c.nom);
  $("categories").append(label);
}
etat.exclues = etat.exclues.filter((x) => CATEGORIES.some((c) => c.nom === x));

$("tirer").addEventListener("click", () => {
  const choix = restants();
  if (!choix.length) return;
  etat.actuel = choix[hasard(choix.length)].mot;
  etat.tires.push(etat.actuel);
  enregistrer();
  montrer(false);
  afficher();
});

$("plaquette").addEventListener("click", () => montrer(!visible));

$("toutes").addEventListener("click", () => {
  etat.exclues = [];
  document.querySelectorAll("#categories input").forEach((c) => { c.checked = true; });
  enregistrer();
  afficher();
});

$("remettre").addEventListener("click", () => {
  etat.tires = etat.actuel ? [etat.actuel] : [];
  enregistrer();
  afficher();
});

// L'écran se rallume ou l'onglet revient : le mot est de nouveau caché.
document.addEventListener("visibilitychange", () => { if (document.hidden) montrer(false); });
window.addEventListener("resize", () => { if (visible) ajuster(); });

montrer(false);
afficher();
