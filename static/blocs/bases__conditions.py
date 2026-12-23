from steami import Temperature
from steami import Led
import utime

steami_temperature = Temperature()
steami_led = Led()

while True:
    temperature = steami_temperature.read()
    steami_led.off()
    if temperature < 19:
        steami_led.on(Led.BLUE)
        print('Trop froid : ' + str(temperature))
    elif temperature > 25:
        steami_led.on(Led.RED)
        print('Trop chaud : ' + str(temperature))
    else:
        steami_led.on(Led.GREEN)
        print('Bien : ' + str(temperature))
    utime.sleep(1)
