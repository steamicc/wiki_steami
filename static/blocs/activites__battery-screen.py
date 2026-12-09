from steami import Battery
from steami import Screen
import utime

steami_screen = Screen()
steami_screen.begin()
steami_battery = Battery()

def mesurer_moyenne():
    utime.sleep(2)
    somme = 0
    for count in range(10):
        somme = somme - steami_battery.current()
        utime.sleep(1)
    return somme / 10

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
    print("=== Mesure de consommation d'énergie ===")
    steami_screen.clear()
    steami_screen.show()
    vide = mesurer_moyenne()
    print('1. Moyenne consommation écran vide : ' + str(round(vide, 2)) + ' mA')
    steami_screen.clear()
    steami_screen.text('Consommation:', at=(steami_screen.u(12), steami_screen.u(60)))
    steami_screen.show()
    texte = mesurer_moyenne()
    print('2. Moyenne consommation écran avec texte : ' + str(round(texte, 2)) + ' mA')
    steami_screen.clear((255, 255, 255))
    steami_screen.show()
    plein = mesurer_moyenne()
    print('3. Moyenne consommation plein écran : ' + str(round(plein, 2)) + ' mA')
    steami_screen.clear()
    steami_screen.subtitle(*str('Moyennes:\npour 10 mesures\nVide : ' + str(round(vide, 1)) + ' mA\nTexte : ' + str(round(texte, 1)) + ' mA\nPlein : ' + str(round(plein, 1)) + ' mA').split('\n'))
    steami_screen.show()
    print('========================================')
    utime.sleep(15)
