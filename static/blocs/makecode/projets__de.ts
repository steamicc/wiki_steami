function dessiner(face: number) {
    screen.clear()
    screen.title("Dé")
    if (face % 2 == 1) {
        screen.circle(ScreenShape.Filled, 64, 68, 9, 0xffffff)
    }
    if (face > 1) {
        screen.circle(ScreenShape.Filled, 40, 44, 9, 0xffffff)
        screen.circle(ScreenShape.Filled, 88, 92, 9, 0xffffff)
    }
    if (face > 3) {
        screen.circle(ScreenShape.Filled, 88, 44, 9, 0xffffff)
        screen.circle(ScreenShape.Filled, 40, 92, 9, 0xffffff)
    }
    if (face == 6) {
        screen.circle(ScreenShape.Filled, 40, 68, 9, 0xffffff)
        screen.circle(ScreenShape.Filled, 88, 68, 9, 0xffffff)
    }
}
let face = 0
dessiner(1)
console.log("Secouer la carte")
forever(function () {
    if (sensors.isShaken()) {
        for (let i = 0; i <= 7; i++) {
            face = randint(1, 6)
            dessiner(face)
            pause(30 * i)
        }
        console.log("Lancer : " + face)
    }
    pause(20)
})
