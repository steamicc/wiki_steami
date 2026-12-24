from steami import Screen
from steami import Buttons
from steami import Microphone
import random
import utime

steami_screen = Screen()
steami_screen.begin()
steami_buttons = Buttons()
steami_microphone = Microphone()

def dessiner(allumee, pointe):
    steami_screen.clear()
    steami_screen.rect(steami_screen.u(54), steami_screen.u(74), steami_screen.u(20), steami_screen.u(40), color=(187, 187, 187), fill=True)
    if allumee:
        steami_screen.triangle(steami_screen.u(55), steami_screen.u(66), steami_screen.u(73), steami_screen.u(66), steami_screen.u(64 + pointe), steami_screen.u(34), color=(255, 85, 85), fill=True)
        steami_screen.circle(steami_screen.u(64), steami_screen.u(64), steami_screen.u(9), color=(255, 255, 85), fill=True)
    else:
        steami_screen.title('A : rallumer')
    steami_screen.show()

allumee = True
souffle = 0
print('Souffler pour éteindre')

while True:
    appui = steami_buttons.was_pressed('A')
    if allumee:
        if steami_microphone.is_loud(75):
            souffle = souffle + 1
            dessiner(allumee, 16)
        else:
            souffle = 0
            dessiner(allumee, random.randint(-3, 3))
        if souffle == 4:
            allumee = False
            print('Éteinte')
            dessiner(allumee, 0)
    elif appui:
        allumee = True
        souffle = 0
        print('Allumée')
    utime.sleep_ms(60)
