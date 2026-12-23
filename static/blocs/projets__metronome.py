import utime
from steami import Screen
from steami import Buttons
from steami import tone

steami_screen = Screen()
steami_screen.begin()
steami_buttons = Buttons()

def afficher(tempo, actif):
    steami_screen.clear()
    steami_screen.value(tempo, unit='bpm')
    if actif:
        steami_screen.title('En marche')
        steami_screen.subtitle('A : arrêt')
    else:
        steami_screen.title('Arrêt')
        steami_screen.subtitle('A : départ')
    steami_screen.show()

tempo = 100
actif = False
temps = 0
dernier = utime.ticks_ms()
afficher(tempo, actif)

while True:
    if steami_buttons.was_pressed('A'):
        actif = not actif
        temps = 0
        afficher(tempo, actif)
    if steami_buttons.was_pressed('UP') and tempo < 200:
        tempo = tempo + 5
        afficher(tempo, actif)
    if steami_buttons.was_pressed('DOWN') and tempo > 40:
        tempo = tempo - 5
        afficher(tempo, actif)
    if actif and utime.ticks_diff(utime.ticks_ms(), dernier) >= 60000 / tempo:
        dernier = utime.ticks_ms()
        if temps == 0:
            tone(int(1760), int(40))
        else:
            tone(int(880), int(40))
        temps = (temps + 1) % 4
    utime.sleep_ms(5)
