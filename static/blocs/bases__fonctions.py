from steami import Led
import utime

steami_led = Led()

def clignoter(couleur, fois):
    for count in range(int(fois)):
        steami_led.on(couleur)
        utime.sleep_ms(200)
        steami_led.off(couleur)
        utime.sleep_ms(200)

clignoter(Led.RED, 3)
clignoter(Led.GREEN, 5)
clignoter(Led.BLUE, 1)
print('Fini')
