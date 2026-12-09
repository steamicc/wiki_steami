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

NOM_CARTE = 'STeaMi-R1'
SEUIL_PROCHE_MM = 300
SEUIL_MOYEN_MM = 600
print('Nom de la carte : ' + str(NOM_CARTE))
steami_radio.set_interval(150)
steami_radio.listen()

while True:
    nouvelle_distance = False
    distance_relayee = 0
    lignes = []
    for nom in steami_radio.devices('STeaMi'):
        valeur = steami_radio.value(nom)
        if nom[:8] != 'STeaMi-R' and valeur != None:
            if steami_radio.received(nom):
                print('Reçu de ' + str(nom) + ' : ' + str(valeur) + ' mm')
                if nom == 'STeaMi-S':
                    nouvelle_distance = True
                    distance_relayee = valeur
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
    if nouvelle_distance:
        print(str(NOM_CARTE) + ' annonce la distance : ' + str(distance_relayee) + ' mm')
        if distance_relayee >= 0 and distance_relayee < SEUIL_PROCHE_MM:
            steami_radio.advertise(NOM_CARTE, 0, size=1)
            steami_led.on(Led.RED)
        elif distance_relayee >= 0 and distance_relayee < SEUIL_MOYEN_MM:
            steami_radio.advertise(NOM_CARTE, 1, size=1)
            steami_led.on(Led.GREEN)
        else:
            steami_radio.advertise(NOM_CARTE, 2, size=1)
            steami_led.on(Led.BLUE)
        utime.sleep_ms(500)
        steami_led.off()
    elif steami_radio.value('STeaMi-S') == None:
        steami_radio.stop_advertising()
    utime.sleep_ms(200)
