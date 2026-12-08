from steami import Buttons
from steami import Magnetometer
from steami import Screen
import utime

steami_screen = Screen()
steami_screen.begin()
steami_buttons = Buttons()
steami_magnetometer = Magnetometer()

x_min = 1000
x_max = -1000
y_min = 1000
y_max = -1000

while True:
    if steami_buttons.was_pressed('A'):
        x_min = 1000
        x_max = -1000
        y_min = 1000
        y_max = -1000
    x = steami_magnetometer.x()
    y = steami_magnetometer.y()
    if x < x_min:
        x_min = x
    if x > x_max:
        x_max = x
    if y < y_min:
        y_min = y
    if y > y_max:
        y_max = y
    centre_x = (x_min + x_max) / 2
    centre_y = (y_min + y_max) / 2
    steami_screen.clear()
    steami_screen.title('Centre x')
    steami_screen.value(round(centre_x), unit='uT')
    steami_screen.subtitle(*str('y : ' + str(round(centre_y)) + ' uT').split('\n'))
    steami_screen.show()
    utime.sleep_ms(100)
