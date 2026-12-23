from steami import Screen
from steami import Accelerometer
import random
import utime

steami_screen = Screen()
steami_screen.begin()
steami_accelerometer = Accelerometer()

reponses = ['Oui', 'Non', 'Bien sûr', 'Peut-être', 'Jamais', 'Plus tard']
retournee = False
steami_screen.clear()
steami_screen.title('Une question ?')
steami_screen.text('Retourne-moi', at='CENTER')
steami_screen.show()
print('Poser la carte écran vers le bas, puis la retourner')

while True:
    position = steami_accelerometer.orientation()
    if position == 'SCREEN_DOWN':
        retournee = True
    elif position == 'SCREEN_UP' and retournee:
        retournee = False
        reponse = random.choice(reponses)
        print('Réponse : ' + str(reponse))
        steami_screen.clear()
        steami_screen.title('La boule dit')
        steami_screen.text(str(reponse), at='CENTER')
        steami_screen.show()
    utime.sleep_ms(50)
