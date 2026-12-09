from steami import Battery
from steami import Screen
import utime
from steami import Radio
import random

steami_screen = Screen()
steami_screen.begin()
steami_battery = Battery()
steami_radio = Radio()

def mesurer_moyenne():
    utime.sleep(1)
    somme = 0
    for count in range(10):
        somme = somme - steami_battery.current()
        utime.sleep(0.5)
    return somme / 10

def annoncer(nom, intervalle_ms):
    steami_radio.set_interval(intervalle_ms)
    steami_radio.advertise(nom, random.randint(0, 255))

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
steami_radio.listen(False)

while True:
    print('>> TÉMOIN (repos)')
    temoin = mesurer_moyenne()
    print('[TÉMOIN] Consommation : ' + str(round(temoin, 2)) + ' mA')
    print('>> Annonce rapide (intervalle 100 ms)')
    annoncer('STM32WB55_FAST', 100)
    rapide = mesurer_moyenne()
    steami_radio.stop_advertising()
    afficher_ecart('[ADV RAPIDE] Consommation : ', rapide, temoin)
    print('>> Annonce lente (intervalle 1 s)')
    annoncer('STM32WB55_SLOW', 1000)
    lente = mesurer_moyenne()
    steami_radio.stop_advertising()
    afficher_ecart('[ADV LENT] Consommation : ', lente, temoin)
    steami_screen.clear()
    steami_screen.subtitle(*str('T: ' + str(round(temoin, 1)) + ' mA\nADV R: ' + str(round(rapide, 1)) + ' mA\nADV L: ' + str(round(lente, 1)) + ' mA').split('\n'))
    steami_screen.show()
    utime.sleep(5)
    steami_screen.clear()
    steami_screen.show()
