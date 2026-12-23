from steami import Buttons
from steami import tone
import utime
from steami import no_tone

steami_buttons = Buttons()

JOYEUSE = [[523, 200], [659, 200], [784, 300], [659, 200], [784, 200], [880, 300], [0, 100], [784, 150], [880, 150], [988, 400], [0, 100], [880, 200], [784, 200], [659, 300]]
TRISTE = [[659, 400], [0, 100], [587, 300], [0, 100], [523, 500], [0, 100], [494, 400], [523, 600], [0, 200], [440, 300], [392, 600], [0, 200], [440, 300]]
EPIQUE = [[440, 100], [523, 100], [659, 200], [784, 200], [988, 300], [880, 100], [784, 100], [659, 200], [0, 100], [659, 100], [784, 100], [988, 300], [1047, 400], [988, 150], [880, 150], [784, 300]]
print('A : joyeuse, B : triste, MENU : épique')
try:
    while True:
        melodie = []
        if steami_buttons.was_pressed('A'):
            print('Mélodie joyeuse')
            melodie = JOYEUSE
        if steami_buttons.was_pressed('B'):
            print('Mélodie triste')
            melodie = TRISTE
        if steami_buttons.was_pressed('MENU'):
            print('Mélodie épique')
            melodie = EPIQUE
        for note in melodie:
            if note[0] > 0:
                tone(int(note[0]), int(note[1]))
            utime.sleep_ms(note[1])
        utime.sleep_ms(10)
finally:
    no_tone()
