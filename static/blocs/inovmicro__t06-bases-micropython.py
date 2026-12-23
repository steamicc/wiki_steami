from steami import Buttons
import utime
import random
from steami import Led

steami_buttons = Buttons()
steami_led = Led()

def montrer(couleur, duree_ms):
    if couleur == 'rouge':
        steami_led.on(Led.RED)
    else:
        steami_led.on(Led.BLUE)
    utime.sleep_ms(duree_ms)
    steami_led.off()

try:
    while True:
        print('Rouge (A) ou bleu (B) ?')
        bouton = ''
        while not (bouton == 'A' or bouton == 'B'):
            bouton = steami_buttons.wait_for_press()
        if bouton == 'A':
            choix = 'rouge'
        else:
            choix = 'bleu'
        montrer(choix, 500)
        utime.sleep_ms(500)
        if random.randint(1, 2) == 1:
            tirage = 'rouge'
        else:
            tirage = 'bleu'
        montrer(tirage, 1000)
        if choix == tirage:
            print('Gagné !')
        else:
            print('Perdu !')
        utime.sleep_ms(500)
finally:
    steami_led.off()
