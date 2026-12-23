import utime
import random
from steami import Buttons
from steami import tone
from steami import Screen

steami_screen = Screen()
steami_screen.begin()
steami_buttons = Buttons()

def montrer(direction, duree):
    steami_screen.clear()
    if direction == 'UP':
        steami_screen.text('Haut', at='N')
        tone(int(523), int(200))
    elif direction == 'DOWN':
        steami_screen.text('Bas', at='S')
        tone(int(262), int(200))
    elif direction == 'LEFT':
        steami_screen.text('Gauche', at='W')
        tone(int(330), int(200))
    else:
        steami_screen.text('Droite', at='E')
        tone(int(392), int(200))
    steami_screen.show()
    utime.sleep_ms(duree)
    steami_screen.clear()
    steami_screen.show()
    utime.sleep_ms(150)

def dire(titre, texte):
    steami_screen.clear()
    steami_screen.title(str(titre))
    steami_screen.text(str(texte), at='CENTER')
    steami_screen.show()

sequence = []
reussi = True
while reussi:
    dire('Simon', 'Regarder')
    utime.sleep(1)
    sequence.append(random.choice(['UP', 'DOWN', 'LEFT', 'RIGHT']))
    for direction in sequence:
        montrer(direction, 500)
    dire('Simon', 'À toi !')
    for direction in sequence:
        if reussi:
            bouton = steami_buttons.wait_for_press()
            if bouton == direction:
                montrer(direction, 100)
            else:
                reussi = False
    utime.sleep_ms(500)
print('Score : ' + str(len(sequence) - 1))
tone(int(200), int(600))
dire('Perdu', 'Score : ' + str(len(sequence) - 1))
