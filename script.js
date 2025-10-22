// 🌤 Simple Weather Map (Free version)
const API_KEY = "9e77ec7492fee5be08be9e2c4a0b6493"; // Your free OpenWeatherMap key

// Initialize map (centered on Cambodia)
const map = L.map("map").setView([11.56, 104.93], 6);

// Add base map from OpenStreetMap (Free and reliable)
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: "© OpenStreetMap contributors"
}).addTo(map);

// When user clicks anywhere on the map:
map.on("click", async (e) => {
  const { lat, lng } = e.latlng;

  const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lng}&appid=${API_KEY}&units=metric`;

  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error("Failed to fetch weather data");
    const data = await res.json();

    console.log("Full weather data:", data); // Explore all properties

    // Weather info
    const info = `
      📍 <strong>${data.name || "Unknown location"}</strong><br>
      🌡️ Temperature: ${data.main.temp} °C<br>
      💧 Humidity: ${data.main.humidity}%<br>
      🌬️ Wind Speed: ${data.wind.speed} m/s<br>
      ☁️ Weather: ${data.weather[0].description}
    `;

    // Create popup marker on the clicked location
    L.popup()
      .setLatLng([lat, lng])
      .setContent(info)
      .openOn(map);

    // Also show info below the map
    document.getElementById("weatherData").innerHTML = info;
  } catch (err) {
    document.getElementById("weatherData").textContent = "❌ " + err.message;
  }
});
