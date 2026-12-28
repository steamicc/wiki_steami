let LA_3 = 220
let SI_3 = 247
let DO_4 = 262
let RE_4 = 294
let MI_4 = 330
let FA_4 = 349
let SOL_4 = 392
let LA_4 = 440
let CROCHE = 250
let NOIRE = 500
let partition = [[MI_4, NOIRE], [SI_3, CROCHE], [DO_4, CROCHE], [RE_4, NOIRE], [DO_4, CROCHE], [SI_3, CROCHE], [LA_3, NOIRE], [LA_3, CROCHE], [DO_4, CROCHE], [MI_4, NOIRE], [RE_4, CROCHE], [DO_4, CROCHE], [SI_3, NOIRE], [SI_3, CROCHE], [DO_4, CROCHE], [RE_4, NOIRE], [MI_4, NOIRE], [DO_4, NOIRE], [LA_3, NOIRE], [LA_3, NOIRE], [RE_4, NOIRE], [FA_4, CROCHE], [LA_4, CROCHE], [LA_4, CROCHE], [SOL_4, CROCHE], [FA_4, CROCHE], [MI_4, NOIRE], [DO_4, NOIRE], [MI_4, NOIRE], [RE_4, CROCHE], [DO_4, CROCHE], [SI_3, NOIRE], [SI_3, CROCHE]]
forever(function () {
    for (let note_ of partition) {
        music.playTone(note_[0], note_[1])
        pause(note_[1])
        pause(30)
    }
})
