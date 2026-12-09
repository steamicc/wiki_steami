from steami import Battery
from steami import Screen
import utime
from steami import Led

steami_screen = Screen()
steami_screen.begin()
steami_battery = Battery()
steami_led = Led()

def allumer(rouge, verte, bleue):
    if rouge:
        steami_led.on(Led.RED)
    else:
        steami_led.off(Led.RED)
    if verte:
        steami_led.on(Led.GREEN)
    else:
        steami_led.off(Led.GREEN)
    if bleue:
        steami_led.on(Led.BLUE)
    else:
        steami_led.off(Led.BLUE)

def mesurer_moyenne():
    somme = 0
    for count in range(10):
        somme = somme - steami_battery.current()
        utime.sleep(1)
    return somme / 10

def mesurer_leds(rouge, verte, bleue):
    allumer(rouge, verte, bleue)
    utime.sleep(2)
    moyenne = mesurer_moyenne()
    allumer(False, False, False)
    return moyenne

def afficher_ecart(nom, courant, temoin):
    print(str(nom) + str(round(courant, 2)) + ' mA soit ' + str(round(courant - temoin, 2)) + " mA d'écart avec témoin")

if not steami_battery.begin():
    print('Pas de jauge : ' + str(steami_battery.error()))
    steami_screen.clear()
    steami_screen.title('BATTERIE')
    steami_screen.subtitle(*str('Pas de jauge\n' + str(steami_battery.error())).split('\n'))
    steami_screen.show()
    while True:
        utime.sleep(1)

while True:
    steami_screen.clear()
    steami_screen.show()
    utime.sleep(1)
    temoin = mesurer_moyenne()
    rouge = mesurer_leds(True, False, False)
    verte = mesurer_leds(False, True, False)
    bleue = mesurer_leds(False, False, True)
    rv = mesurer_leds(True, True, False)
    rb = mesurer_leds(True, False, True)
    vb = mesurer_leds(False, True, True)
    toutes = mesurer_leds(True, True, True)
    steami_screen.clear()
    steami_screen.subtitle(*str('T : ' + str(round(temoin, 1)) + ' mA\nR : ' + str(round(rouge, 1)) + ' mA\nV : ' + str(round(verte, 1)) + ' mA\nB : ' + str(round(bleue, 1)) + ' mA\nR+V : ' + str(round(rv, 1)) + ' mA\nR+B : ' + str(round(rb, 1)) + ' mA\nV+B : ' + str(round(vb, 1)) + ' mA\nRVB : ' + str(round(toutes, 1)) + ' mA').split('\n'))
    steami_screen.show()
    print('========== Résultats ==========')
    print('Témoin : ' + str(round(temoin, 2)) + ' mA')
    afficher_ecart('Rouge: ', rouge, temoin)
    afficher_ecart('Vert : ', verte, temoin)
    afficher_ecart('Bleu : ', bleue, temoin)
    afficher_ecart('Rouge + Vert: ', rv, temoin)
    afficher_ecart('Rouge + Bleu: ', rb, temoin)
    afficher_ecart('Vert + Bleu : ', vb, temoin)
    afficher_ecart('Toutes LEDs: ', toutes, temoin)
    utime.sleep(10)
