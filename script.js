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

async function weather() {

    const tag = weatherInput.value;
    const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${encodeURIComponent(tag)}?key=M8LUY8D9VK8BV8BFKCACRX8T4`;

    const api = await fetch(url);
    const data = await api.json();

    console.log(data);
    
    const cleanData = simplifiedWeather(data);
    console.log(cleanData);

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

   const result = await weather();
    console.log(result);
})