from steami import Buttons
from steami import Screen
import utime

steami_screen = Screen()
steami_screen.begin()
steami_buttons = Buttons()

planetes = ['Mercure', 'Vénus', 'Terre', 'Mars', 'Jupiter', 'Saturne', 'Uranus', 'Neptune']
rang = 0

while True:
    if steami_buttons.was_pressed('RIGHT'):
        rang = (rang + 1) % len(planetes)
    if steami_buttons.was_pressed('LEFT'):
        rang = (rang - 1) % len(planetes)
    planete = planetes[int(rang)]
    steami_screen.clear()
    steami_screen.title('Planètes')
    steami_screen.text(str(planete), at='CENTER')
    steami_screen.subtitle(*str(str(rang + 1) + ' sur ' + str(len(planetes))).split('\n'))
    steami_screen.show()
    utime.sleep_ms(50)
