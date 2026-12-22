from steami import Buttons
import utime
from steami import Accelerometer
import math
from steami import Proximity
from steami import no_tone
from steami import tone

steami_buttons = Buttons()
steami_accelerometer = Accelerometer()
steami_proximity = Proximity()

def sonner_alarme(raison):
    print(str(raison))
    tone(int(2000), int(500))
    utime.sleep_ms(500)

SEUIL_MOUVEMENT = 0.3
print('Alarme prête. Appuyer sur MENU pour armer ou désarmer.')
alarme_armee = False
premiere_mesure = True
x_avant = 0
y_avant = 0
z_avant = 0
try:
    while True:
        if steami_buttons.was_pressed('MENU'):
            alarme_armee = not alarme_armee
            premiere_mesure = True
            if alarme_armee:
                print('Alarme ARMÉE')
            else:
                print('Alarme DÉSARMÉE')
            utime.sleep_ms(1000)
        x = steami_accelerometer.x()
        y = steami_accelerometer.y()
        z = steami_accelerometer.z()
        if premiere_mesure:
            variation = 0
            premiere_mesure = False
        else:
            variation = math.fabs(x - x_avant)
            variation = variation + math.fabs(y - y_avant)
            variation = variation + math.fabs(z - z_avant)
        x_avant = x
        y_avant = y
        z_avant = z
        if alarme_armee:
            if steami_proximity.is_near(200):
                sonner_alarme('Présence détectée !')
            elif variation > SEUIL_MOUVEMENT:
                sonner_alarme('Mouvement détecté !')
        utime.sleep_ms(200)
finally:
    no_tone()
