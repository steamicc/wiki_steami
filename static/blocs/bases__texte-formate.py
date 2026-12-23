from steami import Temperature
from steami import Humidity
import utime

steami_temperature = Temperature()
steami_humidity = Humidity()

while True:
    temperature = round(steami_temperature.read(), 1)
    humidite = round(steami_humidity.read())
    print('Il fait ' + str(temperature) + ' °C, avec ' + str(humidite) + " % d'humidité.")
    utime.sleep(2)
