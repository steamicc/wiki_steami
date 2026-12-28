function dessiner(couleur: number, visage: boolean, image: number) {
    screen.clear()
    if (visage) {
        screen.title(nom, couleur)
        screen.face(ScreenFace.Happy, ScreenSize.Small, couleur)
    } else if (petit) {
        screen.text(nom, ScreenPlace.Center, 1, couleur)
    } else {
        screen.text(nom, ScreenPlace.Center, 2, couleur)
    }
    for (let i = 0; i <= 11; i++) {
        if ((i - image) % 4 == 0) {
            screen.circle(ScreenShape.Filled, places_x[Math.trunc(i)], places_y[Math.trunc(i)], 4, couleur)
        } else {
            screen.circle(ScreenShape.Filled, places_x[Math.trunc(i)], places_y[Math.trunc(i)], 4, 0x444444)
        }
    }
}
let radians = 0
let nom = "Camille"
let petit = screen.info(ScreenInfo.Width) == 128 && nom.length > 6
let couleurs = [screen.color(0xffff55), screen.color(0x77ff77), screen.color(0xff5555), screen.color(0xffffff)]
let places_x: number[] = []
places_x = []
let places_y: number[] = []
places_y = []
for (let i = 0; i <= 11; i++) {
    radians = i * (Math.PI / 6)
    places_x.push(64 + 56 * Math.cos(radians))
    places_y.push(64 + 56 * Math.sin(radians))
}
let numero = 0
let visage = false
let image = 0
forever(function () {
    if (buttons.check(BoardButton.A, ButtonState.WasPressed)) {
        numero = (numero + 1) % couleurs.length
    }
    if (buttons.check(BoardButton.B, ButtonState.WasPressed)) {
        visage = !visage
    }
    if (sensors.isPosition(BoardPosition.ScreenDown)) {
        screen.clear()
    } else {
        dessiner(couleurs[Math.trunc(numero)], visage, image)
        image = image + 1
    }
    pause(120)
})
