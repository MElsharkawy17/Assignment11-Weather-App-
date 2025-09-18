const apiKey = "92c6d939d0fd40d9a4d00437251709"; 

const searchInput = document.getElementById("search");      
const searchBtn = document.getElementById("searchBtn");     

async function getWeather(city) {
  try {
    let response = await fetch(`https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${city}&days=3`);
    if (!response.ok) {
      throw new Error("City not found");
    }
    let data = await response.json();
    displayToday(data.location, data.current);
    displayNextDays(data.forecast.forecastday);

  } catch (err) {
    console.log("Error: ", err);
    alert("City not found. Please try another one.");
  }
}
// =============== dispaly data of toaday===============
function displayToday(location, current) {
  const today = new Date();
  const days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

  document.getElementById("today_day").textContent = days[today.getDay()];
  document.getElementById("today_Number").textContent = today.getDate();
  document.getElementById("today_month").textContent = months[today.getMonth()];

  document.getElementById("location").textContent = `${location.name}, ${location.country}`;
  document.getElementById("todays_temp").textContent = current.temp_c;
  document.getElementById("todayConditionText").textContent = current.condition.text;
  document.getElementById("todays_Cond_img").src = "https:" + current.condition.icon;
  document.getElementById("humidity").textContent = current.humidity + "%";
  document.getElementById("wind").textContent = current.wind_kph + " km/h";
  document.getElementById("windDirection").textContent = current.wind_dir;
}
// =============== dispaly data of next days===============
function displayNextDays(forecastDays) {
  const nextDayElems = document.querySelectorAll(".nextDay");
  const nextMaxTemp = document.querySelectorAll(".nextMaxTemp");
  const nextMinTemp = document.querySelectorAll(".nextMinTemp");
  const nextCondText = document.querySelectorAll(".next_Cond_text");
  const nextCondImg = document.querySelectorAll(".next_Cond_img");
  const days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];

  for (let i = 1; i < forecastDays.length; i++) {
    let dayIndex = new Date(forecastDays[i].date).getDay();
    nextDayElems[i-1].textContent = days[dayIndex];
nextMaxTemp[i-1].textContent = forecastDays[i].day.maxtemp_c;
nextMinTemp[i-1].textContent = forecastDays[i].day.mintemp_c;
nextCondText[i-1].textContent = forecastDays[i].day.condition.text;
nextCondImg[i-1].src = "https:" + forecastDays[i].day.condition.icon;

  }
}
function isValidCityName(name) {
  return /^[a-zA-Z\u0600-\u06FF\s]+$/.test(name.trim());
}
// ====== click search button=====
searchBtn.addEventListener("click", () => {
  const query = searchInput.value.trim();
  if (query !== "" && isValidCityName(query)) {
    getWeather(query);
  } else {
    alert("Please enter a valid city name (letters and spaces only).");
  }
});

// =============== load page first time===============
window.addEventListener("load", () => {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(success, error);
  } else {
    getWeather("Cairo");
  }
});

async function success(position) {
const lat = position.coords.latitude;
const lon = position.coords.longitude;
  let response = await fetch(`https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${lat},${lon}&days=3`);
  let data = await response.json();
  displayToday(data.location, data.current);
  displayNextDays(data.forecast.forecastday);
}
function error() {
  getWeather("Cairo");
}
// =============== sugestion===============
searchInput.addEventListener("input", async () => {
  let query = searchInput.value.trim();
  if (query.length > 1 && isValidCityName(query)) {
    try {
      let res = await fetch(`https://api.weatherapi.com/v1/search.json?key=${apiKey}&q=${query}`);
      let cities = await res.json();
      if (cities.length > 0) {
        let cityName = cities[0].name;
        getWeather(cityName);
      }
    } catch (err) {
      console.log(err);
    }
  }
});
