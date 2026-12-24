from steami import Screen
from steami import Microphone
import utime

steami_screen = Screen()
steami_screen.begin()
steami_microphone = Microphone()

while True:
    steami_screen.clear()
    steami_screen.title('Son')
    niveau = steami_microphone.read()
    if niveau > 0:
        steami_screen.value(round(niveau), unit='dB')
    else:
        steami_screen.text('Pas de son', at='CENTER')
    steami_screen.show()
    print(str(niveau))
    utime.sleep_ms(500)
