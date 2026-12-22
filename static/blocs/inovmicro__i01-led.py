from steami import Led
import utime

steami_led = Led()

delai = 500
try:
    while True:
        steami_led.on(Led.BLUE)
        utime.sleep_ms(delai)
        steami_led.off(Led.BLUE)
        utime.sleep_ms(delai)
finally:
    steami_led.off()
