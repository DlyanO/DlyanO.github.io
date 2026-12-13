// This stores the public surf spots.
const publicSpots = [
    "Ocean Beach North",
    "Ocean Beach Central",
    "Ocean Beach South",
    "Fort Point",
    "Cronkhite / Rodeo Beach",
    "Muir Beach",
    "Bolinas",
    "North Point Reyes Beach"
];

// This stores secret spot names and their aliases.
const secretSpots = {
    "deadmans": "Deadmans",
    "deads": "Deadmans",
    "dead": "Deadmans",
    "lizzys": "Lizzys",
    "lizzies": "Lizzys",
    "eagles": "Eagles",
    "eagle": "Eagles",
    "roaches": "Roaches",
    "edwins": "Edwins",
    "rca": "RCA",
    "drakes estero": "The Estero",
    "drakes": "The Estero",
    "drake": "The Estero",
    "estero": "The Estero"
};

// This stores the approximate locations of the spots.
const spotLocations = {
    "ocean beach north": [37.7694, -122.5107],
    "ocean beach central": [37.7595, -122.5100],
    "ocean beach south": [37.7445, -122.5100],
    "fort point": [37.8103, -122.4770],
    "cronkhite / rodeo beach": [37.8290, -122.5360],
    "muir beach": [37.8620, -122.5790],
    "bolinas": [37.9094, -122.6860],
    "north point reyes beach": [38.0710, -122.8300],
    "deadmans": [37.8103, -122.4770],
    "lizzys": [37.8103, -122.4770],
    "eagles": [37.8103, -122.4770],
    "roaches": [37.8103, -122.4770],
    "edwins": [37.9094, -122.6860],
    "rca": [37.9094, -122.6860],
    "the estero": [38.0900, -122.9000]
};

// This makes it easier to store the condition rules.
function makeRule(wind, speed, swell, period, height, tide) {
    return {
        wind: wind.split("|"),
        speed: speed.split("|"),
        swell: swell.split("|"),
        period: period.split("|"),
        height: height.split("|"),
        tide: tide.split("|")
    };
}

// This stores the condition rules for each spot.
const conditionRules = {

    // Ocean Beach North, Central, and South use the same rules.
    "ocean": {
        "Perfect": makeRule(
            "E",
            "Under 5 mph|Around 5 mph|5–10 mph",
            "NW|SW|W|North/South mix",
            "15–20 seconds",
            "3–4 ft|4–6 ft|6–8 ft|8–10 ft|10+ ft",
            "Super low|Low|Mid|High"
        ),
        "Good": makeRule(
            "NE|SE",
            "10–15 mph|15–20 mph|20+ mph",
            "W|N|S",
            "10–12 seconds|12–15 seconds|15–20 seconds",
            "2–3 ft|3–4 ft|4–6 ft",
            "Low|Mid|High"
        ),
        "Fine": makeRule(
            "S|N",
            "5–10 mph|10–15 mph|15–20 mph|20+ mph",
            "N|W",
            "10–12 seconds|12–15 seconds",
            "Under 2 ft|10+ ft|8–10 ft",
            "Super low|Super high"
        ),
        "Bad": makeRule(
            "W|SW|NW",
            "10–15 mph|15–20 mph|20+ mph",
            "Any direction",
            "Under 10 seconds|10–12 seconds",
            "Under 2 ft|2–3 ft|6–8 ft|8–10 ft|10+ ft",
            "Any tide"
        )
    },

    // Fort Point and its shared secret spot profiles.
    "fort": {
        "Perfect": makeRule(
            "S|SE|SW",
            "Under 5 mph|Around 5 mph|5–10 mph|10–15 mph|15–20 mph",
            "NW|N|W",
            "15–20 seconds|20–25 seconds",
            "6–8 ft|8–10 ft|10+ ft",
            "Super low"
        ),
        "Good": makeRule(
            "SW|SE",
            "15–20 mph|20+ mph",
            "N|W",
            "10–12 seconds|12–15 seconds",
            "2–3 ft|3–4 ft|4–6 ft",
            "Low|Mid"
        ),
        "Fine": makeRule(
            "E|W",
            "15–20 mph|20+ mph",
            "W|SW",
            "10–12 seconds",
            "Under 2 ft|2–3 ft",
            "Mid"
        ),
        "Bad": makeRule(
            "N",
            "15–20 mph|20+ mph",
            "Any direction",
            "Under 10 seconds|10–12 seconds",
            "Under 2 ft|8–10 ft|10+ ft",
            "Super high|High"
        )
    },

    // Cronkhite and Rodeo Beach conditions.
    "cronkhite": {
        "Perfect": makeRule(
            "NE|E",
            "Under 5 mph|Around 5 mph|5–10 mph|10–15 mph",
            "N|North/South mix|S|SW|NW|W",
            "12–15 seconds|15–20 seconds|20–25 seconds",
            "3–4 ft|4–6 ft|6–8 ft|8–10 ft",
            "Low|Mid|Super low"
        ),
        "Good": makeRule(
            "E|SE",
            "15–20 mph|20+ mph",
            "N|W|NW",
            "10–12 seconds|12–15 seconds",
            "2–3 ft|3–4 ft|4–6 ft",
            "Super low|High|Super high"
        ),
        "Fine": makeRule(
            "N|SE",
            "10–15 mph|15–20 mph|20+ mph",
            "N|NW",
            "10–12 seconds",
            "Under 2 ft|6–8 ft|8–10 ft|10+ ft",
            "Super high|High"
        ),
        "Bad": makeRule(
            "W|SW|NW",
            "15–20 mph|20+ mph",
            "Any direction",
            "Under 10 seconds|10–12 seconds",
            "Under 2 ft|8–10 ft|10+ ft",
            "Any tide"
        )
    },

    // Muir Beach conditions.
    "muir": {
        "Perfect": makeRule(
            "NE|E",
            "Under 5 mph|Around 5 mph|5–10 mph|10–15 mph",
            "North/South mix",
            "12–15 seconds|15–20 seconds|20–25 seconds",
            "3–4 ft|4–6 ft|6–8 ft|8–10 ft",
            "Low|Mid"
        ),
        "Good": makeRule(
            "E|SE",
            "15–20 mph|20+ mph",
            "N|W|NW",
            "10–12 seconds|12–15 seconds",
            "2–3 ft|3–4 ft",
            "Mid|High"
        ),
        "Fine": makeRule(
            "N|SE",
            "10–15 mph|15–20 mph|20+ mph",
            "N|NW",
            "10–12 seconds",
            "Under 2 ft|6–8 ft|8–10 ft|10+ ft",
            "Super high|High"
        ),
        "Bad": makeRule(
            "W|SW|NW",
            "15–20 mph|20+ mph",
            "Any direction",
            "Under 10 seconds|10–12 seconds",
            "Under 2 ft|8–10 ft|10+ ft",
            "Any tide"
        )
    },

    // Bolinas conditions.
    "bolinas": {
        "Perfect": makeRule(
            "NE|N",
            "Under 5 mph|Around 5 mph|5–10 mph|10–15 mph",
            "SE|S",
            "15–20 seconds|20–25 seconds|25+ seconds",
            "3–4 ft|4–6 ft|6–8 ft|8–10 ft|10+ ft",
            "Super low|Low|Mid"
        ),
        "Good": makeRule(
            "NW|NE",
            "15–20 mph|20+ mph",
            "SW|W",
            "10–12 seconds|12–15 seconds|15–20 seconds",
            "2–3 ft|3–4 ft|4–6 ft",
            "Mid|High"
        ),
        "Fine": makeRule(
            "E|W",
            "10–15 mph|15–20 mph",
            "W|N",
            "10–12 seconds|12–15 seconds",
            "Under 2 ft|10+ ft",
            "Super high|High"
        ),
        "Bad": makeRule(
            "S|SW|SE",
            "15–20 mph|20+ mph",
            "Any direction",
            "Under 10 seconds|10–12 seconds|12–15 seconds",
            "Any size",
            "Any tide"
        )
    },

    // North Point Reyes conditions.
    "pointreyes": {
        "Perfect": makeRule(
            "S|SE|E",
            "Under 5 mph|Around 5 mph|5–10 mph",
            "N|NW|W",
            "12–15 seconds|15–20 seconds|20–25 seconds",
            "2–3 ft|3–4 ft|4–6 ft|6–8 ft|8–10 ft|10+ ft",
            "Super low|Low|Mid"
        ),
        "Good": makeRule(
            "S|SW|E",
            "15–20 mph|20+ mph",
            "N|W",
            "10–12 seconds|12–15 seconds",
            "2–3 ft|3–4 ft|10+ ft",
            "High"
        ),
        "Fine": makeRule(
            "E|W",
            "Under 5 mph|5–10 mph",
            "S|W",
            "Under 10 seconds|10–12 seconds|12–15 seconds",
            "10+ ft",
            "Any tide"
        ),
        "Bad": makeRule(
            "W|N",
            "5–10 mph|10–15 mph|15–20 mph|20+ mph",
            "Any direction",
            "Any period",
            "Any size",
            "Any tide"
        )
    },

    // Edwins conditions.
    "edwins": {
        "Perfect": makeRule(
            "N|NE|NW",
            "Under 5 mph|Around 5 mph|5–10 mph|10–15 mph",
            "S|SW|W",
            "15–20 seconds|20–25 seconds",
            "6–8 ft|8–10 ft",
            "Super low"
        ),
        "Good": makeRule(
            "SE|SW",
            "15–20 mph|20+ mph",
            "NW|W",
            "10–12 seconds|12–15 seconds",
            "2–3 ft|3–4 ft|4–6 ft",
            "Low|Mid"
        ),
        "Fine": makeRule(
            "S|SW|SE",
            "Under 5 mph|Around 5 mph|5–10 mph",
            "W|NW",
            "Under 10 seconds|10–12 seconds",
            "Under 2 ft|2–3 ft|3–4 ft|10+ ft",
            "Mid|High"
        ),
        "Bad": makeRule(
            "S",
            "15–20 mph|20+ mph",
            "Any direction",
            "Any period",
            "Any size",
            "Any tide"
        )
    },

    // RCA conditions.
    "rca": {
        "Perfect": makeRule(
            "S|SE|SW",
            "Under 5 mph|Around 5 mph|5–10 mph",
            "S|SW",
            "15–20 seconds|20–25 seconds",
            "4–6 ft|6–8 ft|8–10 ft|10+ ft",
            "Super low|Low|Mid"
        ),
        "Good": makeRule(
            "NE|NW",
            "15–20 mph|20+ mph",
            "SE|SW",
            "10–12 seconds|12–15 seconds|15–20 seconds",
            "2–3 ft|3–4 ft|4–6 ft",
            "Mid|High"
        ),
        "Fine": makeRule(
            "E|W",
            "10–15 mph|15–20 mph",
            "W|N",
            "10–12 seconds|12–15 seconds",
            "Under 2 ft|10+ ft",
            "Super high|High"
        ),
        "Bad": makeRule(
            "S|SW|SE",
            "15–20 mph|20+ mph",
            "Any direction",
            "Under 10 seconds|10–12 seconds|12–15 seconds",
            "Any size",
            "Any tide"
        )
    },

    // The Estero conditions.
    "estero": {
        "Perfect": makeRule(
            "S|SE|SW",
            "Under 5 mph|Around 5 mph|5–10 mph|10–15 mph",
            "S|SW",
            "15–20 seconds|20–25 seconds",
            "4–6 ft|6–8 ft|8–10 ft",
            "Any tide"
        ),
        "Good": makeRule(
            "NE|NW",
            "15–20 mph|20+ mph",
            "SE|SW|W",
            "10–12 seconds|12–15 seconds",
            "2–3 ft|3–4 ft|4–6 ft",
            "Any tide"
        ),
        "Fine": makeRule(
            "E|W",
            "10–15 mph|15–20 mph",
            "W|N",
            "10–12 seconds|12–15 seconds",
            "Under 2 ft|10+ ft",
            "Any tide"
        ),
        "Bad": makeRule(
            "S|SW|SE",
            "15–20 mph|20+ mph",
            "Any direction",
            "Under 10 seconds|10–12 seconds|12–15 seconds",
            "Any size",
            "Any tide"
        )
    }
};

// This connects each spot to its condition profile.
function getProfile(spotName) {
    const name = spotName.toLowerCase();

    if (name.startsWith("ocean beach")) return "ocean";
    if (name === "fort point") return "fort";
    if (name === "deadmans" || name === "lizzys" ||
        name === "eagles" || name === "roaches") return "fort";
    if (name.includes("cronkhite")) return "cronkhite";
    if (name === "muir beach") return "muir";
    if (name === "bolinas") return "bolinas";
    if (name === "north point reyes beach") return "pointreyes";
    if (name === "edwins") return "edwins";
    if (name === "rca") return "rca";
    if (name === "the estero") return "estero";

    return null;
}

// This converts compass degrees into compass directions.
function getDirection(degrees) {
    if (degrees === null || degrees === undefined) return null;

    const directions = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
    return directions[Math.round(degrees / 45) % 8];
}

// This finds a current reading or uses the first hourly reading.
function getReading(current, hourly, name) {
    if (current && Number.isFinite(current[name])) {
        return current[name];
    }

    if (hourly && hourly[name]) {
        const value = hourly[name].find(function(item) {
            return Number.isFinite(item);
        });

        if (value !== undefined) return value;
    }

    return null;
}

// This changes the live readings into the same format as your rules.
function getWindSpeed(value) {
    if (value === null) return null;
    if (value < 2.5) return "Under 5 mph";
    if (value < 5) return "Around 5 mph";
    if (value < 10) return "5–10 mph";
    if (value < 15) return "10–15 mph";
    if (value < 20) return "15–20 mph";
    return "20+ mph";
}

// This changes wave height into a height range.
function getWaveHeight(value) {
    if (value === null) return null;
    if (value < 2) return "Under 2 ft";
    if (value < 3) return "2–3 ft";
    if (value < 4) return "3–4 ft";
    if (value < 6) return "4–6 ft";
    if (value < 8) return "6–8 ft";
    if (value < 10) return "8–10 ft";
    return "10+ ft";
}

// This changes swell period into a period range.
function getWavePeriod(value) {
    if (value === null) return null;
    if (value < 10) return "Under 10 seconds";
    if (value < 12) return "10–12 seconds";
    if (value < 15) return "12–15 seconds";
    if (value < 20) return "15–20 seconds";
    if (value < 25) return "20–25 seconds";
    return "25+ seconds";
}

// This compares the live readings with your condition rules.
function getConditionRating(profile, readings) {
    const categories = ["Perfect", "Good", "Fine", "Bad"];
    let bestRating = "Not enough data";
    let bestScore = -1;
    let bestMatches = 0;

    categories.forEach(function(category) {
        const rule = profile[category];
        let score = 0;
        let checked = 0;

        Object.keys(rule).forEach(function(field) {
            const reading = readings[field];

            // Tide is skipped until reliable tide data is available.
            if (field === "tide" || reading === null) return;

            checked++;

            if (
                rule[field].includes(reading) ||
                rule[field].includes("Any direction") ||
                rule[field].includes("Any period") ||
                rule[field].includes("Any size")
            ) {
                score++;
            }
        });

        if (checked > 0) {
            const percentage = score / checked;

            if (percentage > bestScore) {
                bestScore = percentage;
                bestRating = category;
                bestMatches = score;
            }
        }
    });

    if (bestScore < 0.5) {
        return "Bad";
    }

    return bestRating;
}

// This searches for a secret spot from the homepage.
function searchSecretSpot() {
    const searchBox = document.getElementById("secretSpotSearch");
    const message = document.getElementById("secretSearchMessage");

    const searchName = searchBox.value.trim().toLowerCase();

    if (searchName === "") {
        message.textContent = "Please enter a secret spot name.";
        return;
    }

    const spotName = secretSpots[searchName];

    if (!spotName) {
        message.textContent =
            "Secret spot not found. Please check spelling and try again.";
        return;
    }

    // This opens the forecast page for the secret spot.
    window.location.href =
        "forecast.html?spot=" + encodeURIComponent(spotName);
}

// This loads the forecast for the selected spot.
async function loadForecast(spotName) {
    const title = document.getElementById("spotTitle");
    const ratingBox = document.getElementById("conditionRating");
    const resultBox = document.getElementById("forecastResult");

    title.textContent = spotName;
    ratingBox.innerHTML = "<p>Checking conditions...</p>";
    resultBox.innerHTML = "<p>Loading live forecast...</p>";

    const location = spotLocations[spotName.toLowerCase()];

    if (!location) {
        resultBox.innerHTML = "<p>Spot location could not be found.</p>";
        return;
    }

    try {
        // This requests the wind information.
        const weatherURL =
            "https://api.open-meteo.com/v1/forecast?latitude=" +
            location[0] +
            "&longitude=" +
            location[1] +
            "&current=wind_speed_10m,wind_direction_10m" +
            "&hourly=wind_speed_10m,wind_direction_10m" +
            "&wind_speed_unit=mph&timezone=auto";

        // This requests the wave information.
        const waveURL =
            "https://marine-api.open-meteo.com/v1/marine?latitude=" +
            location[0] +
            "&longitude=" +
            location[1] +
            "&current=wave_height,wave_direction,wave_period" +
            "&hourly=wave_height,wave_direction,wave_period" +
            "&length_unit=imperial&timezone=auto";

        // This sends both forecast requests.
        const responses = await Promise.all([
            fetch(weatherURL),
            fetch(waveURL)
        ]);

        if (!responses[0].ok || !responses[1].ok) {
            throw new Error("Forecast could not load.");
        }

        // This reads the forecast information.
        const weatherData = await responses[0].json();
        const waveData = await responses[1].json();

        // This gets the current wind and wave readings.
        const windSpeed = getReading(
            weatherData.current, weatherData.hourly, "wind_speed_10m"
        );

        const windDirection = getReading(
            weatherData.current, weatherData.hourly, "wind_direction_10m"
        );

        const waveHeight = getReading(
            waveData.current, waveData.hourly, "wave_height"
        );

        const waveDirection = getReading(
            waveData.current, waveData.hourly, "wave_direction"
        );

        const wavePeriod = getReading(
            waveData.current, waveData.hourly, "wave_period"
        );

        // This prepares the readings for the rating system.
        const readings = {
            wind: getDirection(windDirection),
            speed: getWindSpeed(windSpeed),
            swell: getDirection(waveDirection),
            period: getWavePeriod(wavePeriod),
            height: getWaveHeight(waveHeight),
            tide: null
        };

        // This finds the correct condition rules for the spot.
        const profileName = getProfile(spotName);
        const profile = conditionRules[profileName];

        // This calculates the rating from the available readings.
        const rating = getConditionRating(profile, readings);

        // This displays the rating.
        ratingBox.innerHTML = `
            <h3>Surf Rating: ${rating}</h3>
            <p>Based on the live wind and wave readings.</p>
            <p>Tide has not been included because reliable tide information
            is not connected yet.</p>
        `;

        // This displays the live forecast measurements.
        resultBox.innerHTML = `
            <h3>Current Conditions</h3>
            <p><strong>Wind direction:</strong> ${readings.wind || "Unavailable"}</p>
            <p><strong>Wind speed:</strong> ${windSpeed === null ? "Unavailable" : windSpeed + " mph"}</p>
            <p><strong>Swell direction:</strong> ${readings.swell || "Unavailable"}</p>
            <p><strong>Wave height:</strong> ${waveHeight === null ? "Unavailable" : waveHeight + " ft"}</p>
            <p><strong>Swell period:</strong> ${wavePeriod === null ? "Unavailable" : wavePeriod + " seconds"}</p>
            <p><strong>Tide:</strong> Not available yet</p>
        `;

        // This adds a special note for Roaches.
        if (spotName === "Roaches") {
            resultBox.innerHTML +=
                "<p><strong>Special note:</strong> Fort Point needs to be really big for Roaches to work.</p>";
        }

    } catch (error) {
        ratingBox.innerHTML = "<p>Conditions could not be checked.</p>";
        resultBox.innerHTML =
            "<p>Sorry, the live forecast could not load. Please try again later.</p>";
    }
}

// This checks whether the user arrived from a spot button.
window.addEventListener("DOMContentLoaded", function() {
    const page = window.location.pathname;
    const parameters = new URLSearchParams(window.location.search);
    const selectedSpot = parameters.get("spot");

    // This automatically loads the selected forecast.
    if (page.endsWith("forecast.html") && selectedSpot) {
        loadForecast(selectedSpot);
    }
});