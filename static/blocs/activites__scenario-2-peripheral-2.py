from steami import Radio
import math
from steami import Screen
from steami import Battery
from steami import Led
import utime

steami_screen = Screen()
steami_screen.begin()
steami_radio = Radio()
steami_battery = Battery()
steami_led = Led()

def centrer_x(gabarit):
    return max([math.floor((steami_screen.width - len(gabarit) * 8) / 2), 0])

NOM_CARTE = 'STeaMi-A'
print('Nom de la carte : ' + str(NOM_CARTE))
steami_radio.listen()

while True:
    lignes = []
    for nom in steami_radio.devices('STeaMi'):
        valeur = steami_radio.value(nom)
        if valeur != None and (nom[:8] != 'STeaMi-R' or nom == 'STeaMi-R2'):
            if nom != 'STeaMi-R2':
                if steami_radio.received(nom):
                    print('Reçu de ' + str(nom) + ' : ' + str(valeur) + ' mm')
            if len(lignes) < 4:
                lignes.append(str(nom[-4:]) + ': ' + str(valeur))
    courant = steami_battery.current()
    pas = steami_screen.text_height() + steami_screen.u(2)
    steami_screen.clear()
    steami_screen.text(str(NOM_CARTE), at='N')
    y = steami_screen.u(40)
    for ligne in lignes:
        steami_screen.text(str(ligne), at=(centrer_x('XXXX: XXX'), y))
        y = pas + y
    steami_screen.text('I: ' + str(round(courant, 1)) + ' mA', at=(centrer_x('I: XX.X mA'), y + steami_screen.u(5)))
    steami_screen.show()
    if steami_radio.received('STeaMi-R2') and steami_radio.value('STeaMi-R2') != None:
        presence = steami_radio.value('STeaMi-R2')
        if presence == 0:
            steami_led.on(Led.RED)
            print('Présence détectée à moins de 300 mm !')
        elif presence == 1:
            steami_led.on(Led.GREEN)
            print('Présence détectée entre 300 mm et 600 mm !')
        elif presence == 2:
            steami_led.on(Led.BLUE)
            print('Présence détectée au-delà de 600 mm !')
        utime.sleep_ms(200)
        steami_led.off()
    utime.sleep_ms(300)
