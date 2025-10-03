const api = "e0cbce0a4253a699567b096f0879c387";
const url = `https://api.openweathermap.org/data/2.5/weather?q=Taghazout,&units=metric&appid=${api}`;

fetch(url)
    .then(response => response.json())
    .then(data => {
      document.getElementById("city").textContent = data.name;
      document.getElementById("wind").textContent = `Wind: ${data.wind.speed} m/s`;
      document.getElementById("temperature").textContent = `Temperature: ${data.main.temp}°C`;
      document.getElementById("condition").textContent = `Condition: ${data.weather[0].description}`;
    })
    .catch(error => {
      console.error("Error fetching weather:", error);
      document.getElementById("city").textContent = "Error loading data";
    });

const sidebar = document.querySelector('.sidebar');
const menuIcon = document.querySelector('.icon-link');
const closeIcon = document.querySelector('.sidebar li:first-child a');

menuIcon.addEventListener('click', (e) => {
  e.preventDefault();
  sidebar.style.display = 'flex';
});

closeIcon.addEventListener('click', (e) => {
  e.preventDefault();
  sidebar.style.display = 'none';
});
