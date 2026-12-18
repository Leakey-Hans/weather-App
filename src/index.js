import './styles.css';


//Weather Icons assets
import clearDay from './assets/weather-icons/sunny.png';
import clearNight from './assets/weather-icons/clear-night.png';
import cloudy from './assets/weather-icons/clouds-day.png';
import partlyCloudyDay from './assets/weather-icons/partly-cloudy-day.png';
import partlyCloudyNight from './assets/weather-icons/clear-night.png';
import rain from './assets/weather-icons/stormy-weather.png';
import showersDay from './assets/weather-icons/light-rain-day.png';
import showersNight from './assets/weather-icons/light-rain-night.png';
import thunderRain from './assets/weather-icons/stormy-weather.png';
import snow from './assets/weather-icons/snow.png';
import fog from './assets/weather-icons/fog.png';
import wind from './assets/weather-icons/windy-weather.png';

const icons  = {
    'clear-day': clearDay,
    'clear-night': clearNight,
    'cloudy': cloudy,
    'partly-cloudy-day': partlyCloudyDay,
    'partly-cloudy-night': partlyCloudyNight,
    'rain': rain,
    'showers-day': showersDay,
    'showers-night': showersNight,
    'thunder-rain': thunderRain,
    'thunder-showers-day': thunderRain,
    'thunder-showers-night': thunderRain,
    'snow': snow,
    'snow-showers-day': snow,
    'snow-showers-night': snow,
    'fog': fog,
    'wind': wind,
};


const searchForm = document.querySelector('.form');
const input = document.querySelector('.form-input');
const loader = document.querySelector('#loader-dots');

// Update Figures

const locationDiv = document.querySelector('.location');
const temperatureDiv = document.querySelector('.temperature');
const descriptionDiv = document.querySelector('.description');
const windSpeed = document.querySelector('.wind-speed');
const humidity = document.querySelector('.humidity');
const uvIndex = document.querySelector('.uv-index');
const timeZone = document.querySelector('.time-zone');
const dayDescription = document.querySelector('.day-description');
const weatherIcon = document.querySelector('.icon-src');
const dayOneIcon = document.querySelector('.day-one-icon');
const dayTwoIcon = document.querySelector('.day-two-icon');
const dayThreeIcon = document.querySelector('.day-three-icon');
const dayFourIcon = document.querySelector('.day-four-icon');
const dayFiveIcon = document.querySelector('.day-five-icon');
const daySixIcon = document.querySelector('.day-six-icon');
const daySevenIcon = document.querySelector('.day-seven-icon');
const dayOneTemp = document.querySelector('.day-one-temp');
const dayTwoTemp = document.querySelector('.day-two-temp');
const dayThreeTemp = document.querySelector('.day-three-temp');
const dayFourTemp = document.querySelector('.day-four-temp')
const dayFiveTemp = document.querySelector('.day-five-temp');
const daySixTemp = document.querySelector('.day-six-temp');
const daySevenTemp = document.querySelector('.day-seven-temp');

const dayThree = document.querySelector('.day-three');
const dayFour = document.querySelector('.day-four');
const dayFive = document.querySelector('.day-five');
const daySix = document.querySelector('.day-six');
const daySeven = document.querySelector('.day-seven');

const celsiusBtn = document.querySelector('.celcious');
const fahrenheitBtn = document.querySelector('.farenheit');
const dayTemps = [dayOneTemp, dayTwoTemp, dayThreeTemp, dayFourTemp, dayFiveTemp, daySixTemp, daySevenTemp];

let unit = 'C';
let tempsC = null; // stores the original Celsius values from the API

const format = (c) => unit === 'C' ? `${c}°c` : `${(c * 9 / 5 + 32).toFixed(1)}°f`;

function showTemps() {
    if (!tempsC) return;
    temperatureDiv.textContent = format(tempsC.current);
    dayTemps.forEach((el, i) => el.textContent = format(tempsC.days[i]));
}

function setUnit(u) {
    unit = u;
    celsiusBtn.classList.toggle('active', u === 'C');
    fahrenheitBtn.classList.toggle('active', u === 'F');
    showTemps();
}

celsiusBtn.addEventListener('click', () => setUnit('C'));
fahrenheitBtn.addEventListener('click', () => setUnit('F'));

searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const location = input.value;
    getLocationData(location);
})

async function getLocationData(location) {
    loader.classList.remove('hidden');
    clearPage();
    try {
        const response = await fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?unitGroup=metric&key=UDQSX773LTDW79FCD25N7PAW7`);

        const locationData = await response.json();
        console.log(locationData);

        locationDiv.textContent = locationData.resolvedAddress;
        descriptionDiv.textContent = locationData.currentConditions.conditions;
        windSpeed.textContent = `${locationData.currentConditions.windspeed} km/h`;
        humidity.textContent = `${locationData.currentConditions.humidity}%`;
        uvIndex.textContent = locationData.currentConditions.uvindex;
        timeZone.textContent = locationData.timezone;
        dayDescription.textContent = locationData.description;

        tempsC = {
            current: locationData.currentConditions.feelslike,
            days: locationData.days.slice(0, 7).map(d => d.temp),
        };
        showTemps();

        weatherIcon.src = icons[locationData.currentConditions.icon] ?? cloudy; // Fallback when the icon is not available.
        dayOneIcon.src = icons[locationData.days[0].icon] ?? cloudy;
        dayTwoIcon.src = icons[locationData.days[1].icon] ?? cloudy;
        dayThreeIcon.src = icons[locationData.days[2].icon] ?? cloudy;
        dayFourIcon.src = icons[locationData.days[3].icon] ?? cloudy;
        dayFiveIcon.src = icons[locationData.days[4].icon] ?? cloudy;
        daySixIcon.src = icons[locationData.days[5].icon] ?? cloudy;
        daySevenIcon.src = icons[locationData.days[6].icon] ?? cloudy;
        
        dayThree.textContent = `${new Date(locationData.days[2].datetimeEpoch * 1000).toLocaleDateString('en-US', { weekday: 'long'})}`;
        dayFour.textContent = `${new Date(locationData.days[3].datetimeEpoch * 1000).toLocaleDateString('en-US', { weekday: 'long'})}`;
        dayFive.textContent = `${new Date(locationData.days[4].datetimeEpoch * 1000).toLocaleDateString('en-US', { weekday: 'long'})}`;
        daySix.textContent = `${new Date(locationData.days[5].datetimeEpoch * 1000).toLocaleDateString('en-US', { weekday: 'long'})}`;
        daySeven.textContent = `${new Date(locationData.days[6].datetimeEpoch * 1000).toLocaleDateString('en-US', { weekday: 'long'})}`;

    } catch (error) {
        alert(error);
    } finally {
        loader.classList.add('hidden');
        searchForm.reset();
    }
}

function clearPage () {
    tempsC = null;
    locationDiv.innerHTML = '';
    temperatureDiv.innerHTML = '';
    descriptionDiv.innerHTML = '';
    windSpeed.innerHTML = '';
    humidity.innerHTML = '';
    uvIndex.innerHTML = '';
    timeZone.innerHTML = '';
    dayDescription.innerHTML = '';
    weatherIcon.innerHTML = '';
}

