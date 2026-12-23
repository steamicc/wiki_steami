from steami import Buttons
from steami import Screen
import utime

steami_screen = Screen()
steami_screen.begin()
steami_buttons = Buttons()

compte = 0

while True:
    if steami_buttons.was_pressed('A'):
        compte = compte + 1
    if steami_buttons.was_pressed('B'):
        compte = compte - 1
    if steami_buttons.was_pressed('MENU'):
        compte = 0
    steami_screen.clear()
    steami_screen.title('Compteur')
    steami_screen.value(compte, unit='')
    steami_screen.subtitle('A +1   B -1')
    steami_screen.show()
    utime.sleep_ms(50)
