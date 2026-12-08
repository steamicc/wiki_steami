from steami import Led
import utime

steami_led = Led()

while True:
    steami_led.on(Led.BLUE)
    utime.sleep_ms(500)
    steami_led.off(Led.BLUE)
    utime.sleep_ms(500)
