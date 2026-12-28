let niveau = 0
edge.setPull(EdgePin.P1, EdgePull.Up)
console.log("Relier P1 à GND, pendant 15 secondes")
let dernier = -1
let debut = control.millis()
while (control.millis() - debut < 15000) {
    niveau = edge.read(EdgePin.P1)
    if (niveau != dernier) {
        if (niveau == 0) {
            console.log("P1 relié à GND")
        } else {
            console.log("P1 en l'air")
        }
        dernier = niveau
    }
    pause(20)
}
