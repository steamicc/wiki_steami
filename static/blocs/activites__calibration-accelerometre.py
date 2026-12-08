from steami import Accelerometer
from steami import Buttons
import utime
from steami import Screen

steami_screen = Screen()
steami_screen.begin()
steami_accelerometer = Accelerometer()
steami_buttons = Buttons()

reference = -1
ecart = 0

while True:
    mesure = steami_accelerometer.z()
    if steami_buttons.was_pressed('A'):
        somme = 0
        for count in range(50):
            somme = somme + steami_accelerometer.z()
            utime.sleep_ms(20)
        ecart = somme / 50 - reference
    steami_screen.clear()
    steami_screen.title('Axe z')
    steami_screen.value(round(mesure - ecart, 2), unit='g')
    steami_screen.show()
    utime.sleep_ms(200)
