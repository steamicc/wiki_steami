let haut = 0
let a = buttons.presses(BoardButton.A)
console.log("Taper plusieurs fois sur A ou sur UP, pendant 10 secondes")
for (let count = 0; count < 10; count++) {
    pause(1000)
    a = buttons.presses(BoardButton.A)
    haut = buttons.presses(BoardButton.Up)
    console.log("A : " + convertToText(a) + " appui(s), UP : " + convertToText(haut) + " appui(s)")
}
