screen.clear()
for (let ligne = 0; ligne <= 7; ligne++) {
    for (let colonne = 0; colonne <= 7; colonne++) {
        if ((ligne + colonne) % 2 == 0) {
            screen.rectangle(ScreenShape.Filled, 16 * colonne, 16 * ligne, 16, 16, 0xffff55)
        } else {
            screen.rectangle(ScreenShape.Filled, 16 * colonne, 16 * ligne, 16, 16, 0x5555ff)
        }
    }
}
console.log("64 cases")
