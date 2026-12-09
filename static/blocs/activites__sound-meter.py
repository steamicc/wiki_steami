from steami import Microphone
from steami import Screen
import utime
from steami_screen import RED
from steami_screen import YELLOW
from steami_screen import GREEN

steami_screen = Screen()
steami_screen.begin()
steami_microphone = Microphone()

def couleur(db):
    if db >= SEUIL_TRES_FORT_DB:
        return RED
    if db >= SEUIL_FORT_DB:
        return YELLOW
    return GREEN

def dessiner(db, le_plus_fort):
    steami_screen.clear()
    steami_screen.gauge(db, JAUGE_MIN, JAUGE_MAX, color=couleur(db))
    steami_screen.title('SON')
    if db == db:
        steami_screen.value(str(round(db)), unit='dB SPL')
    else:
        steami_screen.value('--', unit='dB SPL')
    steami_screen.subtitle(*str('max ' + str(round(le_plus_fort))).split('\n'))
    steami_screen.show()

FENETRE_MS = 200
JAUGE_MIN = 30
JAUGE_MAX = 100
SEUIL_FORT_DB = 60
SEUIL_TRES_FORT_DB = 80
if not steami_microphone.begin():
    print('Pas de microphone : ' + str(steami_microphone.error()))
    steami_screen.clear()
    steami_screen.title('SONOMÈTRE')
    steami_screen.subtitle(*str('Pas de micro\n' + str(steami_microphone.error())).split('\n'))
    steami_screen.show()
    while True:
        utime.sleep_ms(1000)
steami_microphone.set_window(FENETRE_MS)
print('Microphone: ' + str(steami_microphone.chip()))
le_plus_fort = float(0)

while True:
    if steami_microphone.level_ready():
        db = steami_microphone.read()
        if db > le_plus_fort:
            le_plus_fort = db
        print(str(round(db, 1)) + ' dB SPL (max ' + str(round(le_plus_fort, 1)) + ')')
        dessiner(db, le_plus_fort)
    utime.sleep_ms(10)
