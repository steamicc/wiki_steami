from steami import Screen
from steami import Buttons
from steami import Led
import utime

steami_screen = Screen()
steami_screen.begin()
steami_buttons = Buttons()
steami_led = Led()

steami_screen.clear()
steami_screen.title('Appuyer sur A')
steami_screen.show()

while True:
    if steami_buttons.was_pressed('A'):
        steami_led.toggle(Led.GREEN)
        print(str(steami_buttons.get_presses('A')))
    utime.sleep_ms(50)
