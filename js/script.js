// ===== COMMUN : ne pas modifier sans prévenir l'équipe =====
function msgErreur(idZone, idErreur, message) {
  const zone = document.getElementById(idZone);
  document.getElementById(idErreur).textContent = message;
  zone.classList.remove("ok", "faux");
  zone.classList.add(message === "" ? "ok" : "faux");
  return message === "";
}

const formulaire = document.getElementById("monForm");
if (formulaire) {
  formulaire.addEventListener("submit", validerFormulaire);
}
const btnMenu = document.getElementById("btnMenu");
if (btnMenu) {
  btnMenu.addEventListener("click", ouvrirMenu);
}

// --- MEMBRE 1 : validerFormulaire ---
function validerFormulaire(event) {
  event.preventDefault();
}

// --- MEMBRE 1 : afficherDansTableau ---
function afficherDansTableau() {

}

// --- MEMBRE 1 : supprimerLigne ---
function supprimerLigne(event) {

}

// --- MEMBRE 1 : viderFormulaire ---
function viderFormulaire() {

}

// --- MEMBRE 2 : verifierNom ---
function verifierNom() {
  return true;
}

// --- MEMBRE 2 : verifierTelephone ---
function verifierTelephone() {
  return true;
}

// --- MEMBRE 2 : verifierDate ---
function verifierDate() {
  return true;
}

// --- MEMBRE 2 : ouvrirMenu ---
function ouvrirMenu() {

}

// --- MEMBRE 3 : verifierEmail ---
function verifierEmail() {
  return true;
}

// --- MEMBRE 3 : verifierGenre ---
function verifierGenre() {
  return true;
}

// --- MEMBRE 3 : verifierInterets ---
function verifierInterets() {
  return true;
}

// --- MEMBRE 3 : verifierMessage ---
function verifierMessage() {
  return true;
}
