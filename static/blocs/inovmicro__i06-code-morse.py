from steami import Buttons
from steami import tone
import utime
from steami import no_tone

steami_buttons = Buttons()

print('Émetteur Morse prêt. A = point, B = tiret. Ctrl+C pour arrêter.')
try:
    while True:
        if steami_buttons.was_pressed('A'):
            print('.', end='')
            tone(int(440), int(100))
            utime.sleep_ms(100)
        if steami_buttons.was_pressed('B'):
            print('-', end='')
            tone(int(440), int(300))
            utime.sleep_ms(300)
        utime.sleep_ms(20)
finally:
    no_tone()
