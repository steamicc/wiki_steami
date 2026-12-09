from steami import Battery
from steami import Screen
import utime
from steami import tone
from steami import no_tone

steami_screen = Screen()
steami_screen.begin()
steami_battery = Battery()

def attendre(pas):
    global compteur
    global son_actif
    for count in range(int(int(pas))):
        if frequence > 0:
            temps = compteur * 100
            son = temps % (2 * duree) < duree
            if son != son_actif:
                son_actif = son
                if son:
                    tone(int(frequence), int(0))
                else:
                    no_tone()
        utime.sleep_ms(100)
        compteur = compteur + 1

def mesurer_moyenne(f, d):
    global frequence
    global duree
    global compteur
    global son_actif
    frequence = f
    duree = d
    compteur = 0
    son_actif = False
    if frequence > 0:
        attendre(20)
    somme = 0
    for count2 in range(10):
        somme = somme - steami_battery.current()
        attendre(5)
    frequence = 0
    no_tone()
    return somme / 10

if not steami_battery.begin():
    print('Pas de jauge : ' + str(steami_battery.error()))
    steami_screen.clear()
    steami_screen.title('BATTERIE')
    steami_screen.subtitle(*str('Pas de jauge\n' + str(steami_battery.error())).split('\n'))
    steami_screen.show()
    while True:
        utime.sleep(1)
frequence = 0
duree = 0
compteur = 0
son_actif = False
print('==== Mesure consommation buzzer ====')
temoin = mesurer_moyenne(0, 0)
print('Conso témoin (buzzer OFF): ' + str(round(temoin, 2)) + ' mA')
for f in [200, 500, 1000, 2000, 4000]:
    for d in [200, 500, 1000]:
        courant = mesurer_moyenne(f, d)
        print('Fréq : ' + str(f) + ' Hz | Durée: ' + str(d) + ' ms | Conso: ' + str(round(courant, 2)) + ' mA | Diff: ' + str(round(courant - temoin, 2)) + ' mA')
        steami_screen.clear()
        steami_screen.subtitle(*str('Fréq : ' + str(f) + 'Hz\nDurée: ' + str(d) + 'ms\nConso: ' + str(round(courant, 1)) + 'mA\nDiff : ' + str(round(courant - temoin, 1)) + 'mA').split('\n'))
        steami_screen.show()
        utime.sleep(2)
        steami_screen.clear()
        steami_screen.show()
        utime.sleep(1)
print('==== Fin des mesures ====')
