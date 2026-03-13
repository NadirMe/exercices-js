const Apples = ["Pomme Rouge", "Pomme Verte", "Pomme Jaune", "Pomme Rouge", "Pomme Rouge", "Pomme Jaune", "Pomme Verte", "Pomme Rouge", "Pomme Rouge", "Pomme Rouge"]
let Rouge = 0
let Verte = 0
let Jaune = 0
Apples.forEach(function (Apple) {
    if (Apple == "Pomme Rouge") {
        Rouge += 1
    } else if (Apple == "Pomme Verte") {
        Verte += 1
    } else if (Apple == "Pomme Jaune") {
        Jaune += 1
    }
});

console.log(Rouge + " Pomme Rouge, " + Verte + " Pomme Verte, " + Jaune + " Pomme Jaune!")