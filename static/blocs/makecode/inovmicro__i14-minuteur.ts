function afficher_menu() {
    screen.clear()
    screen.title("Minuteur")
    screen.text("Choisir :", ScreenPlace.Center)
    screen.subtitle("A : 3 min" + extras.newLine() + "B : 6 min" + extras.newLine() + "MENU : 9 min")
}
function minutes_choisies(bouton: number) {
    if (bouton == buttons.button(BoardButton.A)) {
        return 3
    }
    if (bouton == buttons.button(BoardButton.B)) {
        return 6
    }
    if (bouton == buttons.button(BoardButton.Menu)) {
        return 9
    }
    return 0
}
function afficher_temps(restant_ms: number, duree_ms: number) {
    let secondes = Math.trunc((restant_ms + 999) / 1000)
    let texte = "0" + Math.trunc(secondes / 60) + ":"
    if ((secondes % 60 + 60) % 60 < 10) {
        texte = texte + "0"
    }
    texte = texte + (secondes % 60 + 60) % 60
    screen.clear()
    screen.title("Minuteur")
    screen.text(texte, ScreenPlace.Center, 2)
    screen.textAt("Temps restant", screen.info(ScreenInfo.CenterX) - screen.textWidth("Temps restant", 1) / 2, screen.toPixels(40), 1, 0xffffff, ScreenUnit.Pixels)
    screen.bar(restant_ms, duree_ms)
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
function jouer_note(frequence: number, duree_ms: number, silence_ms: number) {
    music.tone(frequence, duree_ms)
    pause(duree_ms + silence_ms)
}
function sonner_alarme() {
    screen.clear()
    screen.title("Minuteur")
    screen.text("00:00", ScreenPlace.Center, 2)
    screen.subtitle("Temps écoulé !")
    for (let i = 0; i < 3; i++) {
        jouer_note(880, 150, 80)
        jouer_note(660, 150, 80)
        jouer_note(440, 300, 200)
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
