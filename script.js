const videos = [
  { title: "Как сверстать интерфейс YouTube 2", channel: "Frontend Lab", views: "21 тыс. просмотров" },
  { title: "JavaScript за 20 минут", channel: "Code Fast", views: "94 тыс. просмотров" },
  { title: "Топ 10 трюков CSS Grid", channel: "UI Tricks", views: "12 тыс. просмотров" },
  { title: "Собеседование middle-разработчика", channel: "IT Talks", views: "45 тыс. просмотров" },
  { title: "Секреты продуктивности программиста", channel: "Dev Life", views: "38 тыс. просмотров" },
  { title: "Деплой на Vercel с нуля", channel: "Deploy Hub", views: "17 тыс. просмотров" },
];

const grid = document.querySelector("#grid");
const template = document.querySelector("#card-template");
const searchInput = document.querySelector("#search");

function render(list) {
  grid.innerHTML = "";
  list.forEach((video) => {
    const card = template.content.cloneNode(true);
    card.querySelector(".title").textContent = video.title;
    card.querySelector(".meta").textContent = `${video.channel} • ${video.views}`;
    grid.appendChild(card);
  });
}

searchInput.addEventListener("input", (event) => {
  const term = event.target.value.toLowerCase().trim();
  const filtered = videos.filter((video) =>
    `${video.title} ${video.channel}`.toLowerCase().includes(term)
  );
  render(filtered);
});

render(videos);
