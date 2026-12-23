from steami import Screen
from steami import Buttons
import utime
import random
from steami import Accelerometer
from steami import tone

steami_screen = Screen()
steami_screen.begin()
steami_buttons = Buttons()
steami_accelerometer = Accelerometer()

def afficher(titre, texte):
    steami_screen.clear()
    steami_screen.title(str(titre))
    steami_screen.text(str(texte), at='CENTER')
    steami_screen.show()

mots = ['Volcan', 'Girafe', 'Robot', 'Pizza', 'Fusée', 'Piano', 'Hibou', 'Vélo', 'Orage', 'Cactus']

while True:
    afficher('Sur le front', 'A : jouer')
    while not steami_buttons.was_pressed('A'):
        utime.sleep_ms(50)
    trouves = 0
    debut = utime.ticks_ms()
    while utime.ticks_diff(utime.ticks_ms(), debut) < 60000:
        mot = random.choice(mots)
        afficher('Fais deviner', mot)
        while steami_accelerometer.orientation() == 'SCREEN_DOWN' or steami_accelerometer.orientation() == 'SCREEN_UP':
            utime.sleep_ms(50)
        while not (steami_accelerometer.orientation() == 'SCREEN_DOWN' or steami_accelerometer.orientation() == 'SCREEN_UP'):
            utime.sleep_ms(50)
        if steami_accelerometer.orientation() == 'SCREEN_DOWN':
            trouves = trouves + 1
            print('Trouvé : ' + str(mot))
            tone(int(1320), int(150))
        else:
            print('Passé : ' + str(mot))
            tone(int(220), int(150))
    tone(int(440), int(800))
    afficher('Mots trouvés', trouves)
    utime.sleep(4)
