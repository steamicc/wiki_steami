from steami import Microphone
import utime
from steami import Screen
from steami import Led

steami_screen = Screen()
steami_screen.begin()
steami_microphone = Microphone()
steami_led = Led()

def mesurer():
    while not steami_microphone.level_ready():
        utime.sleep_ms(1)
    return steami_microphone.read()

def message(ligne):
    steami_screen.clear()
    steami_screen.title('Morse')
    steami_screen.text(str(ligne), at='CENTER')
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
crete = 0
son = 0
silence = 0
steami_microphone.set_window(20)
message('Silence...')
seuil = 0
for count in range(50):
    niveau = mesurer()
    if niveau > seuil:
        seuil = niveau
seuil = seuil + 10
message('Ecoute')

while True:
    niveau = mesurer()
    if niveau > seuil and niveau > crete - 10:
        if niveau > crete:
            crete = niveau
        steami_led.on(Led.GREEN)
        son = son + 20
        silence = 0
    else:
        steami_led.off()
        if son >= 200:
            signe = str(signe) + '-'
        elif son >= 40:
            signe = str(signe) + '.'
        son = 0
        silence = silence + 20
        if silence == 1000:
            crete = 0
        if silence == 1000 and signe != '':
            texte = texte + decoder(signe)
            print('Texte : ' + str(texte))
            steami_screen.clear()
            steami_screen.title(str(signe))
            steami_screen.value(decoder(signe), unit='')
            steami_screen.subtitle(*str(texte).split('\n'))
            steami_screen.show()
            signe = ''
