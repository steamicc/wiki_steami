let x = 0
let y = 0
let valeur = 0
screen.clear()
screen.rectangle(ScreenShape.Outline, 29, 29, 70, 70, 0x999999)
screen.circle(ScreenShape.Outline, 64, 64, 35, 0x999999)
let points = 0
let dedans = 0
while (points < 20000) {
    for (let count = 0; count < 40; count++) {
        x = 2 * Math.randomDecimal() - 1
        y = 2 * Math.randomDecimal() - 1
        points = points + 1
        if (x * x + y * y <= 1) {
            dedans = dedans + 1
            screen.pixel(64 + 35 * x, 64 + 35 * y, 0xffff55)
        } else {
            screen.pixel(64 + 35 * x, 64 + 35 * y, 0x5555ff)
        }
    }
    valeur = 4 * (dedans / points)
    screen.rectangle(ScreenShape.Filled, 0, 0, 128, 28, 0x000000)
    screen.rectangle(ScreenShape.Filled, 0, 100, 128, 28, 0x000000)
    screen.title("pi = " + Math.roundDecimals(valeur, 4))
    screen.subtitle(points + " points")
    if (points % 1000 == 0) {
        console.log("pi = " + Math.roundDecimals(valeur, 4))
    }
    pause(20)
}
