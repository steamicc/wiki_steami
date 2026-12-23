from steami import Screen
from steami import Distance
import utime

steami_screen = Screen()
steami_screen.begin()
steami_distance = Distance()

def attendre(ligne):
    distance = steami_distance.read()
    while distance < 0 or distance > ligne:
        distance = steami_distance.read()

steami_screen.clear()
steami_screen.title('Vitesse')
steami_screen.text('Approcher', at='CENTER')
steami_screen.show()

while True:
    attendre(600)
    debut = utime.ticks_ms()
    attendre(200)
    duree = utime.ticks_diff(utime.ticks_ms(), debut)
    if duree > 10:
        vitesse = round(400 / duree, 2)
        print(str(vitesse) + ' m/s, en ' + str(duree) + ' ms')
        steami_screen.clear()
        steami_screen.title('Vitesse')
        steami_screen.value(vitesse, unit='m/s')
        steami_screen.show()
    utime.sleep(2)
