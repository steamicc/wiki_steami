from steami import Buttons
from steami import Compass
import utime

steami_buttons = Buttons()
steami_compass = Compass()

def degres(cap):
    return 'nan' if cap != cap else str(round(cap) % 360) + ' °'

print('Boussole prête. MENU pour calibrer (12 s).')

while True:
    if steami_buttons.was_pressed('MENU'):
        print('Calibration : tourner lentement la carte dans tous les sens...')
        if steami_compass.calibrate(12, save=False):
            print('Calibration terminée. Pencher la carte sans la tourner.')
        else:
            print("Un axe n'a pas assez tourné : MENU pour recommencer.")
    a_plat = steami_compass.heading()
    compense = steami_compass.heading_tilt_compensated()
    print('à plat : ' + str(degres(a_plat)) + '   compensé : ' + str(degres(compense)))
    utime.sleep_ms(500)
