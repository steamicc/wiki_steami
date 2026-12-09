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

NOM_CARTE = 'STeaMi-R2'
print('Nom de la carte : ' + str(NOM_CARTE))
steami_radio.set_interval(150)
steami_radio.listen()

while True:
    nouveau_code = False
    presence = 0
    lignes = []
    for nom in steami_radio.devices('STeaMi'):
        valeur = steami_radio.value(nom)
        if valeur != None:
            if nom[:8] != 'STeaMi-R':
                if steami_radio.received(nom):
                    print('Reçu de ' + str(nom) + ' : ' + str(valeur) + ' mm')
            elif nom == 'STeaMi-R1':
                if steami_radio.received(nom):
                    print('Présence reçue de ' + str(nom) + ' : ' + str(valeur))
                    nouveau_code = True
                    presence = valeur
            if len(lignes) < 4:
                lignes.append(str(nom[-4:]) + ': ' + str(valeur))
    courant = steami_battery.current()
    pas = steami_screen.text_height() + steami_screen.u(2)
    steami_screen.clear()
    steami_screen.text(str(NOM_CARTE), at='N')
    steami_screen.text('E:' + str(round(courant, 2)) + ' mA', at=(centrer_x('E:000.00 mA'), steami_screen.u(34)))
    y = steami_screen.u(48)
    for ligne in lignes:
        steami_screen.text(str(ligne), at=(centrer_x('XXXX: XXX'), y))
        y = pas + y
    steami_screen.show()
    if nouveau_code:
        print(str(NOM_CARTE) + ' annonce la présence : ' + str(presence))
        if presence == 0:
            steami_radio.advertise(NOM_CARTE, 0, size=1)
            steami_led.on(Led.RED)
        elif presence == 1:
            steami_radio.advertise(NOM_CARTE, 1, size=1)
            steami_led.on(Led.GREEN)
        else:
            steami_radio.advertise(NOM_CARTE, 2, size=1)
            steami_led.on(Led.BLUE)
        utime.sleep_ms(500)
        steami_led.off()
    elif steami_radio.value('STeaMi-R1') == None:
        steami_radio.stop_advertising()
    utime.sleep_ms(200)
