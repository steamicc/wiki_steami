from steami import Buttons
from steami import tone
import utime

steami_buttons = Buttons()

def note(frequence):
    if steami_buttons.is_pressed('A'):
        tone(int(2 * frequence), int(60))
    else:
        tone(int(frequence), int(60))

while True:
    if steami_buttons.is_pressed('UP'):
        note(262)
    elif steami_buttons.is_pressed('RIGHT'):
        note(294)
    elif steami_buttons.is_pressed('DOWN'):
        note(330)
    elif steami_buttons.is_pressed('LEFT'):
        note(349)
    utime.sleep_ms(50)
