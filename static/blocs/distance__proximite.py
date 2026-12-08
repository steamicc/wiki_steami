from steami import Proximity
from steami import Led
import utime

steami_proximity = Proximity()
steami_led = Led()

while True:
    if steami_proximity.is_near(100):
        steami_led.on(Led.RED)
    else:
        steami_led.off(Led.RED)
    utime.sleep_ms(100)
