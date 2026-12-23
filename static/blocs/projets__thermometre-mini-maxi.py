from steami import Temperature
from steami import Buttons
from steami import Screen
import utime

steami_screen = Screen()
steami_screen.begin()
steami_temperature = Temperature()
steami_buttons = Buttons()

mini = steami_temperature.read()
maxi = mini

while True:
    temperature = steami_temperature.read()
    if temperature < mini:
        mini = temperature
    if temperature > maxi:
        maxi = temperature
    if steami_buttons.was_pressed('A'):
        mini = temperature
        maxi = temperature
    print('Mini ' + str(round(mini, 1)) + ', maxi ' + str(round(maxi, 1)))
    steami_screen.clear()
    steami_screen.title('Mini-maxi')
    steami_screen.value(round(temperature, 1), unit='C')
    steami_screen.subtitle(*str(str(round(mini, 1)) + ' / ' + str(round(maxi, 1))).split('\n'))
    steami_screen.show()
    utime.sleep_ms(500)
