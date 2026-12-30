from steami import Temperature
from steami import Screen
import utime

steami_screen = Screen()
steami_screen.begin()
steami_temperature = Temperature()

def confort(temperature):
    if temperature < SEUIL_FROID:
        return 'Trop froid !'
    if temperature < SEUIL_FRAIS:
        return 'Un peu frais'
    if temperature <= SEUIL_CONFORT:
        return 'Confortable'
    if temperature <= SEUIL_CHAUD:
        return 'Un peu chaud'
    return 'Trop chaud !'

TEMP_MIN = 0
TEMP_MAX = 50
SEUIL_FROID = 16
SEUIL_FRAIS = 20
SEUIL_CONFORT = 26
SEUIL_CHAUD = 30
PAUSE_MS = 500
try:
    while True:
        temperature = steami_temperature.read()
        steami_screen.clear()
        steami_screen.gauge(temperature, TEMP_MIN, TEMP_MAX)
        steami_screen.value(round(temperature, 1), unit='°C', label='Température')
        steami_screen.subtitle(*str(confort(temperature)).split('\n'))
        steami_screen.show()
        utime.sleep_ms(PAUSE_MS)
finally:
    steami_screen.clear()
    steami_screen.show()
