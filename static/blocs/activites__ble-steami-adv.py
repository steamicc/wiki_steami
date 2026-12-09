from steami import Radio
import math
from steami import Screen
from steami import Distance
import utime

steami_screen = Screen()
steami_screen.begin()
steami_radio = Radio()
steami_distance = Distance()

def centrer_x(gabarit):
    return math.floor((steami_screen.width - len(gabarit) * 8) / 2)

nom_carte = steami_radio.name()
print('Nom de la carte : ' + str(nom_carte))
steami_radio.set_interval(150)
steami_radio.listen()

while True:
    distance_locale = steami_distance.read()
    steami_radio.advertise(nom_carte, distance_locale)
    cartes = steami_radio.devices('STeaMi')
    for nom in cartes:
        if steami_radio.received(nom) and steami_radio.value(nom) != None:
            print('Reçu de ' + str(nom) + ' : ' + str(steami_radio.value(nom)) + ' mm')
    lignes = []
    for nom in cartes:
        mm = steami_radio.value(nom)
        if len(lignes) < 4 and mm != None:
            lignes.append(str(nom[-4:]) + ': ' + str(mm))
    hauteur_ligne = steami_screen.text_height() + steami_screen.u(2)
    steami_screen.clear()
    steami_screen.text(str(nom_carte), at='N')
    steami_screen.text('Moi : ' + str(distance_locale), at=(centrer_x('Moi : XXX'), steami_screen.u(34)))
    y = steami_screen.u(50)
    for ligne in lignes:
        steami_screen.text(str(ligne), at=(centrer_x('XXXX: XXX'), y))
        y = hauteur_ligne + y
    steami_screen.show()
    utime.sleep_ms(200)
