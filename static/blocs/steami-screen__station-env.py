from steami import Screen
from steami import Temperature
from steami import Humidity
from steami import Pressure
import utime

steami_screen = Screen()
steami_screen.begin()
steami_temperature = Temperature()
steami_humidity = Humidity()
steami_pressure = Pressure()

def dessiner(temperature, humidite, pression, verdict, couleur):
    steami_screen.clear()
    steami_screen.gauge(temperature, 0, 50, color=couleur)
    steami_screen.title('CLIMAT')
    steami_screen.value(temperature, unit='C')
    steami_screen.subtitle(*str(str(humidite) + ' % ' + str(pression) + ' hPa\n' + str(verdict)).split('\n'))
    steami_screen.show()

while True:
    temperature = round(steami_temperature.read(), 1)
    humidite = round(steami_humidity.read())
    pression = round(steami_pressure.read())
    ideal = temperature >= 18 and temperature <= 26
    if humidite < 40 or humidite > 60:
        ideal = False
    if temperature > 30 or humidite > 75:
        verdict = 'CHAUD'
        couleur = (255, 85, 85)
    elif temperature < 15 or humidite < 25:
        verdict = 'FROID'
        couleur = (85, 85, 255)
    elif ideal:
        verdict = 'IDEAL'
        couleur = (119, 255, 119)
    else:
        verdict = 'OK'
        couleur = (255, 255, 255)
    print(str(temperature) + ' C, ' + str(humidite) + ' %, ' + str(pression) + ' hPa : ' + str(verdict))
    dessiner(temperature, humidite, pression, verdict, couleur)
    utime.sleep(1)
