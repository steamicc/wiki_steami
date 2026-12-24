from steami import Pressure
import utime
from steami import Buttons
from steami import Screen

steami_screen = Screen()
steami_screen.begin()
steami_pressure = Pressure()
steami_buttons = Buttons()

def mesurer():
    somme = 0
    nombre = 0
    while nombre < 10:
        pression = steami_pressure.read()
        if pression > 0:
            somme = somme + pression
            nombre = nombre + 1
        utime.sleep_ms(50)
    return somme / 10

depart = mesurer()

while True:
    if steami_buttons.was_pressed('A'):
        depart = mesurer()
    hauteur = round((depart - mesurer()) * 8.3, 1)
    print('Hauteur : ' + str(hauteur) + ' m')
    steami_screen.clear()
    steami_screen.title('Étage ' + str(round(hauteur / 3)))
    steami_screen.value(hauteur, unit='m')
    steami_screen.subtitle('A : départ ici')
    steami_screen.show()
