
// Mise en forme liste NAV quand bouton actif
const items = document.querySelectorAll(".nav-list-item");

items.forEach((item) => {
  item.addEventListener("click", () => {
    // Retire les classes actives de tous les items et de leurs enfants
    items.forEach((el) => {
      el.classList.remove("bouton-actif-nav-list-item");
      el.querySelector(".nav-liens").classList.remove("bouton-actif-nav-liens");
      el.querySelector(".nav-icones").classList.remove(
        "bouton-actif-nav-icones",
      );
    });

    // Ajoute les classes à l'item cliqué et à ses enfants
    item.classList.add("bouton-actif-nav-list-item");
    item.querySelector(".nav-liens").classList.add("bouton-actif-nav-liens");
    item.querySelector(".nav-icones").classList.add("bouton-actif-nav-icones");
  });
});






//Graphique

const ctxRunning = document.getElementById("graph-running");

new Chart(ctxRunning, {
  type: "line",

  data: {
    labels: ["S1", "S2", "S3"],

    datasets: [
      {
        label: "Nombre de kilomètres / sortie",

        data: [2, 3, 4],

        borderColor: "#2997FF",
        backgroundColor: "rgba(41, 151, 255, 0.15)",

        borderWidth: 3,
        pointRadius: 5,
        pointBackgroundColor: "#2997FF",

        fill: true,
        tension: 0.4,
      },
    ],
  },

  options: {
    responsive: true,
    maintainAspectRatio: false,

    plugins: {
      legend: {
        labels: {
          color: "white",
          boxWidth: 0,
        },
      },
    },

    scales: {
      x: {
        ticks: { color: "#AAB7CC" },
        grid: { color: "#2A3B59" },
      },

      y: {
        beginAtZero: false,
        ticks: { color: "#AAB7CC" },
        grid: { color: "#2A3B59" },
      },
    },
  },
});

const ctxBike = document.getElementById("graph-bike");

new Chart(ctxBike, {
  type: "line",

  data: {
    labels: ["S1"],

    datasets: [
      {
        label: "Nombre de kilomètres / sortie",

        data: [0],

        borderColor: "#4FE28A",
        backgroundColor: "rgba(41, 151, 255, 0.15)",

        borderWidth: 3,
        pointRadius: 5,
        pointBackgroundColor: "#4FE28A",

        fill: true,
        tension: 0.4,
      },
    ],
  },

  options: {
    responsive: true,
    maintainAspectRatio: false,

    plugins: {
      legend: {
        labels: {
          color: "white",
          boxWidth: 0,
        },
      },
    },

    scales: {
      x: {
        ticks: { color: "#AAB7CC" },
        grid: { color: "#2A3B59" },
      },

      y: {
        beginAtZero: false,
        ticks: { color: "#AAB7CC" },
        grid: { color: "#2A3B59" },
      },
    },
  },
});

const ctxProgres = document.getElementById("graph-progres");

new Chart(ctxProgres, {
  type: "bar",

  data: {
    labels: [
      "Jan",
      "Fév",
      "Mars",
      "Avr",
      "Mai",
      "Juin",
      "Juil",
      "Aout",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ],

    datasets: [
      {
        label: "Kilomètres prévus",
        data: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 15, 20],
        backgroundColor: "#2997FF",
      },
      {
        label: "Kilomètres réalisés",
        data: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 9, 0],
        backgroundColor: "#4FE28A",
      },
    ],
  },

  options: {
    responsive: true,
    maintainAspectRatio: false,

    plugins: {
      legend: {
        labels: {
          color: "white",
        //   boxWidth: 0,
        },
      },
    },

    scales: {
      x: {
        ticks: { color: "#AAB7CC" },
        grid: { display: false },
      },

      y: {
        beginAtZero: true,
        ticks: { color: "#AAB7CC" },
        grid: { color: "#2A3B59" },
      },
    },
  },
});

