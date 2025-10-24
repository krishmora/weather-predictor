async function fetchWeatherData() {
  try {
    const res = await fetch("weather.json");
    if (!res.ok) throw new Error("Could not load data file.");
    const data = await res.json();
    return data.cities;
  } catch (err) {
    console.error(err);
    return [];
  }
}

document.getElementById("searchBtn").addEventListener("click", async () => {
  const cityName = document.getElementById("cityInput").value.trim().toLowerCase();
  const errorEl = document.getElementById("error");
  const resultEl = document.getElementById("result");

  errorEl.classList.add("hidden");
  resultEl.classList.add("hidden");

  const cities = await fetchWeatherData();
  const city = cities.find(c => c.name.toLowerCase() === cityName);

  if (!city) {
    errorEl.textContent = "City not found in local dataset.";
    errorEl.classList.remove("hidden");
    return;
  }

  // Populate data
  document.getElementById("cityName").textContent = `${city.name}, ${city.country}`;
  document.getElementById("desc").textContent = city.desc;
  document.getElementById("temp").textContent = city.temp;
  document.getElementById("humidity").textContent = city.humidity;
  document.getElementById("wind").textContent = city.wind;
  document.getElementById("icon").textContent = city.icon;

  resultEl.classList.remove("hidden");
});
