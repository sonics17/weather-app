"use strict"

const input = document.querySelector('#search-input');
const searchButton = document.querySelector('.search button');
const weatherImage = document.querySelector('.weather-icon');
const city = document.querySelector('.city');
const temperature = document.querySelector('.temperature span');
const detailsItems = document.querySelectorAll('.details__item');
const humidityValue = detailsItems[0].querySelector('.details__value span');
const windValue = detailsItems[1].querySelector('.details__value span');

const apiKey = '15824613f7698ce6e6add979db41d1fc';
const apiUrl = 'https://api.openweathermap.org/data/2.5/weather?units=metric';

const errorMessage = document.querySelector('.error-message');

const START_WEATHER = {
  'src': './images/start.png',
  'city': 'city',
  'temperature': '--',
  'humidity': '0',
  'wind': '0'
};

function renderWeather(weatherObj) {
  weatherImage.src = weatherObj.src;
  city.textContent = weatherObj.city;
  temperature.textContent = weatherObj.temperature;
  humidityValue.textContent = weatherObj.humidity;
  windValue.textContent = weatherObj.wind;
}

function changeImageSrc(type) {
  console.log(type);
  let src;
  switch (type) {
    case 'Thunderstorm':
      src = './images/thunderstorm.png';
      break;
    case 'Drizzle':
      src = './images/drizzle.png';
      break;
    case 'Rain':
      src = './images/rain-2.png';
      break;
    case 'Snow':
      src = './images/snow-2.png';
      break;
    case 'Mist':
    case 'Fog':
    case 'Smoke':
    case 'Haze':
    case 'Dust':
    case 'Sand':
    case 'Ash':
    case 'Squall':
    case 'Tornado':
      src = './images/mist.png';
      break;
    case 'Clear':
      src = './images/clear.png';
      break;
    case 'Clouds':
      src = './images/cloudy.png';
      break;
    default:
      src = './images/start.png';
      break;
  }
  return src;
}

function showErrorMessage() {
  errorMessage.textContent = 'City not found. Try again.';
  errorMessage.classList.remove('hidden');
  errorMessage.classList.add('flicker');
}
function removeErrorMessage() {
  errorMessage.textContent = '';
  errorMessage.classList.add('hidden');
  errorMessage.classList.remove('flicker');
}

async function fetchWeatherData(cityName) {
  const response = await fetch(apiUrl + `&q=` + cityName + `&appid=${apiKey}`);

  if (!response.ok) throw new Error('Error ' + response.status);
  
  return await response.json();
}

async function getWeather(cityName) {
  try {
    const data = await fetchWeatherData(cityName);

    const currentWeather = {
      'src': changeImageSrc(data.weather[0].main),
      'city': data.name,
      'temperature': Math.floor(data.main.temp),
      'humidity': data.main.humidity,
      'wind': Math.round(data.wind.speed)
    };

    renderWeather(currentWeather);
    removeErrorMessage();

    localStorage.setItem('city', cityName);

  } catch (error) {
    showErrorMessage();
  }
}

function handleSearch() {
  const cityName = input.value.trim();
  if (!cityName) return;
  getWeather(cityName);
  input.value = '';
  input.focus();
}

searchButton.addEventListener('click', handleSearch);

input.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    handleSearch();
  };
});

document.addEventListener('DOMContentLoaded', () => {
  removeErrorMessage();
  let savedCity = localStorage.getItem('city');
  savedCity ? getWeather(savedCity) : renderWeather(START_WEATHER);
});