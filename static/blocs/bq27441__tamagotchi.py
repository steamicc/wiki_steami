from steami import Battery
import utime
import random
from steami import tone
from steami import Screen
from steami import Buttons

steami_screen = Screen()
steami_screen.begin()
steami_battery = Battery()
steami_buttons = Buttons()

def dessiner(besoin, humeur, choix):
    steami_screen.clear()
    steami_screen.title(str(besoin))
    steami_screen.face(humeur, compact=True)
    if choix == 0:
        steami_screen.subtitle(*str('> manger\njouer').split('\n'))
    else:
        steami_screen.subtitle(*str('manger\n> jouer').split('\n'))
    steami_screen.show()

def demander(besoin):
    choix = 0
    debut = utime.ticks_ms()
    while utime.ticks_diff(utime.ticks_ms(), debut) < 5000:
        if steami_buttons.was_pressed('UP') or steami_buttons.was_pressed('DOWN'):
            choix = 1 - choix
        if steami_buttons.was_pressed('A'):
            return choix
        dessiner(besoin, 'sad', choix)
        utime.sleep_ms(50)
    return -1

def montrer(texte, humeur):
    steami_screen.clear()
    steami_screen.title(str(texte))
    steami_screen.face(humeur, compact=True)
    steami_screen.subtitle(*str('Énergie : ' + str(steami_battery.percent()) + ' %').split('\n'))
    steami_screen.show()

besoins = ["J'ai faim", "Je m'ennuie"]
points = 0
while steami_battery.percent() >= 10:
    montrer('Tout va bien', 'sleeping')
    utime.sleep(1)
    besoin = random.randint(0, 1)
    tone(int(400), int(300))
    if demander(besoins[int(besoin)]) == besoin:
        points = points + 1
        tone(int(1000), int(300))
        montrer('Merci !', 'happy')
    else:
        tone(int(200), int(500))
        montrer('Raté', 'angry')
    print('Points : ' + str(points))
    utime.sleep(2)
montrer('Bonne nuit', 'sleeping')
