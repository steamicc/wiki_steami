import pyb
from steami import Led
import utime

p3 = pyb.ADC('P3')
steami_led = Led()

SEUIL_CLAIR = 30000
try:
    while True:
        part = p3.read() / 4095
        lumiere = int(part * 65535)
        print(str(lumiere))
        if lumiere > SEUIL_CLAIR:
            steami_led.off()
            steami_led.on(Led.GREEN)
        else:
            steami_led.off()
            steami_led.on(Led.RED)
        utime.sleep_ms(500)
finally:
    steami_led.off()
