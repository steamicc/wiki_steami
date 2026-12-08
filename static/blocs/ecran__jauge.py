from steami import Screen
from steami import Humidity
import utime

steami_screen = Screen()
steami_screen.begin()
steami_humidity = Humidity()

while True:
    steami_screen.clear()
    steami_screen.title('Humidité')
    steami_screen.gauge(round(steami_humidity.read()), 0, 100)
    steami_screen.show()
    utime.sleep(1)
