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

while True:
    steami_screen.clear()
    steami_screen.title('Météo')
    steami_screen.value(round(steami_temperature.read(), 1), unit='°C')
    steami_screen.bar(steami_humidity.read(), 100)
    steami_screen.show()
    print(str(steami_temperature.read()))
    print(str(steami_humidity.read()))
    print(str(steami_pressure.read()))
    utime.sleep(2)
