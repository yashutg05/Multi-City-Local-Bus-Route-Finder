// Store bus information
const buses = [
    {
        busName: "City Bus 1",
        type: "Government",
        city:"Davangere",
        from: "Railway Station",
        to: "Bapuji Nagar"
    },
    {
        busName: "City Bus 2",
        type: "Private",
        city:"Davangere",
        from: "Railway Station",
        to: "Nutana College"
    },
    {
        busName: "City Bus 3",
        type: "Private",
        city:"Davangere",
        from: "Bus Stand",
        to: "BIET Road"
    },
    {
        busName: "City Bus 4",
        type: "Private",
        city:"Davangere",
        from: "Nutana College",
        to: "UBDT College"
    }
];

const fromInput = document.getElementById("from");
const toInput = document.getElementById("to");
const cityInput = document.getElementById("city");

const fromOptions = document.getElementById("fromOptions");
const toOptions = document.getElementById("toOptions");

cityInput.addEventListener("change", function () {

    const selectedCity = cityInput.value;

    fromInput.value = "";
    toInput.value = "";

    fromOptions.innerHTML = "";
    toOptions.innerHTML = "";

    if (locations[selectedCity]) {

        locations[selectedCity].forEach(function(location) {

            fromOptions.innerHTML +=
                `<option value="${location}">`;

            toOptions.innerHTML +=
                `<option value="${location}">`;

        });
    }
});

const locations = {
    Davangere: [
        "Railway Station",
        "Bapuji Nagar",
        "Nutana College",
        "Bus Stand",
        "BIET Road",
        "UBDT College"
    ],

    Mysuru: [
        "Mysuru City Bus Stand",
        "KRS Dam",
        "Metagalli",
        "Pump House",
        "Hardinge Circle",
        "Nazarbad",
        "Nanju Malige",
        "Sterling Talkies",
        "JP Nagar",
        "Mysuru Palace",
        "Gayathri Devi Temple",
        "Gandhivana",
        "Mysuru Zoo",
        "Chamundi Hills",
        "Tavarekatte",
        "Nanjangud",
        "Suttur"
    ],

    Hyderabad: [
        "Secunderabad Station",
        "Charminar",
        "Barkatpura",
        "Gowliguda",
        "Nayapul",
        "Mehdipatnam",
        "Osmangunj",
        "Gandhi Bhavan",
        "Lakdikapul",
        "Afzalgunj",
        "Azampura",
        "Chadarghat",
        "Fever Hospital",
        "Nalgonda",
        "Malakpet Bazar",
        "Golnaka",
        "Amberpet",
        "Modern Foods",
        "Uppal",
        "Nampally",
        "Moosapet",
        "Ameerpet",
        "MGBS"
    ],

    Bengaluru: [
        "Majestic",
        "Whitefield",
        "Trinity Circle",
        "Halasuru",
        "Marathahalli",
        "ITPL",
        "Silk Board",
        "HSR Layout",
        "Karthik Nagar",
        "Benniganahalli",
        "Ramamurthy Nagar",
        "Hennur Cross",
        "Hebbal"
    ],

    Chennai: [
        "CBMT koyambedu",
        "Broadway",
        "Central Station",
        "Tambaram",
        "Guidandy",
        "T.Nagar",
        "Vadapalani",
        "Adyar",
        "Velachery",
        "Saidapet",
        "Chromepet",
        "Marina Beach",
        "Tidel Park",
        "Perungudi",
        "Sholinganallur",
    ]
    
};

cityInput.addEventListener("change", function () {

    let selectedCity = cityInput.value;

    fromInput.innerHTML = '<option value="">Select starting point</option>';
    toInput.innerHTML = '<option value="">Select destination</option>';

    if (locations[selectedCity]) {

        locations[selectedCity].forEach(function (location) {

            fromInput.innerHTML +=
                `<option value="${location}">${location}</option>`;

            toInput.innerHTML +=
                `<option value="${location}">${location}</option>`;

        });

    }

});

// Listen for form submission
form.addEventListener("submit", function(event) {

    event.preventDefault();

    // Get entered locations
    let from = fromInput.value.trim();
    let to = toInput.value.trim();
    let selectedCity = cityInput.value;

    console.log("From:", from);
    console.log("To:", to);

    // Check if locations are the same
    if (from.toLowerCase() === to.toLowerCase()) {

        result.textContent =
            "Starting point and destination cannot be the same.";

    } else {

        // Find matching buses
        let matchingBuses = buses.filter(function(bus) {

            return bus.city === selectedCity && bus.from.toLowerCase() === from.toLowerCase() &&
                   bus.to.toLowerCase() === to.toLowerCase();

        });

        // Display matching buses
        if (matchingBuses.length > 0) {

            result.innerHTML = "";

            matchingBuses.forEach(function(bus) {

                result.innerHTML +=
                    "<p>Bus: " + bus.busName +
                    "<br>Type: " + bus.type + "</p>";

            });

        } else {

            result.textContent =
                "No buses found for this route.";

        }
    }
});