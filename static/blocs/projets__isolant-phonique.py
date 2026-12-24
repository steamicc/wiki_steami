from steami import Screen
import utime
from steami import Microphone
from steami import Buttons

steami_screen = Screen()
steami_screen.begin()
steami_microphone = Microphone()
steami_buttons = Buttons()

def mesurer(titre):
    steami_screen.clear()
    steami_screen.title(str(titre))
    steami_screen.text('Chut...', at='CENTER')
    steami_screen.show()
    utime.sleep_ms(500)
    somme = 0
    for count in range(60):
        somme = somme + steami_microphone.read()
        utime.sleep_ms(50)
    return somme / 60

def afficher(reference, ecarts):
    steami_screen.clear()
    steami_screen.title('Réf. ' + str(round(reference)) + ' dB')
    steami_screen.line(steami_screen.u(28), steami_screen.u(88), steami_screen.u(100), steami_screen.u(88), color=(153, 153, 153))
    x = 28
    for ecart in ecarts:
        hauteur = 1.5 * max([0, min([ecart, 30])])
        steami_screen.rect(steami_screen.u(x + 1), steami_screen.u(88 - hauteur), steami_screen.u(10), steami_screen.u(hauteur), color=(119, 255, 119), fill=True)
        x = x + 12
    if len(ecarts) == 0:
        steami_screen.subtitle('B : avec isolant')
    else:
        steami_screen.subtitle(*str('No ' + str(len(ecarts)) + ' : ' + str(0 - round(ecarts[-1])) + ' dB').split('\n'))
    steami_screen.show()

reference = 0
ecarts = []
steami_screen.clear()
steami_screen.title('Isolant')
steami_screen.text('A : sans rien', at='CENTER')
steami_screen.show()

while True:
    if steami_buttons.was_pressed('A'):
        reference = mesurer('Sans rien')
        ecarts = []
        print('Référence : ' + str(round(reference, 1)) + ' dB')
        afficher(reference, ecarts)
    if steami_buttons.was_pressed('B') and reference > 0:
        ecarts.append(reference - mesurer('Avec isolant'))
        if len(ecarts) > 6:
            ecarts.pop(0)
        print('Écart : ' + str(round(ecarts[-1], 1)) + ' dB')
        afficher(reference, ecarts)
    utime.sleep_ms(50)
