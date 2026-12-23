from steami import Screen
from steami import tone
import utime
from steami import Buttons

steami_screen = Screen()
steami_screen.begin()
steami_buttons = Buttons()

def jouer(titre, notes, durees):
    print(str(titre))
    steami_screen.clear()
    steami_screen.text(str(titre), at='CENTER')
    steami_screen.show()
    for i in range(0, len(notes), 1):
        tone(int(notes[int(i)]), int(durees[int(i)]))
        utime.sleep_ms(int(1.3 * durees[int(i)]))

def accueil():
    steami_screen.clear()
    steami_screen.title('Musique')
    steami_screen.text('Choisir', at='CENTER')
    steami_screen.subtitle('avec la croix')
    steami_screen.show()

while True:
    accueil()
    bouton = steami_buttons.wait_for_press()
    if bouton == 'UP':
        jouer('Clair de lune', [523, 523, 523, 587, 659, 587, 523, 659, 587, 587, 523], [250, 250, 250, 250, 500, 500, 250, 250, 250, 250, 700])
    elif bouton == 'RIGHT':
        jouer('Frère Jacques', [523, 587, 659, 523, 523, 587, 659, 523, 659, 698, 784, 659, 698, 784], [300, 300, 300, 300, 300, 300, 300, 300, 300, 300, 600, 300, 300, 600])
    elif bouton == 'DOWN':
        jouer('Ode à la joie', [659, 659, 698, 784, 784, 698, 659, 587, 523, 523, 587, 659, 659, 587, 587], [300, 300, 300, 300, 300, 300, 300, 300, 300, 300, 300, 300, 450, 150, 600])
    elif bouton == 'LEFT':
        jouer('Korobeïniki', [659, 494, 523, 587, 523, 494, 440, 440, 523, 659, 587, 523, 494, 523, 587, 659, 523, 440, 440], [400, 200, 200, 400, 200, 200, 400, 200, 200, 400, 200, 200, 600, 200, 400, 400, 400, 400, 600])
