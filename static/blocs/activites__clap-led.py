from steami import Led
from steami import Microphone
from steami import Screen
import utime
from steami_screen import BLUE
from steami_screen import GRAY

steami_screen = Screen()
steami_screen.begin()
steami_led = Led()
steami_microphone = Microphone()

def dessiner(allumee, claquements):
    steami_screen.clear()
    steami_screen.title('CLAQUEMENTS')
    if allumee:
        steami_screen.value('ON', unit='', color=BLUE)
    else:
        steami_screen.value('OFF', unit='', color=GRAY)
    steami_screen.subtitle(*str('Nombre : ' + str(claquements) + '\n' + str(CONSIGNE)).split('\n'))
    steami_screen.show()

FENETRE_MS = 10
CLAP_DB = 80
HOLD_OFF_MS = 300
steami_led.off(Led.BLUE)
if not steami_microphone.begin():
    print('Pas de microphone : ' + str(steami_microphone.error()))
    steami_screen.clear()
    steami_screen.title('CLAQUEMENTS')
    steami_screen.subtitle(*str('Pas de micro\n' + str(steami_microphone.error())).split('\n'))
    steami_screen.show()
    while True:
        utime.sleep_ms(1000)
steami_microphone.set_window(FENETRE_MS)
PETIT_ECRAN = steami_screen.width < 240
CONSIGNE = 'Applaudir' if PETIT_ECRAN else 'Taper des mains'
allumee = False
claquements = 0
dessiner(allumee, claquements)
print('Taper des mains près de la carte.')

while True:
    if steami_microphone.level_ready() and steami_microphone.is_loud(CLAP_DB):
        instant = utime.ticks_ms()
        claquements = claquements + 1
        allumee = not allumee
        if allumee:
            steami_led.on(Led.BLUE)
        else:
            steami_led.off(Led.BLUE)
        print('Claquement ' + str(claquements) + ' : LED ' + str('allumée' if allumee else 'éteinte'))
        dessiner(allumee, claquements)
        while utime.ticks_diff(utime.ticks_ms(), instant) < HOLD_OFF_MS:
            utime.sleep_ms(10)
        niveau = steami_microphone.read()
    utime.sleep_ms(1)
