const apiKey = 'rr9qycedq8osYWl5bRBzWw0hWlc7AMP7';
const searchbox = document.querySelector(".search input");
const searchbtn = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon");

async function getWeatherData(city) {
  const url = `https://api.tomorrow.io/v4/weather/realtime?location=${city}&apikey=${apiKey}`;

  const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      'accept-encoding': 'deflate, gzip, br'
    }
  };

  try {
    const response = await fetch(url, options);

    // Check for HTTP errors like 429
    // checking for blocking from tyour weather api
    if (!response.ok) {
      console.error(`⚠️ API error: ${response.status} ${response.statusText}`);
      document.querySelector('.temp').textContent = `--°C`;
      document.querySelector('.humidity-value').textContent = `--%`;
      document.querySelector('.wind-speed-value').textContent = `-- km/h`;
      document.querySelector('.city').textContent = `Error`;
      weatherIcon.src = "images/mist.png";
      return;
    }

    const result = await response.json();
/// check if the api is not working
    // Check if data is valid
    if (!result.data || !result.data.values) {
      console.error("⚠️ No weather data returned. Possibly rate-limited or invalid location.");
      document.querySelector('.temp').textContent = `--°C`;
      document.querySelector('.humidity-value').textContent = `--%`;
      document.querySelector('.wind-speed-value').textContent = `-- km/h`;
      document.querySelector('.city').textContent = `Unavailable`;
      weatherIcon.src = "images/mist.png";
      return;
    }

    const values = result.data.values;
    const temperature = values.temperature;
    const humidity = values.humidity;
    const windSpeed = values.windSpeed;
    const weatherCode = values.weatherCode;

    document.querySelector('.temp').textContent = `${Math.round(temperature)}°C`;
    document.querySelector('.humidity-value').textContent = `${humidity}%`;
    document.querySelector('.wind-speed-value').textContent = `${windSpeed} km/h`;
    document.querySelector('.city').textContent = city.charAt(0).toUpperCase() + city.slice(1);
    

    // 🌤️ Update icon based on weatherCode
    if ([1000].includes(weatherCode)) {
      weatherIcon.src = "images/clear.png";
    } else if ([1100, 1101, 1102].includes(weatherCode)) {
      weatherIcon.src = "images/clouds.png";
    } else if ([4000, 4200, 4201].includes(weatherCode)) {
      weatherIcon.src = "images/drizzle.png";
    } else if ([4001, 4010, 4020].includes(weatherCode)) {
      weatherIcon.src = "images/rain.png";
    } else if ([5000, 5100, 5101].includes(weatherCode)) {
      weatherIcon.src = "images/snow.png";
    } else {
      weatherIcon.src = "images/mist.png";
    }


    console.log("✅ Weather data:", values);

  } catch (error) {
    console.error('❌ Error fetching weather data:', error);
    document.querySelector('.temp').textContent = `--°C`;
    document.querySelector('.humidity-value').textContent = `--%`;
    document.querySelector('.wind-speed-value').textContent = `-- km/h`;
    document.querySelector('.city').textContent = `Error`;
    weatherIcon.src = "images/clear.png";
  }
}

// 🔍 Add click listener
searchbtn.addEventListener("click", () => {
  const city = searchbox.value.trim();
  if (city) {
    getWeatherData(city);
  }
});
document.querySelector('.weather').style.display="block";
// 🔄 Load default city
getWeatherData("Lagos");