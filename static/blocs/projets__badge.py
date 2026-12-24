from steami import Screen
import math
from steami import Buttons
from steami import Accelerometer
import utime

steami_screen = Screen()
steami_screen.begin()
steami_buttons = Buttons()
steami_accelerometer = Accelerometer()

def dessiner(couleur, visage, image):
    steami_screen.clear()
    if visage:
        steami_screen.title(str(nom), color=couleur)
        steami_screen.face('happy', compact=True, color=couleur)
    elif petit:
        steami_screen.text(str(nom), at='CENTER', color=couleur)
    else:
        steami_screen.value(nom, unit='', color=couleur)
    for i in range(0, 12, 1):
        if (i - image) % 4 == 0:
            steami_screen.circle(steami_screen.u(places_x[int(i)]), steami_screen.u(places_y[int(i)]), steami_screen.u(4), color=couleur, fill=True)
        else:
            steami_screen.circle(steami_screen.u(places_x[int(i)]), steami_screen.u(places_y[int(i)]), steami_screen.u(4), color=(68, 68, 68), fill=True)
    steami_screen.show()

nom = 'Camille'
petit = steami_screen.width == 128 and len(nom) > 6
couleurs = [(255, 255, 85), (119, 255, 119), (255, 85, 85), (255, 255, 255)]
places_x = []
places_y = []
for i in range(0, 12, 1):
    radians = i * (math.pi / 6)
    places_x.append(64 + 56 * math.cos(radians))
    places_y.append(64 + 56 * math.sin(radians))
numero = 0
visage = False
image = 0

while True:
    if steami_buttons.was_pressed('A'):
        numero = (numero + 1) % len(couleurs)
    if steami_buttons.was_pressed('B'):
        visage = not visage
    if steami_accelerometer.orientation() == 'SCREEN_DOWN':
        steami_screen.clear()
        steami_screen.show()
    else:
        dessiner(couleurs[int(numero)], visage, image)
        image = image + 1
    utime.sleep_ms(120)
