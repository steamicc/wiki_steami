from steami import Temperature
from steami import Screen
import utime

steami_screen = Screen()
steami_screen.begin()
steami_temperature = Temperature()

def confort(t):
    if t < 16:
        return 'Trop froid !'
    if t < 20:
        return 'Un peu frais'
    if t <= 26:
        return 'Confortable'
    if t <= 30:
        return 'Un peu chaud'
    return 'Trop chaud !'

TEMP_MIN = 0
TEMP_MAX = 50
try:
    while True:
        temperature = steami_temperature.read()
        steami_screen.clear()
        steami_screen.gauge(temperature, 0, 50)
        steami_screen.value(round(temperature, 1), unit='°C', label='Température')
        steami_screen.subtitle(*str(confort(temperature)).split('\n'))
        steami_screen.show()
        utime.sleep_ms(500)
finally:
    steami_screen.clear()
    steami_screen.show()
