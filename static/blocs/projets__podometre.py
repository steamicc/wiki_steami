from steami import Screen
from steami import Accelerometer
import utime
from steami import Buttons

steami_screen = Screen()
steami_screen.begin()
steami_accelerometer = Accelerometer()
steami_buttons = Buttons()

def afficher(pas):
    steami_screen.clear()
    steami_screen.gauge(pas, 0, 100)
    steami_screen.value(pas, unit='pas')
    steami_screen.show()

pas = 0
pied_leve = False
afficher(pas)

while True:
    force = steami_accelerometer.strength()
    if force > 1.25 and (not pied_leve):
        pied_leve = True
        pas = pas + 1
        print('Pas : ' + str(pas))
        afficher(pas)
        utime.sleep_ms(300)
    if force < 1.1:
        pied_leve = False
    if steami_buttons.was_pressed('MENU'):
        pas = 0
        afficher(pas)
    utime.sleep_ms(20)
