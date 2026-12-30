function afficher_menu() {
    screen.clear()
    screen.title("Minuteur")
    screen.text("Choisir :", ScreenPlace.Center)
    screen.subtitle("A : 3 min" + extras.newLine() + "B : 6 min" + extras.newLine() + "MENU : 9 min")
}
function minutes_choisies(bouton: number) {
    if (bouton == buttons.button(BoardButton.A)) {
        return 3
    } else if (bouton == buttons.button(BoardButton.B)) {
        return 6
    } else if (bouton == buttons.button(BoardButton.Menu)) {
        return 9
    }
    return 0
}
function deux_chiffres(nombre: number) {
    if (nombre < 10) {
        return "0" + nombre
    }
    return "" + nombre
}
function afficher_temps(restant_ms: number, duree_ms: number) {
    let secondes = Math.ceil(restant_ms / 1000)
    screen.clear()
    screen.title("Minuteur")
    screen.text(deux_chiffres(Math.idiv(secondes, 60)) + ":" + deux_chiffres(secondes % 60), ScreenPlace.Center, 2)
    screen.bar(restant_ms, duree_ms)
    screen.subtitle("Temps restant")
}
function decompter(duree_ms: number) {
    let debut = control.millis()
    let restant_ms = duree_ms
    while (restant_ms > 0) {
        afficher_temps(restant_ms, duree_ms)
        pause(100)
        restant_ms = duree_ms - (control.millis() - debut)
    }
}
function sonner_alarme() {
    screen.clear()
    screen.title("Minuteur")
    screen.text("00:00", ScreenPlace.Center, 2)
    screen.subtitle("Temps écoulé !")
    for (let index = 0; index < 3; index++) {
        music.playTone(880, 150)
        pause(80)
        music.playTone(660, 150)
        pause(80)
        music.playTone(440, 300)
        pause(200)
    }
}
let minutes = 0
forever(function () {
    afficher_menu()
    minutes = minutes_choisies(buttons.nextPress())
    if (minutes > 0) {
        decompter(minutes * 60000)
        sonner_alarme()
    }
})
