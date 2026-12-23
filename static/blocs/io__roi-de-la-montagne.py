from steami import tone
import utime
from steami import no_tone

SI_2 = 247
DO_3 = 262
DO_D3 = 277
RE_3 = 294
MI_3 = 330
FA_3 = 349
FA_D3 = 370
SOL_D3 = 415
LA_3 = 440
LA_D3 = 466
SI_3 = 494
DO_D4 = 554
RE_4 = 587
PHRASE_1 = [[SI_2, 1], [DO_D3, 1], [RE_3, 1], [MI_3, 1], [FA_D3, 1], [RE_3, 1], [FA_D3, 2], [FA_3, 1], [DO_D3, 1], [FA_3, 2], [MI_3, 1], [DO_3, 1], [MI_3, 2], [SI_2, 1], [DO_D3, 1], [RE_3, 1], [MI_3, 1], [FA_D3, 1], [RE_3, 1], [FA_D3, 1], [SI_3, 1], [LA_3, 1], [FA_D3, 1], [RE_3, 1], [FA_D3, 1], [LA_3, 4]]
PHRASE_2 = [[FA_D3, 1], [SOL_D3, 1], [LA_D3, 1], [SI_3, 1], [DO_D4, 1], [LA_D3, 1], [DO_D4, 2], [RE_4, 1], [LA_D3, 1], [RE_4, 2], [DO_D4, 1], [LA_D3, 1], [DO_D4, 2], [FA_D3, 1], [SOL_D3, 1], [LA_D3, 1], [SI_3, 1], [DO_D4, 1], [LA_D3, 1], [DO_D4, 2], [RE_4, 1], [LA_D3, 1], [RE_4, 2], [DO_D4, 4]]
croche = 230
octave = 1
try:
    for tour in range(0, 3, 1):
        print('Tour ' + str(tour + 1))
        for phrase in [PHRASE_1, PHRASE_2, PHRASE_1]:
            for note in phrase:
                temps = int(note[1] * croche)
                tone(int(note[0] * octave), int(temps * 0.75))
                utime.sleep_ms(temps)
            croche = croche * 0.87
        octave = octave * 2
    print('Les accords de la fin')
    for count in range(3):
        tone(int(SI_3 * 2), int(90))
        utime.sleep_ms(600)
    tone(int(SI_2 * 2), int(700))
    utime.sleep_ms(800)
finally:
    no_tone()
