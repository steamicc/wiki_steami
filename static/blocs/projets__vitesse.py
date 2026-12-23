from steami import Screen
from steami import Distance
import utime

steami_screen = Screen()
steami_screen.begin()
steami_distance = Distance()

def dire(texte):
    steami_screen.clear()
    steami_screen.title('Vitesse')
    steami_screen.text(str(texte), at='CENTER')
    steami_screen.show()

def attendre(ligne):
    distance = steami_distance.read()
    while distance < 0 or distance > ligne:
        distance = steami_distance.read()

def attendre_libre():
    distance = steami_distance.read()
    if distance > 0 and distance < 600:
        dire('Reculer')
    while distance > 0 and distance < 600:
        distance = steami_distance.read()

while True:
    attendre_libre()
    dire('Approcher')
    attendre(600)
    debut = utime.ticks_ms()
    attendre(200)
    duree = utime.ticks_diff(utime.ticks_ms(), debut)
    if duree < 350:
        dire('Trop vite')
    else:
        vitesse = round(400 / duree, 2)
        print(str(vitesse) + ' m/s, en ' + str(duree) + ' ms')
        steami_screen.clear()
        steami_screen.title('Vitesse')
        steami_screen.value(vitesse, unit='m/s')
        steami_screen.show()
    utime.sleep(3)
