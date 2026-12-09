from steami import Screen
import utime
from steami import Buttons
from steami import Radio
from steami_screen import RED
from steami_screen import LIGHT
from steami_screen import GRAY
import math

steami_screen = Screen()
steami_screen.begin()
steami_buttons = Buttons()
steami_radio = Radio()

def rssi_vers_proximite(rssi):
    borne = max([RSSI_MIN, min([RSSI_MAX, rssi])])
    rapport = (borne - RSSI_MIN) / (RSSI_MAX - RSSI_MIN)
    pourcentage = rapport * 100
    return int(pourcentage)

def couleur_proximite(proximite):
    if proximite > 70:
        return RED
    if proximite > 40:
        return LIGHT
    return GRAY

def moyenne_rssi(rssi):
    mesures_rssi.append(rssi)
    if len(mesures_rssi) > RSSI_SAMPLES:
        mesures_rssi.pop(0)
    return math.floor(sum(mesures_rssi) / len(mesures_rssi))

NOM_BALISE = 'Beacon_M1'
RSSI_SAMPLES = 2
RSSI_MIN = -90
RSSI_MAX = -30
CHOIX_MODE_S = 10
mesures_rssi = []
print('Tenir le bouton HAUT pour le mode BALISE, le relâcher pour le mode SCANNER.')
est_balise = False
for reste in range(CHOIX_MODE_S, 0, -1):
    steami_screen.clear()
    steami_screen.title('CHOIX MODE')
    steami_screen.subtitle(*str('HAUT : BALISE\nsinon : SCANNER\n' + str(reste) + 's...').split('\n'))
    steami_screen.show()
    utime.sleep_ms(1000)
    if steami_buttons.is_pressed('UP'):
        print('Bouton HAUT tenu -> mode BALISE')
        est_balise = True
        break
if not est_balise:
    print('Bouton HAUT relâché -> mode SCANNER')
steami_screen.clear()
if est_balise:
    steami_screen.title('MODE BALISE')
else:
    steami_screen.title('MODE SCANNER')
steami_screen.subtitle('Démarrage...')
steami_screen.show()
utime.sleep_ms(1000)
if est_balise:
    steami_radio.set_interval(50)
    steami_radio.advertise(NOM_BALISE)
    print('Mode balise : annonce sous le nom ' + str(NOM_BALISE))
    while True:
        steami_screen.clear()
        steami_screen.title('BALISE')
        steami_screen.subtitle(*str(str(NOM_BALISE) + '\nEn émission').split('\n'))
        steami_screen.show()
        utime.sleep_ms(1000)
else:
    steami_radio.listen()
    compteur_affichage = 0
    while True:
        if steami_radio.received(NOM_BALISE):
            rssi = steami_radio.rssi(NOM_BALISE)
            rssi_courant = moyenne_rssi(rssi)
            print('RSSI : ' + str(rssi) + ' dBm, moyenne : ' + str(rssi_courant) + ' dBm')
            compteur_affichage = compteur_affichage + 1
            if compteur_affichage >= 3:
                compteur_affichage = 0
                proximite = rssi_vers_proximite(rssi_courant)
                steami_screen.clear()
                steami_screen.title('PROXIMITÉ')
                steami_screen.gauge(proximite, 0, 100, color=couleur_proximite(proximite))
                steami_screen.value(str(rssi_courant), unit='dBm')
                steami_screen.subtitle(*str(str(proximite) + '%').split('\n'))
                steami_screen.show()
        utime.sleep_ms(50)
