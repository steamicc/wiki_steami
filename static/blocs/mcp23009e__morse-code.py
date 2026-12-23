from steami import Screen
from steami import Buttons
import utime
from steami import tone

steami_screen = Screen()
steami_screen.begin()
steami_buttons = Buttons()

def afficher():
    steami_screen.clear()
    steami_screen.title('Morse')
    steami_screen.value(signe, unit='')
    steami_screen.subtitle(*str(texte).split('\n'))
    steami_screen.show()

def decoder(signe):
    for i in range(0, len(codes), 1):
        if codes[int(i)] == signe:
            return lettres[int(i)]
    return '?'

lettres = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z']
codes = ['.-', '-...', '-.-.', '-..', '.', '..-.', '--.', '....', '..', '.---', '-.-', '.-..', '--', '-.', '---', '.--.', '--.-', '.-.', '...', '-', '..-', '...-', '.--', '-..-', '-.--', '--..']
signe = ''
texte = ''
afficher()

while True:
    if steami_buttons.is_pressed('RIGHT'):
        debut = utime.ticks_ms()
        while steami_buttons.is_pressed('RIGHT'):
            tone(int(700), int(50))
            utime.sleep_ms(20)
        if utime.ticks_diff(utime.ticks_ms(), debut) < 400:
            signe = str(signe) + '.'
        else:
            signe = str(signe) + '-'
        afficher()
    if steami_buttons.was_pressed('LEFT'):
        texte = texte + decoder(signe)
        signe = ''
        print('Texte : ' + str(texte))
        afficher()
    if steami_buttons.was_pressed('UP'):
        texte = str(texte) + ' '
        afficher()
    if steami_buttons.was_pressed('DOWN'):
        signe = ''
        afficher()
    utime.sleep_ms(10)
