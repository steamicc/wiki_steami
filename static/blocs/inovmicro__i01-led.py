from steami import Led
import utime

steami_led = Led()

DELAI = 500
try:
    while True:
        steami_led.on(Led.BLUE)
        utime.sleep_ms(DELAI)
        steami_led.off(Led.BLUE)
        utime.sleep_ms(DELAI)
finally:
    steami_led.off()
