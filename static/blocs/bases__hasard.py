from steami import Screen
from steami import Buttons
import random
import utime

steami_screen = Screen()
steami_screen.begin()
steami_buttons = Buttons()

activites = ['Dessiner', 'Lire', 'Danser', 'Ranger', 'Coder', 'Dormir']
steami_screen.clear()
steami_screen.title('Que faire ?')
steami_screen.subtitle('Bouton A')
steami_screen.show()

while True:
    if steami_buttons.was_pressed('A'):
        activite = random.choice(activites)
        print(str(activite))
        steami_screen.clear()
        steami_screen.title('Que faire ?')
        steami_screen.text(str(activite), at='CENTER')
        steami_screen.subtitle('Bouton A')
        steami_screen.show()
    utime.sleep_ms(50)
