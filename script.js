var countryOutput = document.getElementById("country");
var scooterOutput = document.getElementById("scooter");
var objectOutput = document.getElementById("object");
var gameOutput = document.getElementById("game");

var countries = [
    "Chilean",
    "German",
    "Libyan",
    "Madagascan",
    "Mexican",
    "Moroccan",
    "North Korean",
    "Paraguayan",
    "Singaporean",
    "South African",
    "South Korean",
    "Sri Lankan",
    "Ugandan",
    "Uruguayan",
    "American",
    "Venezuelan",
    "Zimbabwean",
    "Argentinian",
    "Australian",
    "Austrian",
    "Belgian",
    "Brazilian",
    "Canadian",
    "Egyptian",
    "Indonesian",
    "Indian",
    "Italian",
    "Russian",
    "Chinese",
    "Congolese",
    "Japanese",
    "Maltese",
    "Burmese",
    "Nepalese",
    "Portuguese",
    "Sudanese",
    "Taiwanese",
    "Vietnamese"
];

var scooters = [
    "Scooter",
    "Headstand"
]

var objects = [
    "Pole",
    "Skates",
    "Skateboard",
    "Net",
    "Glass Pane",
    "Bike",
    "Pin",
    "Bag",
    "Ball",
    "Racket",
    "Paddle",
    "Stick",
    "Glove",
    "Helmet",
    "Goal",
    "Toilet Paper",
    "Plastic Fork",
    "Cucumber",
    "Glue",
    "Phone",
    "Pencil",
    "Scissors",
    "Giraffe",
    "Ring",
    "Waxed Lightly Weathered Cut Copper Stairs"
];

var games = [
    "Ball",
    "Tag",
    "Soccer"
];

function makeGame() {
    countryOutput.innerHTML = countries[Math.floor(Math.random() * countries.length)];
    scooterOutput.innerHTML = scooters[Math.floor(Math.random() * scooters.length)];
    objectOutput.innerHTML = objects[Math.floor(Math.random() * objects.length)];
    gameOutput.innerHTML = games[Math.floor(Math.random() * games.length)];
}
