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

  const v1 = verifierNom();
  const v2 = verifierTelephone();
  const v3 = verifierDate();
  const v4 = verifierEmail();
  const v5 = verifierGenre();
  const v6 = verifierInterets();
  const v7 = verifierMessage();

  if (v1 & v2 & v3 & v4 & v5 & v6 & v7) {
    afficherDansTableau();
    viderFormulaire();
  }
}

// --- MEMBRE 1 : afficherDansTableau ---
function afficherDansTableau() {
  let genre = "";
  const listeGenre = document.getElementsByName("genre");
  for (let i = 0; i < listeGenre.length; i++) {
    if (listeGenre[i].checked) {
      genre = listeGenre[i].value;
    }
  }

  const choix = [];
  const listeFacons = document.getElementsByName("facons");
  for (let i = 0; i < listeFacons.length; i++) {
    if (listeFacons[i].checked) {
      choix.push(listeFacons[i].value);
    }
  }

  const valeurs = [
    document.getElementById("prenom").value.trim(),
    document.getElementById("nom").value.trim(),
    document.getElementById("mail").value.trim(),
    document.getElementById("tel").value.trim(),
    document.getElementById("naissance").value,
    genre,
    choix.join(", "),
    document.getElementById("note").value,
    document.getElementById("relation").value,
    document.getElementById("message").value.trim()
  ];

  const ligne = document.createElement("tr");
  for (let i = 0; i < valeurs.length; i++) {
    const cellule = document.createElement("td");
    cellule.textContent = valeurs[i];
    ligne.appendChild(cellule);
  }

  const bouton = document.createElement("button");
  bouton.type = "button";
  bouton.className = "btn";
  bouton.textContent = "Supprimer";
  bouton.addEventListener("click", supprimerLigne);

  const action = document.createElement("td");
  action.appendChild(bouton);
  ligne.appendChild(action);
  document.getElementById("corpsTab").appendChild(ligne);
}

// --- MEMBRE 1 : supprimerLigne ---
function supprimerLigne(event) {
  const ligne = event.currentTarget.parentNode.parentNode; // bouton, td, tr
  ligne.parentNode.removeChild(ligne);
}

// --- MEMBRE 1 : viderFormulaire ---
function viderFormulaire() {
  document.getElementById("monForm").reset();
  const zones = ["prenom", "nom", "mail", "tel", "naissance", "blocGenre", "blocFacons", "message"];
  for (let i = 0; i < zones.length; i++) {
    document.getElementById(zones[i]).classList.remove("ok", "faux");
  }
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
  const mail = document.getElementById("mail").value.trim();
  let texte = "";
  // il faut un @ et un point après le @
  if (mail.indexOf("@") === -1 || mail.lastIndexOf(".") < mail.indexOf("@")) {
    texte = "Adresse e-mail invalide";
  }
  return msgErreur("mail", "errMail", texte);
}

// --- MEMBRE 3 : verifierGenre ---
function verifierGenre() {
  const choix = document.getElementsByName("genre");
  let texte = "Choisissez un genre";
  for (let i = 0; i < choix.length; i++) {
    if (choix[i].checked) {
      texte = "";
    }
  }
  return msgErreur("blocGenre", "errGenre", texte);
}

// --- MEMBRE 3 : verifierInterets ---
function verifierInterets() {
  const cases = document.getElementsByName("facons");
  let texte = "Cochez au moins une case";
  for (let i = 0; i < cases.length; i++) {
    if (cases[i].checked) {
      texte = "";
    }
  }
  return msgErreur("blocFacons", "errFacons", texte);
}

// --- MEMBRE 3 : verifierMessage ---
function verifierMessage() {
  const message = document.getElementById("message").value.trim();
  let texte = "";
  if (message.length < 10 || message.length > 300) {
    texte = "Entre 10 et 300 caractères";
  }
  return msgErreur("message", "errMsg", texte);
}
