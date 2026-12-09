from steami import Led
import utime

steami_led = Led()

def allumer(couleur):
    steami_led.on(couleur)
    utime.sleep(DUREE_S)
    steami_led.off(couleur)

DUREE_S = 0.5
try:
    allumer(Led.BLUE)
    allumer(Led.RED)
    allumer(Led.GREEN)
finally:
    steami_led.off()
