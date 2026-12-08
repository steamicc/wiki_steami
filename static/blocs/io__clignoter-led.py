from steami import Led
import utime

steami_led = Led()

while True:
    steami_led.on(Led.RED)
    print('Rouge')
    utime.sleep_ms(500)
    steami_led.off(Led.RED)
    steami_led.on(Led.GREEN)
    print('Vert')
    utime.sleep_ms(500)
    steami_led.off(Led.GREEN)
    steami_led.on(Led.BLUE)
    print('Bleu')
    utime.sleep_ms(500)
    steami_led.off(Led.BLUE)
