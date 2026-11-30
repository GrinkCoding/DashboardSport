
// Date du jour

const options = {
  weekday: "long",
  year: "numeric",
  month: "long",
  day: "numeric"
};

document.querySelector(".head-date").textContent = new Date().toLocaleDateString("fr-FR", options);


// Liste deroulante année dans sortie
const selectAnnee = document.getElementById("annee");
const anneeActuelle = new Date().getFullYear();
const anneeCreationCompte = 2020;

for (let a = anneeActuelle; a >= anneeCreationCompte ; a--) {
  const option = document.createElement("option");
  option.value = a;
  option.textContent = a;
  selectAnnee.appendChild(option);
}