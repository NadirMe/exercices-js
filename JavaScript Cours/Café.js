let coffee = 150
let water = 200
let money = 0

const coffeeNeeded = 8
const waterNeeded = 60
const price = 1.45

const customerNb = prompt("Nombre de clients")

for (i = 1; i <= customerNb; i++) {
    console.log("Préparation du café n°" + i)
    console.log("Café distribué !")
    coffee -= coffeeNeeded
    water -= waterNeeded
    money += price
    console.log(money)
    console.log("Eau restant : " + water + "ml, Café restant : " + coffee + "g, Argent gagné : " + money + "€")
    if (coffee < coffeeNeeded || water < waterNeeded) {
        console.log(i + " cafés distribués, " + (customerNb - i) + " Client non servis, " + water + "ml d'eau restante, " + coffee + "g de Café moulu restant et " + money + "€ gagné !")
        break
    }
    if (i == customerNb) {
        console.log(i + " cafés distribués, " + (customerNb - i) + " Client non servis, " + water + "ml d'eau restante, " + coffee + "g de Café moulu restant et " + money + "€ gagné !")
    }
}