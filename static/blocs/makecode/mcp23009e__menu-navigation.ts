function dessiner_menu(choix: number) {
    screen.clear()
    screen.title("MENU")
    screen.menu(["Batterie", "Pression", "Humidité"], Math.trunc(choix))
    screen.subtitle("Droite : voir")
}
function dessiner_mesure(choix: number) {
    screen.clear()
    if (choix == 0) {
        screen.title("Batterie")
        screen.value(sensors.battery(BatteryValue.Charge), "%")
    } else if (choix == 1) {
        screen.title("Pression")
        screen.value(Math.round(sensors.pressure()), "hPa")
    } else {
        screen.title("Humidité")
        screen.value(Math.round(sensors.humidity()), "%")
    }
    screen.subtitle("Gauche : retour")
}
let bouton = 0
let choix = 0
dessiner_menu(choix)
forever(function () {
    bouton = buttons.nextPress()
    if (bouton == buttons.button(BoardButton.Up)) {
        choix = (choix + 2) % 3
        dessiner_menu(choix)
    } else if (bouton == buttons.button(BoardButton.Down)) {
        choix = (choix + 1) % 3
        dessiner_menu(choix)
    } else if (bouton == buttons.button(BoardButton.Right)) {
        dessiner_mesure(choix)
    } else if (bouton == buttons.button(BoardButton.Left)) {
        dessiner_menu(choix)
    }
})
