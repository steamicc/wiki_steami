function ecran_menu() {
    screen.clear()
    screen.text("Dino Steam", ScreenPlace.Center)
    screen.subtitle("MENU : jouer" + extras.newLine() + "A/B : sauter")
    while (buttons.nextPress() != buttons.button(BoardButton.Menu)) {
    }
}
function pave(x: number, y: number, largeur: number, hauteur: number, couleur: number) {
    let marge = 0
    if (x >= 0) {
        marge = 0.5
    } else {
        marge = -0.5
    }
    screen.rectangle(ScreenShape.Filled, (x + marge) * ECHELLE, (y + 0.5) * ECHELLE, (largeur + 0.5) * ECHELLE, (hauteur + 0.5) * ECHELLE, couleur)
}
function dessiner_steami(x: number, y: number) {
    let px = screen.toPixels(x)
    let py = SOL_PX - (screen.toPixels(BAS_STEAMI - y) + 11 * PIX)
    pave(px + 2 * PIX, py, 4 * PIX, PIX, screen.color(0xffffff))
    pave(px + PIX, py + PIX, 6 * PIX, PIX, screen.color(0xffffff))
    pave(px, py + 2 * PIX, 8 * PIX, PIX, screen.color(0xffffff))
    pave(px, py + 3 * PIX, 2 * PIX, PIX, screen.color(0xffffff))
    pave(px + 3 * PIX, py + 3 * PIX, 3 * PIX, PIX, screen.color(0xffffff))
    pave(px + 7 * PIX, py + 3 * PIX, PIX, PIX, screen.color(0xffffff))
    pave(px, py + 4 * PIX, PIX, PIX, screen.color(0xffffff))
    pave(px + 2 * PIX, py + 4 * PIX, PIX, PIX, screen.color(0xffffff))
    pave(px + 4 * PIX, py + 4 * PIX, PIX, PIX, screen.color(0xffffff))
    pave(px + 6 * PIX, py + 4 * PIX, PIX, PIX, screen.color(0xffffff))
    pave(px, py + 5 * PIX, 8 * PIX, 2 * PIX, screen.color(0xffffff))
    pave(px + PIX, py + 7 * PIX, 6 * PIX, PIX, screen.color(0xffffff))
    pave(px + 2 * PIX, py + 8 * PIX, 4 * PIX, PIX, screen.color(0xffffff))
    pave(px + PIX, py + 9 * PIX, 6 * PIX, PIX, screen.color(0xffffff))
    pave(px, py + 10 * PIX, 8 * PIX, PIX, screen.color(0xffffff))
}
function dessiner_cactus(x: number) {
    let px = screen.toPixels(x)
    let py = SOL_PX - 6 * PIX
    pave(px + 2 * PIX, py, PIX, 6 * PIX, screen.color(0x77ff77))
    pave(px + 4 * PIX, py + PIX, PIX, 2 * PIX, screen.color(0x77ff77))
    pave(px + 3 * PIX, py + 2 * PIX, PIX, PIX, screen.color(0x77ff77))
    pave(px, py + 2 * PIX, PIX, 2 * PIX, screen.color(0x77ff77))
    pave(px + PIX, py + 3 * PIX, PIX, PIX, screen.color(0x77ff77))
}
function partie() {
    let saut_a = false
    let saut_b = false
    let cactus_x = 0
    let touche = false
    let pos_cactus = 120
    let y_steami = SOL_Y
    let vitesse_y = 0
    let points = 0
    let vitesse_cactus = 1
    let gravite = 0.5
    let perdu = false
    while (!perdu) {
        screen.rectangle(ScreenShape.Filled, 0, 0, 128, 128, 0x000000)
        pave(0, SOL_PX, LARGEUR_ECRAN, PIX, screen.color(0xffffff))
        pos_cactus = pos_cactus - vitesse_cactus
        if (pos_cactus < POS_MIN) {
            pos_cactus = 128
            points = points + 1
            vitesse_cactus = Math.min(vitesse_cactus + VITESSE_INCREMENT, VITESSE_CACTUS_MAX)
            gravite = Math.min(gravite + 0.02, GRAVITE_MAX)
        }
        dessiner_cactus(pos_cactus)
        saut_a = appui_a()
        saut_b = appui_b()
        if (saut_a && y_steami == SOL_Y) {
            vitesse_y = SAUT_PETIT
        }
        if (saut_b && y_steami == SOL_Y) {
            vitesse_y = SAUT_GRAND
        }
        y_steami = y_steami + vitesse_y
        vitesse_y = vitesse_y + gravite
        if (y_steami > SOL_Y) {
            y_steami = SOL_Y
            vitesse_y = 0
        }
        dessiner_steami(STEAMI_X, Math.trunc(y_steami))
        screen.text(convertToText(points), ScreenPlace.Bottom)
        cactus_x = Math.trunc(pos_cactus)
        touche = STEAMI_X + 8 > cactus_x && STEAMI_X < cactus_x + 5
        if (touche && y_steami > 70) {
            perdu = true
        } else {
            if (buttons.check(BoardButton.Menu, ButtonState.WasPressed)) {
                screen.text("Pause", ScreenPlace.Top)
                while (buttons.nextPress() != buttons.button(BoardButton.Menu)) {
                }
            }
            pause(20)
        }
    }
    return points
}
function ecran_fin(points: number) {
    screen.clear()
    screen.text("PERDU !", ScreenPlace.Top)
    screen.text("Score : " + points, ScreenPlace.Center)
    screen.subtitle("MENU pour" + extras.newLine() + "rejouer")
    while (buttons.nextPress() != buttons.button(BoardButton.Menu)) {
    }
}
function appui_a() {
    let vu = buttons.check(BoardButton.A, ButtonState.WasPressed)
    return vu || buttons.check(BoardButton.A, ButtonState.IsPressed)
}
function appui_b() {
    let vu = buttons.check(BoardButton.B, ButtonState.WasPressed)
    return vu || buttons.check(BoardButton.B, ButtonState.IsPressed)
}
let SOL_Y = 78
let BAS_STEAMI = 79
let STEAMI_X = 20
let SAUT_PETIT = -5
let SAUT_GRAND = -6
let VITESSE_CACTUS_MAX = 6
let VITESSE_INCREMENT = 0.15
let GRAVITE_MAX = 1.5
let POS_MIN = -10
let LARGEUR_ECRAN = screen.toPixels(128)
let ECHELLE = 128 / LARGEUR_ECRAN
let PIX = Math.round(LARGEUR_ECRAN / 128)
let SOL_PX = screen.toPixels(90)
ecran_menu()
forever(function () {
    ecran_fin(partie())
})
