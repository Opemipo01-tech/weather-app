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

async function weather(location) {
    const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${encodeURIComponent(location)}?key=M8LUY8D9VK8BV8BFKCACRX8T4`;

    const api = await fetch(url);
    const data = await api.json();

    console.log(data);
}

weather("ikorodu")