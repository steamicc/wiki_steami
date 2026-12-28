function dessiner(x: number, y: number, temps: number) {
    screen.clear()
    screen.circle(ScreenShape.Outline, 64, 64, 54, 0x999999)
    screen.circle(ScreenShape.Filled, 64 + x, 64 + y, 8, 0xffffff)
    screen.circle(ScreenShape.Filled, 64 + x, 64 + y, 4, 0xffff55)
    screen.subtitle(temps + " s")
}
function accueil(record: number) {
    screen.clear()
    screen.title("Oeuf")
    screen.text("A : partir", ScreenPlace.Center)
    screen.subtitle("Record " + record + " s")
}
let x = 0
let y = 0
let vx = 0
let vy = 0
let temps = 0
let debut = 0
let record = 0
forever(function () {
    accueil(record)
    while (buttons.nextPress() != buttons.button(BoardButton.A)) {
    }
    x = 0
    y = 0
    vx = 0
    vy = 0
    temps = 0
    debut = control.millis()
    while (x * x + y * y < 54 * 54) {
        temps = Math.trunc((control.millis() - debut) / 1000)
        dessiner(x, y, temps)
        pause(20)
        vx = (vx + 2 * sensors.acceleration(BoardAxis.Y)) * 0.97
        vy = (vy - 2 * sensors.acceleration(BoardAxis.X)) * 0.97
        x = x + vx
        y = y + vy
    }
    record = Math.max(record, temps)
    console.log("Tenu " + temps + " s, record " + record + " s")
    music.playTone(150, 400)
    screen.clear()
    screen.title("Splash !", 0xff5555)
    screen.value(temps, "s")
    pause(2000)
})
