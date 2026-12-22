from steami import Buttons
from steami import no_tone
from steami import Screen
import utime
from steami import tone

steami_screen = Screen()
steami_screen.begin()
steami_buttons = Buttons()

def afficher_menu():
    steami_screen.clear()
    steami_screen.title('Minuteur')
    steami_screen.text('Choisir :', at='CENTER')
    steami_screen.subtitle(*str('A : 3 min\nB : 6 min\nMENU : 9 min').split('\n'))
    steami_screen.show()

def minutes_choisies(bouton):
    if bouton == 'A':
        return 3
    if bouton == 'B':
        return 6
    if bouton == 'MENU':
        return 9
    return 0

def afficher_temps(restant_ms, duree_ms):
    secondes = int((restant_ms + 999) / 1000)
    texte = '0' + str(int(secondes / 60)) + ':'
    if secondes % 60 < 10:
        texte = str(texte) + '0'
    texte = str(texte) + str(secondes % 60)
    steami_screen.clear()
    steami_screen.title('Minuteur')
    steami_screen.value(texte, unit='', label='Temps restant')
    steami_screen.bar(restant_ms, duree_ms)
    steami_screen.show()

def decompter(duree_ms):
    debut = utime.ticks_ms()
    restant_ms = duree_ms
    while restant_ms > 0:
        afficher_temps(restant_ms, duree_ms)
        utime.sleep_ms(100)
        restant_ms = duree_ms - utime.ticks_diff(utime.ticks_ms(), debut)

def jouer_note(frequence, duree_ms, silence_ms):
    tone(int(frequence), int(duree_ms))
    utime.sleep_ms(duree_ms + silence_ms)

def sonner_alarme():
    steami_screen.clear()
    steami_screen.title('Minuteur')
    steami_screen.value('00:00', unit='')
    steami_screen.subtitle('Temps écoulé !')
    steami_screen.show()
    for count in range(3):
        jouer_note(880, 150, 80)
        jouer_note(660, 150, 80)
        jouer_note(440, 300, 200)

try:
    while True:
        afficher_menu()
        minutes = minutes_choisies(steami_buttons.wait_for_press())
        if minutes > 0:
            decompter(minutes * 60000)
            sonner_alarme()
finally:
    no_tone()
    steami_screen.clear()
    steami_screen.show()
