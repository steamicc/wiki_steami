function deplacer(i: number, etat: string) {
    if (etat == "Solide") {
        les_x[Math.trunc(i)] = 40 + (12 * (i % 5) + randint(-1, 1))
        les_y[Math.trunc(i)] = 94 - (12 * Math.floor(i / 5) + randint(-1, 1))
    } else if (etat == "Liquide") {
        les_x[Math.trunc(i)] = Math.max(34, Math.min(94, les_x[Math.trunc(i)] + randint(-4, 4)))
        les_y[Math.trunc(i)] = Math.max(70, Math.min(94, les_y[Math.trunc(i)] + randint(-4, 4)))
    } else {
        les_x[Math.trunc(i)] = les_x[Math.trunc(i)] + les_vx[Math.trunc(i)]
        les_y[Math.trunc(i)] = les_y[Math.trunc(i)] + les_vy[Math.trunc(i)]
        if (les_x[Math.trunc(i)] < 38 || les_x[Math.trunc(i)] > 90) {
            les_vx[Math.trunc(i)] = 0 - les_vx[Math.trunc(i)]
        }
        if (les_y[Math.trunc(i)] < 38 || les_y[Math.trunc(i)] > 90) {
            les_vy[Math.trunc(i)] = 0 - les_vy[Math.trunc(i)]
        }
    }
}
let temperature = 0
let etat = ""
let couleur = 0
let les_x: number[] = []
les_x = []
let les_y: number[] = []
les_y = []
let les_vx: number[] = []
les_vx = []
let les_vy: number[] = []
les_vy = []
for (let count = 0; count < 15; count++) {
    les_x.push(64)
    les_y.push(80)
    les_vx.push(randint(-4, 4))
    les_vy.push([-3, -2, 2, 3]._pickRandom())
}
forever(function () {
    temperature = sensors.temperature()
    if (temperature != temperature) {
        screen.clear()
        screen.text("Pas de mesure", ScreenPlace.Center)
    } else {
        if (temperature < 26) {
            etat = "Solide"
            couleur = screen.color(0x5555ff)
        } else if (temperature < 30) {
            etat = "Liquide"
            couleur = screen.color(0xffffff)
        } else {
            etat = "Gaz"
            couleur = screen.color(0xff5555)
        }
        for (let i = 0; i <= 14; i++) {
            deplacer(i, etat)
        }
        screen.clear()
        screen.rectangle(ScreenShape.Outline, 29, 29, 70, 70, 0x999999)
        for (let i = 0; i <= 14; i++) {
            screen.circle(ScreenShape.Filled, les_x[Math.trunc(i)], les_y[Math.trunc(i)], 4, couleur)
        }
        screen.title(etat)
        screen.subtitle(Math.roundDecimals(temperature, 1) + " C")
    }
    pause(30)
})
