let haut = 0
let a = buttons.presses(BoardButton.A)
console.log("Taper plusieurs fois sur A ou sur UP, pendant 10 secondes")
for (let _ = 0; _ < 10; _++) {
    pause(1000)
    a = buttons.presses(BoardButton.A)
    haut = buttons.presses(BoardButton.Up)
    console.log("A : " + a + " appui(s), UP : " + haut + " appui(s)")
}
