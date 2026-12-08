from steami import Screen
from steami import Battery
import utime

steami_screen = Screen()
steami_screen.begin()
steami_battery = Battery()

while True:
    steami_screen.clear()
    steami_screen.title('Batterie')
    steami_screen.gauge(steami_battery.percent(), 0, 100)
    steami_screen.show()
    print(str(steami_battery.voltage()))
    print(str(steami_battery.is_charging()))
    utime.sleep(2)
