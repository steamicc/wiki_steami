from steami import Buttons
from steami import Led
import utime

steami_buttons = Buttons()
steami_led = Led()

while True:
    a = steami_buttons.is_pressed('A')
    b = steami_buttons.is_pressed('B')
    steami_led.off()
    if a and b:
        steami_led.on(Led.GREEN)
    elif a or b:
        steami_led.on(Led.BLUE)
    utime.sleep_ms(50)
