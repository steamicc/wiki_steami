from steami import Buttons
from steami import Led
import utime

steami_buttons = Buttons()
steami_led = Led()

allumee = False

while True:
    if steami_buttons.was_pressed('A'):
        allumee = not allumee
        print('Allumée : ' + str(allumee))
    if allumee:
        steami_led.on(Led.GREEN)
    else:
        steami_led.off(Led.GREEN)
    utime.sleep_ms(50)
