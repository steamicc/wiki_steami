from steami import Microphone
from steami import Screen
import utime
import math

steami_screen = Screen()
steami_screen.begin()
steami_microphone = Microphone()

def note_de(hz):
    global nom_note
    global cents
    logarithme = math.log(hz / 440) / math.log(2)
    midi = 69 + 12 * logarithme
    proche = round(midi)
    cents = round((midi - proche) * 100)
    indice = proche % 12
    lettre = noms_notes[int(indice)]
    octave = math.floor(proche / 12) - 1
    nom_note = str(lettre) + str(octave)

def dessiner(hz, nom, ecart):
    steami_screen.clear()
    steami_screen.title('ACCORDEUR')
    if nom != '':
        if ecart >= 0:
            signe = '+'
        else:
            signe = ''
        steami_screen.value(nom, unit='')
        steami_screen.subtitle(*str(str(round(hz, 1)) + ' Hz\n' + str(signe) + str(ecart) + ' cents').split('\n'))
        print(str(round(hz, 1)) + ' Hz  ' + str(nom) + ' ' + str(signe) + str(ecart) + ' cents')
    else:
        steami_screen.value('--', unit='')
        steami_screen.subtitle('Jouer une note')
    steami_screen.show()

noms_notes = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B']
nom_note = ''
cents = 0
if not steami_microphone.begin():
    print('Pas de microphone : ' + str(steami_microphone.error()))
    steami_screen.clear()
    steami_screen.title('ACCORDEUR')
    steami_screen.subtitle(*str('Pas de micro\n' + str(steami_microphone.error())).split('\n'))
    steami_screen.show()
    while True:
        utime.sleep_ms(1000)
print('Faire un son : siffler, chanter ou jouer une note.')
precedente = ''

while True:
    hz = steami_microphone.frequency()
    nom_note = ''
    cents = 0
    if hz >= 100:
        note_de(hz)
    if nom_note == precedente:
        nom_affiche = nom_note
    else:
        nom_affiche = ''
    dessiner(hz, nom_affiche, cents)
    precedente = nom_note
    utime.sleep_ms(100)
