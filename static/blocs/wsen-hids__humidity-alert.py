from steami import Humidity
from steami import tone
import utime

steami_humidity = Humidity()

seuil = 70

while True:
    humidite = round(steami_humidity.read(), 1)
    print('Humidité : ' + str(humidite) + ' %')
    if humidite > seuil:
        print('Attention : humidité trop haute')
        for count in range(2):
            tone(int(1500), int(200))
            utime.sleep_ms(300)
    utime.sleep(1)
