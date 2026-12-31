from steami import Buttons
from steami import no_tone
from steami import tone
import utime

steami_buttons = Buttons()

def jouer(melodie):
    for frequence, duree in melodie:
        if frequence > 0:
            tone(int(frequence), int(duree))
        utime.sleep_ms(duree)

JOYEUSE = [(523, 200), (659, 200), (784, 300), (659, 200), (784, 200), (880, 300), (0, 100), (784, 150), (880, 150), (988, 400), (0, 100), (880, 200), (784, 200), (659, 300)]
TRISTE = [(659, 400), (0, 100), (587, 300), (0, 100), (523, 500), (0, 100), (494, 400), (523, 600), (0, 200), (440, 300), (392, 600), (0, 200), (440, 300)]
EPIQUE = [(440, 100), (523, 100), (659, 200), (784, 200), (988, 300), (880, 100), (784, 100), (659, 200), (0, 100), (659, 100), (784, 100), (988, 300), (1047, 400), (988, 150), (880, 150), (784, 300)]
print('A : joyeuse, B : triste, MENU : épique')
try:
    while True:
        bouton = steami_buttons.wait_for_press()
        if bouton == 'A':
            print('Mélodie joyeuse')
            jouer(JOYEUSE)
        elif bouton == 'B':
            print('Mélodie triste')
            jouer(TRISTE)
        elif bouton == 'MENU':
            print('Mélodie épique')
            jouer(EPIQUE)
finally:
    no_tone()
