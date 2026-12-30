from steami import Battery
from steami import Screen
import utime
from steami import Radio
import random

steami_screen = Screen()
steami_screen.begin()
steami_battery = Battery()
steami_radio = Radio()

def mesurer_moyenne(stabiliser):
    if stabiliser:
        utime.sleep(2)
    somme = 0
    for count in range(10):
        somme = somme - steami_battery.current()
        for nom in steami_radio.devices('STeaMi'):
            if steami_radio.received(nom) and steami_radio.value(nom) != None:
                print('Reçu de ' + str(nom) + ' : ' + str(steami_radio.value(nom)))
        utime.sleep(0.5)
    return somme / 10

def afficher_ecart(nom, courant, temoin):
    print(str(nom) + str(round(courant, 2)) + ' mA soit ' + str(round(courant - temoin, 2)) + " mA d'écart du témoin")

if not steami_battery.begin():
    print('Pas de jauge : ' + str(steami_battery.error()))
    steami_screen.clear()
    steami_screen.title('BATTERIE')
    steami_screen.subtitle(*str('Pas de jauge\n' + str(steami_battery.error())).split('\n'))
    steami_screen.show()
    while True:
        utime.sleep(1)
nom_carte = steami_radio.name()
print('Nom de la carte : ' + str(nom_carte))
steami_radio.set_interval(150)
steami_radio.listen(False)

while True:
    print('Tâche BLE : début du scan...')
    steami_screen.clear()
    steami_screen.subtitle(*str('Mesure en\ncours ...').split('\n'))
    steami_screen.show()
    temoin = mesurer_moyenne(False)
    print('[Conso TÉMOIN] ' + str(round(temoin, 2)) + ' mA')
    print('>> SCAN : début')
    steami_radio.listen()
    scan = mesurer_moyenne(True)
    print('>> SCAN : fin')
    steami_radio.listen(False)
    afficher_ecart('[Conso SCAN] ', scan, temoin)
    utime.sleep(1)
    print('>> ADV : début')
    valeur_annonce = random.randint(0, 100)
    steami_radio.advertise(nom_carte, valeur_annonce)
    annonce = mesurer_moyenne(True)
    print('>> ADV : fin')
    steami_radio.stop_advertising()
    print('Annonce terminée. Valeur aléatoire envoyée : ' + str(valeur_annonce))
    afficher_ecart('[Conso ADV] ', annonce, temoin)
    utime.sleep(2)
    steami_screen.clear()
    steami_screen.subtitle(*str(str(nom_carte) + '\nT : ' + str(round(temoin, 2)) + ' mA\nS : ' + str(round(scan, 2)) + ' mA\nA : ' + str(round(annonce, 2)) + ' mA').split('\n'))
    steami_screen.show()
    utime.sleep(5)
    steami_screen.clear()
    steami_screen.show()
