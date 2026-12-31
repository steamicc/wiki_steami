from steami import Buttons
from steami import Led
import utime

steami_buttons = Buttons()
steami_led = Led()

PAUSE_MS = 10
try:
    while True:
        if steami_buttons.was_pressed('A'):
            print('A_BUTTON pressed')
            steami_led.toggle(Led.RED)
        if steami_buttons.was_pressed('B'):
            print('B_BUTTON pressed')
            steami_led.toggle(Led.GREEN)
        if steami_buttons.was_pressed('MENU'):
            print('MENU_BUTTON pressed')
            steami_led.toggle(Led.BLUE)
        utime.sleep_ms(PAUSE_MS)
finally:
    steami_led.off()
