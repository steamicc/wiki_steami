let temps = 0
let SI_2 = 247
let DO_3 = 262
let DO_D3 = 277
let RE_3 = 294
let MI_3 = 330
let FA_3 = 349
let FA_D3 = 370
let SOL_D3 = 415
let LA_3 = 440
let LA_D3 = 466
let SI_3 = 494
let DO_D4 = 554
let RE_4 = 587
let PHRASE_1 = [[SI_2, 1], [DO_D3, 1], [RE_3, 1], [MI_3, 1], [FA_D3, 1], [RE_3, 1], [FA_D3, 2], [FA_3, 1], [DO_D3, 1], [FA_3, 2], [MI_3, 1], [DO_3, 1], [MI_3, 2], [SI_2, 1], [DO_D3, 1], [RE_3, 1], [MI_3, 1], [FA_D3, 1], [RE_3, 1], [FA_D3, 1], [SI_3, 1], [LA_3, 1], [FA_D3, 1], [RE_3, 1], [FA_D3, 1], [LA_3, 4]]
let PHRASE_2 = [[FA_D3, 1], [SOL_D3, 1], [LA_D3, 1], [SI_3, 1], [DO_D4, 1], [LA_D3, 1], [DO_D4, 2], [RE_4, 1], [LA_D3, 1], [RE_4, 2], [DO_D4, 1], [LA_D3, 1], [DO_D4, 2], [FA_D3, 1], [SOL_D3, 1], [LA_D3, 1], [SI_3, 1], [DO_D4, 1], [LA_D3, 1], [DO_D4, 2], [RE_4, 1], [LA_D3, 1], [RE_4, 2], [DO_D4, 4]]
let croche = 230
let octave = 1
for (let tour = 0; tour <= 2; tour++) {
    console.log("Tour " + (tour + 1))
    for (let phrase of [PHRASE_1, PHRASE_2, PHRASE_1]) {
        for (let note_ of phrase) {
            temps = Math.trunc(note_[1] * croche)
            music.playTone(note_[0] * octave, temps * 0.75)
            pause(temps)
        }
        croche = croche * 0.87
    }
    octave = octave * 2
}
console.log("Les accords de la fin")
for (let i = 0; i < 3; i++) {
    music.playTone(SI_3 * 2, 90)
    pause(600)
}
music.playTone(SI_2 * 2, 700)
pause(800)
