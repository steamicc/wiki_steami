from steami import Screen
from steami import Temperature
import utime

steami_screen = Screen()
steami_screen.begin()
steami_temperature = Temperature()

while True:
    steami_screen.clear()
    steami_screen.title('Bonjour')
    steami_screen.value(round(steami_temperature.read(), 1), unit='°C')
    steami_screen.show()
    print(str(steami_temperature.read()))
    utime.sleep(1)
