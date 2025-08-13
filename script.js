const API_KEY = '44a6be867b6ea873cd9089edfd4606d3';
const API_URL = 'https://api.openweathermap.org/data/2.5/weather';

const locationInput = document.getElementById('locationInput');
const searchButton = document.getElementById('searchButton');
const locationData = document.getElementById('location');
const temperatureData = document.getElementById('temperature');
const descriptionData = document.getElementById('description');

searchButton.addEventListener('click', () => {
    const location = locationInput.value;
    if (location) {
        fetchWeather(location);
    } else {
			alert('City not found. Please try again.');
    }
});

function fetchWeather(location) {
    const url = `${API_URL}?q=${location}&appid=${API_KEY}&units=metric`;

    fetch(url)
        .then(response => response.json())
        .then(data => {
            locationData.textContent = data.name;
            descriptionData.textContent = data.weather[0].description;
            temperatureData.textContent = `${data.main.temp}°C`
            
        })
        .catch(error => {
            console.log('Error fetching weather data:', error);
        });
}
