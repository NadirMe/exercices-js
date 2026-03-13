let Nadir = {
    name: "Nadir",
    age: 19,
    sentMsg: false,
}
let Jean = {
    name: "Jean",
    age: 22,
    sentMsg: false,
}
let Pierre = {
    name: "Pierre",
    age: 23,
    sentMsg: false,
}
let Elisa = {
    name: "Elisa",
    age: 16,
    sentMsg: false,
}
let personnes = [Nadir, Jean, Pierre, Elisa]
let mineures = []

personnes.forEach(function (personne) {
    if (personne.age >= 18) {
        personne.sentMsg = true
    } else {
        mineures.push(personne.name)
    }
});
console.log("Tous les messages ont été envoyés, sauf aux personnes mineures suivantes : " + mineures)