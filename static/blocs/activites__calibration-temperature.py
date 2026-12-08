from steami import Temperature
from steami import Buttons
import utime
from steami import Screen

steami_screen = Screen()
steami_screen.begin()
steami_temperature = Temperature()
steami_buttons = Buttons()

reference = 23.1
ecart = 0

while True:
    mesure = steami_temperature.read()
    if steami_buttons.was_pressed('A'):
        somme = 0
        for count in range(10):
            somme = somme + steami_temperature.read()
            utime.sleep_ms(500)
        ecart = somme / 10 - reference
    steami_screen.clear()
    steami_screen.title('Temperature')
    steami_screen.value(round(mesure - ecart, 1), unit='C')
    steami_screen.show()
    utime.sleep(1)
