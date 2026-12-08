from steami import Buttons
from steami import Led

steami_buttons = Buttons()
steami_led = Led()

while True:
    if steami_buttons.is_pressed('A'):
        steami_led.on(Led.RED)
    else:
        steami_led.off(Led.RED)
    if steami_buttons.is_pressed('B'):
        steami_led.on(Led.GREEN)
    else:
        steami_led.off(Led.GREEN)
    if steami_buttons.is_pressed('MENU'):
        steami_led.on(Led.BLUE)
    else:
        steami_led.off(Led.BLUE)
