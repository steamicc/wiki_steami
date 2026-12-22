from steami import Buttons
from steami import Led
import utime

steami_buttons = Buttons()
steami_led = Led()

tour_libre = True
try:
    while True:
        a_actif = steami_buttons.is_pressed('A')
        b_actif = steami_buttons.is_pressed('B')
        if not a_actif and (not b_actif):
            steami_led.off(Led.RED)
            steami_led.off(Led.BLUE)
            tour_libre = True
        elif tour_libre and a_actif:
            steami_led.on(Led.RED)
            tour_libre = False
        elif tour_libre and b_actif:
            steami_led.on(Led.BLUE)
            tour_libre = False
        utime.sleep_ms(20)
finally:
    steami_led.off()
