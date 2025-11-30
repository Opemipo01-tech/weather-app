// function weather (location) {
//     const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${encodeURIComponent(location)}?key=M8LUY8D9VK8BV8BFKCACRX8T4` ;
    
//     const api = fetch(url)
//     api.then(response => {
//         return response.json();
//     }) 
//     .then(data => {
//         console.log(data);
//     })
//     .catch(error => {
//         console.log("Error Happened:", error);
//     }
//     )
// }

// weather("adamo");
const weatherInput = document.querySelector("#location-input");
const getWeather = document.querySelector("button");
const appForm = document.querySelector("#weather-form");
const weatherResult = document.querySelector("#weather-result");
const loader = document.querySelector("h2");
const loaderGif = document.querySelector(".loader");


async function weather() {

    const tag = weatherInput.value;
    const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${encodeURIComponent(tag)}?key=M8LUY8D9VK8BV8BFKCACRX8T4`;

    const api = await fetch(url);
    const data = await api.json();

    // console.log(data);
    
    const cleanData = simplifiedWeather(data);
    // console.log(cleanData);

    return cleanData;
}

// weather("ikorodu");

function simplifiedWeather(data) {

    const current = data.currentConditions;

    const simplified = {
        location: data.address,
        temperature: current.temp,
        humidity: current.humidity,
        windspeed: current.windspeed,
        description: current.conditions
    };

    return simplified;
}


getWeather.addEventListener("click",async (e) => { 
   e.preventDefault();

   loaderGif.style.display = "block";
   loader.style.display = "block";

   appForm.style.display = "none";
   const result = await weather();

   loaderGif.style.display = "none";
   loader.style.display = "none";


        weatherResult.textContent = "";

        const icon = document.createElement("img");
        icon.src = loadWeatherIcon(result.description);
        icon.alt = result.description;
        icon.style.width = "80px";
        icon.style.height = "80px";
        icon.style.display = "inline";

        const location = document.createElement("p");
        const temperature = document.createElement("p");
        const humidity = document.createElement("p");
        const windspeed = document.createElement("p");
        const description = document.createElement("p");

        location.textContent = `Location: ${result.location}`
        temperature.textContent =`Temperature: ${result.temperature}°C`
        humidity.textContent = `Humidity: ${result.humidity}%`
        windspeed.textContent = `Windspeed: ${result.windspeed}km/h`
        description.textContent = `Description: ${result.description}`

        weatherResult.appendChild(icon);

        weatherResult.appendChild(location);
        weatherResult.appendChild(temperature);
        weatherResult.appendChild(humidity);
         weatherResult.appendChild(windspeed);
         weatherResult.appendChild(description);
    console.log(result);

});

function loadWeatherIcon(condition) {
        let keyword = "sunny";

const lowerCondition = condition.toLowerCase();

if (lowerCondition.includes("cloud")) {
    keyword = "cloudy";
} else if (lowerCondition.includes("rain")) {
    keyword = "rain";
} else if (lowerCondition.includes("clear")) {
    keyword = "sunny";
} else if (lowerCondition.includes("storm")) {
    keyword = "storm";
} 

return `./icons/${keyword}.png`
}