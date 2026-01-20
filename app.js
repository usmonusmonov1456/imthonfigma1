const data = [
  { name: "Keepitreal", img: "https://i.pravatar.cc/150?1" },
  { name: "DigiLab", img: "https://i.pravatar.cc/150?2" },
  { name: "GravityOne", img: "https://i.pravatar.cc/150?3" },
  { name: "Juanie", img: "https://i.pravatar.cc/150?4" },
  { name: "BlueWhale", img: "https://i.pravatar.cc/150?5" },
  { name: "Mr Fox", img: "https://i.pravatar.cc/150?6" },
  { name: "Shroomie", img: "https://i.pravatar.cc/150?7" },
  { name: "Robotica", img: "https://i.pravatar.cc/150?8" },
  { name: "RustyRobot", img: "https://i.pravatar.cc/150?9" },
  { name: "Animakid", img: "https://i.pravatar.cc/150?10" },
  { name: "Dotgu", img: "https://i.pravatar.cc/150?11" },
  { name: "Ghiblier", img: "https://i.pravatar.cc/150?12" }
];

const container = document.getElementById("container");

data.forEach(item => {
  const card = document.createElement("div");
  card.className = "card";

  card.innerHTML = `
    <img src="${item.img}">
    <h3>${item.name}</h3>
  `;

  container.appendChild(card);
});

