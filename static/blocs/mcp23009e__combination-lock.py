from steami import Screen
from steami import Buttons
from steami import tone
from steami import Led
import utime

steami_screen = Screen()
steami_screen.begin()
steami_buttons = Buttons()
steami_led = Led()

def afficher(titre, texte):
    steami_screen.clear()
    steami_screen.title(str(titre))
    steami_screen.text(str(texte), at='CENTER')
    steami_screen.show()

secret = ['UP', 'UP', 'DOWN', 'LEFT', 'RIGHT']
rang = 0
afficher('Serrure', 'Fermée')

while True:
    bouton = steami_buttons.wait_for_press()
    attendu = secret[int(rang)]
    if bouton == attendu:
        rang = rang + 1
        tone(int(880), int(60))
        afficher('Serrure', str(rang) + ' sur ' + str(len(secret)))
    else:
        rang = 0
        tone(int(200), int(300))
        afficher('FAUX', 'Recommencer')
    if rang == len(secret):
        print('OUVERT')
        steami_led.on(Led.GREEN)
        tone(int(1320), int(400))
        afficher('OUVERT', 'Bravo !')
        utime.sleep(2)
        steami_led.off(Led.GREEN)
        rang = 0
        afficher('Serrure', 'Fermée')
