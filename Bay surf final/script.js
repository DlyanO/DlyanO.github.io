
const spots = { 
    "Ocean Beach North": { lat: 37.78, lon: -122.51, coast: 270 }, 
    "Ocean Beach Central": { lat: 37.76, lon: -122.51, coast: 270 }, 
    "Ocean Beach South": { lat: 37.74, lon: -122.51, coast: 270 }, 
    "Bolinas": { lat: 37.91, lon: -123.68, coast: 290 }, 
    "Fort Point": { lat: 37.81, lon: -122.48, coast: 315 },
    "Cronkhite": { lat: 37.83, lon: -122.54, coast: 290 }, 
    "Muir Beach": { lat: 37.86, lon: -122.58, coast: 290 }, 
    "North Point Reyes Beach": { lat: 38.07, lon: -122.88, coast: 270 } 
}; 

const result = document.getElementById("forecastResult"); 
const choice = document.getElementById("spotChoice"); 

function getDirection(degrees) { 
    const directions = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"]; 
    return directions[Math.round(degrees / 45) % 8]; // Finds the closest direction
}

function directionDifference(a, b) { //Compares
    const difference = Math.abs(a - b); //difference
    return Math.min(difference, 360 - difference); // subtracts the line above from  360
} 

function getWindType(wind, coast) { 
    if (!Number.isFinite(wind)) return "Unavailable"; // says unavailibe if wind is not working
    if (directionDifference(wind, coast) <= 45) return "Onshore";
    if (directionDifference(wind, (coast + 180) % 360) <= 45) return "Offshore"; 
    return "Cross-shore"; 
} 

function getRating(windType, windSpeed, period) { 
    if (!Number.isFinite(windSpeed) || !Number.isFinite(period)) return "Unavailable"; 
    if (windType === "Onshore" || windSpeed >= 28) return "Bad"; 
    if (windType === "Offshore" && windSpeed <= 8 && period >= 14) return "Perfect"; 
    return "Fine"; 
} 

function showValue(value, unit) { 
    if (!Number.isFinite(value)) return "Unavailable"; 
    return value + unit; 
} 

async function loadForecast() { 
    if (!result || !choice) return; //  page elements are missing

    const spotName = choice.value; // selects the beach that you chose
    const spot = spots[spotName]; // cordintis

    if (!spot) { // make sure spt is on list
        result.textContent = "Please choose a main surf spot."; 
        return; 
    } 

    result.textContent = "Loading conditions..."; 

    try { 
        const marineURL = `https://marine-api.open-meteo.com/v1/marine?latitude=${spot.lat}&longitude=${spot.lon}&current=wave_height,wave_direction,wave_period,swell_wave_height,swell_wave_direction,swell_wave_period&length_unit=imperial&timezone=America%2FLos_Angeles`; 
        const windURL = `https://api.open-meteo.com/v1/forecast?latitude=${spot.lat}&longitude=${spot.lon}&current=wind_speed_10m,wind_direction_10m&wind_speed_unit=mph&timezone=America%2FLos_Angeles`; 

        const responses = await Promise.all([fetch(marineURL), fetch(windURL)]); // checks both forecasts
        if (!responses[0].ok || !responses[1].ok) throw new Error("Forecast request failed"); 

        const marine = await responses[0].json(); 
        const weather = await responses[1].json(); 
        if (!marine.current || !weather.current) throw new Error("Forecast information missing"); 

        const wave = marine.current.wave_height; 
        const waveDirection = marine.current.wave_direction; 
        const period = marine.current.wave_period; 
        const swell = marine.current.swell_wave_height;
        const swellDirection = marine.current.swell_wave_direction; 
        const swellPeriod = marine.current.swell_wave_period; 
        const wind = weather.current.wind_speed_10m; 
        const windDirection = weather.current.wind_direction_10m; 

        const windType = getWindType(windDirection, spot.coast); //onshore or offshore
        const rating = getRating(windType, wind, period); // condition rating

        result.innerHTML = ` 
            <h2>${spotName}</h2>
            <h3>Conditions: ${rating}</h3>
            <p>Wind: ${getDirection(windDirection)} - ${showValue(wind, " mph")}</p>
            <p>Wind type: ${windType}</p>
            <p>Swell size: ${showValue(swell, " ft")}</p>
            <p>Swell direction: ${getDirection(swellDirection)}</p>
            <p>Swell period: ${showValue(swellPeriod, " seconds")}</p>
            <p>Updated: ${weather.current.time || "Unavailable"}</p>
        `; 
    } catch (error) { //if failed forcast
        result.textContent = "Conditions could not load. Please try again."; 
        console.log(error); 
    } 
} // 

const requestedSpot = new URLSearchParams(window.location.search).get("spot"); // Reads the beach clicked on the last page

if (choice && spots[requestedSpot]) choice.value = requestedSpot; // Selects the beach 

if (choice) choice.addEventListener("change", loadForecast); // Loads a new forecast 

loadForecast(); // Loads the selected beach forecast when the page opens
