from steami import Radio
from steami import Temperature
from steami import Screen
import utime

steami_screen = Screen()
steami_screen.begin()
steami_radio = Radio()
steami_temperature = Temperature()

nom_appareil = steami_radio.name()
print('Nom de la carte : ' + str(nom_appareil))
steami_radio.set_interval(200)
temperature = float(0)

while True:
    valeur = steami_temperature.read()
    if valeur == valeur:
        temperature = valeur
    centiemes = temperature * 100
    steami_radio.advertise(nom_appareil, int(centiemes))
    steami_screen.clear()
    steami_screen.title('BALISE BLE')
    steami_screen.value(round(temperature, 1), unit='C')
    if steami_screen.width < 240:
        steami_screen.subtitle(*str(str(nom_appareil) + '\nEn annonce').split('\n'))
    else:
        steami_screen.subtitle(*str(str(nom_appareil) + '\nAnnonce en cours').split('\n'))
    steami_screen.show()
    utime.sleep_ms(1000)
