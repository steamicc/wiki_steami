from steami import Microphone
from steami import Buttons
import utime
from steami import Screen

steami_screen = Screen()
steami_screen.begin()
steami_microphone = Microphone()
steami_buttons = Buttons()

reference = 70
ecart = 0

while True:
    mesure = steami_microphone.read()
    if steami_buttons.was_pressed('A'):
        somme = 0
        for count in range(25):
            somme = somme + steami_microphone.read()
            utime.sleep_ms(200)
        ecart = somme / 25 - reference
    steami_screen.clear()
    steami_screen.title('Son')
    steami_screen.value(round(mesure - ecart), unit='dB')
    steami_screen.show()
    utime.sleep_ms(200)
