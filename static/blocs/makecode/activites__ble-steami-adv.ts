function centrer_x(gabarit: string) {
    return Math.floor((screen.info(ScreenInfo.Width) - gabarit.length * 8) / 2)
}
let distance_locale = 0
let cartes: string[] = []
let lignes: string[] = []
let mm = 0
let hauteur_ligne = 0
let y = 0
let nom_carte = radio.name()
console.log("Nom de la carte : " + nom_carte)
radio.setInterval(150)
radio.listen(true)
forever(function () {
    distance_locale = sensors.distance(DistanceUnit.Millimeters)
    radio.announceNumber(distance_locale)
    cartes = radio.boardsNearby()
    for (let nom of cartes) {
        if (radio.hasNews(nom) && radio.isHeard(nom)) {
            console.log("Reçu de " + nom + " : " + radio.numberOf(nom) + " mm")
        }
    }
    lignes = []
    for (let nom of cartes) {
        mm = radio.numberOf(nom)
        if (lignes.length < 4 && radio.isHeard(nom)) {
            lignes.push(nom.substr(nom.length - 4, 4) + ": " + mm)
        }
    }
    hauteur_ligne = screen.textHeight(1) + screen.toPixels(2)
    screen.clear()
    screen.text(nom_carte, ScreenPlace.Top)
    screen.textAt("Moi : " + distance_locale, centrer_x("Moi : XXX"), screen.toPixels(34), 1, 0xffffff, ScreenUnit.Pixels)
    y = screen.toPixels(50)
    for (let ligne of lignes) {
        screen.textAt(ligne, centrer_x("XXXX: XXX"), y, 1, 0xffffff, ScreenUnit.Pixels)
        y = hauteur_ligne + y
    }
    pause(200)
})
