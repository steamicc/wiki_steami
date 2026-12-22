from steami import tone
import utime
from steami import no_tone

LA_3 = 220
SI_3 = 247
DO_4 = 262
RE_4 = 294
MI_4 = 330
FA_4 = 349
SOL_4 = 392
LA_4 = 440
CROCHE = 250
NOIRE = 500
partition = [[MI_4, NOIRE], [SI_3, CROCHE], [DO_4, CROCHE], [RE_4, NOIRE], [DO_4, CROCHE], [SI_3, CROCHE], [LA_3, NOIRE], [LA_3, CROCHE], [DO_4, CROCHE], [MI_4, NOIRE], [RE_4, CROCHE], [DO_4, CROCHE], [SI_3, NOIRE], [SI_3, CROCHE], [DO_4, CROCHE], [RE_4, NOIRE], [MI_4, NOIRE], [DO_4, NOIRE], [LA_3, NOIRE], [LA_3, NOIRE], [RE_4, NOIRE], [FA_4, CROCHE], [LA_4, CROCHE], [LA_4, CROCHE], [SOL_4, CROCHE], [FA_4, CROCHE], [MI_4, NOIRE], [DO_4, NOIRE], [MI_4, NOIRE], [RE_4, CROCHE], [DO_4, CROCHE], [SI_3, NOIRE], [SI_3, CROCHE]]
try:
    while True:
        for note in partition:
            tone(int(note[0]), int(note[1]))
            utime.sleep_ms(note[1])
            utime.sleep_ms(30)
finally:
    no_tone()
