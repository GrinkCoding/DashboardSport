const options = {
  weekday: "long",
  year: "numeric",
  month: "long",
  day: "numeric"
};

document.querySelector(".head-date").textContent = new Date().toLocaleDateString("fr-FR", options);


// const items = document.querySelectorAll(".nav-list-item");

// items.forEach((item) => {
//   item.addEventListener("click", () => {
//     // Retire les classes actives de tous les items et de leurs enfants
//     items.forEach((el) => {
//       el.classList.remove("bouton-actif-nav-list-item");
//       el.querySelector(".nav-liens").classList.remove("bouton-actif-nav-liens");
//       el.querySelector(".nav-icones").classList.remove(
//         "bouton-actif-nav-icones",
//       );
//     });

//     // Ajoute les classes à l'item cliqué et à ses enfants
//     item.classList.add("bouton-actif-nav-list-item");
//     item.querySelector(".nav-liens").classList.add("bouton-actif-nav-liens");
//     item.querySelector(".nav-icones").classList.add("bouton-actif-nav-icones");
//   });
// });