from steami import Screen
import math
from steami import Buttons
import utime
from steami import tone

steami_screen = Screen()
steami_screen.begin()
steami_buttons = Buttons()

def dessiner(noeud):
    steami_screen.clear()
    steami_screen.rect(steami_screen.u(20), steami_screen.u(63), steami_screen.u(88), steami_screen.u(3), color=(187, 187, 187), fill=True)
    steami_screen.circle(steami_screen.u(16), steami_screen.u(64), steami_screen.u(8), color=(255, 85, 85), fill=True)
    steami_screen.circle(steami_screen.u(112), steami_screen.u(64), steami_screen.u(8), color=(85, 85, 255), fill=True)
    steami_screen.circle(steami_screen.u(64 + 3 * noeud), steami_screen.u(64), steami_screen.u(6), fill=True)
    steami_screen.subtitle('A          B')
    steami_screen.show()

while True:
    noeud = 0
    dessiner(noeud)
    while math.fabs(noeud) < 12:
        if steami_buttons.was_pressed('A'):
            noeud = noeud - 1
            dessiner(noeud)
        if steami_buttons.was_pressed('B'):
            noeud = noeud + 1
            dessiner(noeud)
        utime.sleep_ms(5)
    tone(int(1320), int(500))
    steami_screen.clear()
    if noeud < 0:
        steami_screen.title('A gagne !')
    else:
        steami_screen.title('B gagne !')
    steami_screen.face('happy', compact=True)
    steami_screen.subtitle('Menu : rejouer')
    steami_screen.show()
    while not steami_buttons.was_pressed('MENU'):
        utime.sleep_ms(50)
