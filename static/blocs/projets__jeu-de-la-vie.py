import random
from steami import Screen
import math
from steami import Buttons
import utime

steami_screen = Screen()
steami_screen.begin()
steami_buttons = Buttons()

def semer():
    global vivantes
    vivantes = []
    for count in range(144):
        if random.randint(1, 10) <= 3:
            vivantes.append(1)
        else:
            vivantes.append(0)

def generation():
    global vivantes
    suivantes = []
    steami_screen.clear()
    for case in range(0, 144, 1):
        avant = vivantes[int((case - 13) % 144)] + (vivantes[int((case - 12) % 144)] + (vivantes[int((case - 11) % 144)] + vivantes[int((case - 1) % 144)]))
        apres = vivantes[int((case + 1) % 144)] + (vivantes[int((case + 11) % 144)] + (vivantes[int((case + 12) % 144)] + vivantes[int((case + 13) % 144)]))
        if avant + apres == 3 or avant + (apres + vivantes[int(case)]) == 3:
            suivantes.append(1)
        else:
            suivantes.append(0)
        if vivantes[int(case)] == 1:
            steami_screen.rect(steami_screen.u(4 + 10 * (case % 12)), steami_screen.u(4 + 10 * math.floor(case / 12)), steami_screen.u(9), steami_screen.u(9), color=(119, 255, 119), fill=True)
    steami_screen.subtitle(*str('Tour ' + str(numero)).split('\n'))
    steami_screen.show()
    vivantes = suivantes

vivantes = []
numero = 0
pause = False
semer()

while True:
    if steami_buttons.was_pressed('A'):
        semer()
        numero = 0
    if steami_buttons.was_pressed('B'):
        pause = not pause
    if not pause:
        generation()
        numero = numero + 1
    utime.sleep_ms(50)
