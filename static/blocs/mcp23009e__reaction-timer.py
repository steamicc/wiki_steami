import random
import utime
from steami import Buttons
from steami import Screen

steami_screen = Screen()
steami_screen.begin()
steami_buttons = Buttons()

def afficher(titre, texte):
    steami_screen.clear()
    steami_screen.title(str(titre))
    steami_screen.text(str(texte), at='CENTER')
    steami_screen.show()

temps = []
for manche in range(1, 6, 1):
    afficher('Manche ' + str(manche), 'Attendre...')
    utime.sleep_ms(random.randint(1000, 5000))
    if steami_buttons.was_pressed('A'):
        afficher('Trop tôt !', 'Manche perdue')
    else:
        afficher('Bouton A', 'GO !')
        debut = utime.ticks_ms()
        while not steami_buttons.was_pressed('A'):
            utime.sleep_ms(1)
        reaction = utime.ticks_diff(utime.ticks_ms(), debut)
        temps.append(reaction)
        print('Temps de réaction : ' + str(reaction) + ' ms')
        afficher('Temps', str(reaction) + ' ms')
    utime.sleep_ms(1500)
    oublier = steami_buttons.was_pressed('A')
if len(temps) > 0:
    print('Meilleur : ' + str(min(temps)) + ' ms')
    afficher('Meilleur temps', str(min(temps)) + ' ms')
else:
    afficher('Fini', 'Aucun temps')
