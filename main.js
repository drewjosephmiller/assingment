// Shared footer details: current year, local time, and weather for Calgary.
document.addEventListener("DOMContentLoaded", () => {
  const yearNode = document.getElementById("year");
  if (yearNode) yearNode.textContent = new Date().getFullYear();
  updateCalgaryWeather();
  initializeCarousel();
});

async function updateCalgaryWeather() {
  const weatherNode = document.getElementById("weatherInfo");
  if (!weatherNode) return;
  const updateClock = () => {
    const time = new Intl.DateTimeFormat("en-CA", {
      timeZone: "America/Edmonton", hour: "numeric", minute: "2-digit"
    }).format(new Date());
    weatherNode.dataset.time = time;
    weatherNode.textContent = `Calgary, AB · ${time} · Weather loading…`;
  };
  updateClock();
  // Open-Meteo is a no-key weather API. Calgary coordinates are fixed for this assignment.
  try {
    const response = await fetch("https://api.open-meteo.com/v1/forecast?latitude=51.0447&longitude=-114.0719&current=temperature_2m,weather_code&timezone=America%2FEdmonton");
    if (!response.ok) throw new Error("Weather service unavailable");
    const data = await response.json();
    const temp = Math.round(data.current.temperature_2m);
    const condition = describeWeather(data.current.weather_code);
    const time = new Intl.DateTimeFormat("en-CA", {
      timeZone: "America/Edmonton", hour: "numeric", minute: "2-digit"
    }).format(new Date());
    weatherNode.textContent = `Calgary, AB · ${time} · ${temp}°C, ${condition}`;
  } catch (error) {
    weatherNode.textContent = `Calgary, AB · ${new Intl.DateTimeFormat("en-CA",{timeZone:"America/Edmonton",hour:"numeric",minute:"2-digit"}).format(new Date())} · Weather unavailable`;
  }
}
function describeWeather(code) {
  if (code === 0) return "Clear";
  if ([1,2,3].includes(code)) return "Partly cloudy";
  if ([45,48].includes(code)) return "Fog";
  if ([51,53,55,56,57].includes(code)) return "Drizzle";
  if ([61,63,65,66,67,80,81,82].includes(code)) return "Rain";
  if ([71,73,75,77,85,86].includes(code)) return "Snow";
  if ([95,96,99].includes(code)) return "Thunderstorm";
  return "Conditions available";
}

function initializeCarousel() {
  const track = document.getElementById("carouselTrack");
  if (!track) return;
  const cards = Array.from(track.children);
  const previous = document.getElementById("prevSlide");
  const next = document.getElementById("nextSlide");
  const toggle = document.getElementById("toggleCarousel");
  let index = 0;
  let paused = false;
  let timer = null;
  const visibleCount = () => window.innerWidth <= 650 ? 1 : window.innerWidth <= 900 ? 3 : 4;
  const maxIndex = () => Math.max(0, cards.length - visibleCount());
  function render() {
    index = Math.min(index, maxIndex());
    const cardWidth = cards[0].getBoundingClientRect().width;
    const gap = parseFloat(getComputedStyle(track).gap) || 0;
    track.style.transform = `translateX(-${index * (cardWidth + gap)}px)`;
  }
  function move(direction) {
    index = index + direction;
    if (index > maxIndex()) index = 0;
    if (index < 0) index = maxIndex();
    render();
  }
  function stopTimer() { if (timer) clearInterval(timer); timer = null; }
  function startTimer() { stopTimer(); if (!paused) timer = setInterval(() => move(1), 4000); }
  previous.addEventListener("click", () => { move(-1); startTimer(); });
  next.addEventListener("click", () => { move(1); startTimer(); });
  toggle.addEventListener("click", () => {
    paused = !paused;
    toggle.setAttribute("aria-pressed", String(paused));
    toggle.innerHTML = paused ? "▶ <span>Resume</span>" : "Ⅱ <span>Pause</span>";
    startTimer();
  });
  window.addEventListener("resize", render);
  render();
  startTimer();
}
