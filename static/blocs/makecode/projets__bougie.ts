function dessiner(allumee: boolean, pointe: number) {
    screen.clear()
    screen.rectangle(ScreenShape.Filled, 54, 74, 20, 40, 0xbbbbbb)
    if (allumee) {
        screen.triangle(ScreenShape.Filled, 55, 66, 73, 66, 64 + pointe, 34, 0xff5555)
        screen.circle(ScreenShape.Filled, 64, 64, 9, 0xffff55)
    } else {
        screen.title("A : rallumer")
    }
}
let appui = false
let allumee = true
let souffle = 0
console.log("Souffler pour éteindre")
forever(function () {
    appui = buttons.check(BoardButton.A, ButtonState.WasPressed)
    if (allumee) {
        if (sensors.isLoud(75)) {
            souffle = souffle + 1
            dessiner(allumee, 16)
        } else {
            souffle = 0
            dessiner(allumee, randint(-3, 3))
        }
        if (souffle == 4) {
            allumee = false
            console.log("Éteinte")
            dessiner(allumee, 0)
        }
    } else if (appui) {
        allumee = true
        souffle = 0
        console.log("Allumée")
    }
    pause(60)
})
