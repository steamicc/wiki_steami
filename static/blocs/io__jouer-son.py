from steami import Buttons
from steami import tone
import utime

steami_buttons = Buttons()

while True:
    if steami_buttons.is_pressed('A'):
        tone(int(440), int(100))
        utime.sleep_ms(100)
