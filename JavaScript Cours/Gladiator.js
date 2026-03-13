let Gladiator1 = {
    name: "Gladiator1",
    hp: 500,
    dmg: 30,
    precision: 0.6,
}
let Gladiator2 = {
    name: "Gladiator2",
    hp: 500,
    dmg: 50,
    precision: 0.3,
}

function attack(attacker, attacked) {

    console.log(attacker.name + " attacked " + attacked.name + " for " + attacker.dmg + " damage")
    attacked.hp -= attacker.dmg
    if (attacked.hp > 0) {
        console.log(attacked.name + " is now " + attacked.hp + " hp!")
    } else {
        console.log(attacked.name + " is now dead!")
        console.log(attacker.name + " is the winner")
    }
}

function precision(attacker, attacked) {
    let precisionNb = Math.random()
    if (precisionNb < attacker.precision) {
        attack(attacker, attacked)
    } else {
        console.log(attacker.name + " missed his attack ")
    }
}

while (Gladiator1.hp > 0 && Gladiator2.hp > 0) {
    if (Gladiator1.hp > 0) {
        precision(Gladiator1, Gladiator2)
        if (Gladiator2.hp > 0) {
            precision(Gladiator2, Gladiator1)
        }
    }
}
