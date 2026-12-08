from steami import Screen
from steami import Accelerometer
import utime

steami_screen = Screen()
steami_screen.begin()
steami_accelerometer = Accelerometer()

while True:
    steami_screen.clear()
    steami_screen.title('Accélération')
    steami_screen.value(round(steami_accelerometer.z(), 2), unit='g')
    steami_screen.subtitle(*str(steami_accelerometer.orientation()).split('\n'))
    steami_screen.show()
    print(steami_accelerometer.orientation())
    utime.sleep_ms(500)
