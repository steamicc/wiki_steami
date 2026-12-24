from steami import Temperature
from steami import Screen
from steami import Buttons
import utime

steami_screen = Screen()
steami_screen.begin()
steami_temperature = Temperature()
steami_buttons = Buttons()

mini = 100
maxi = -100

while True:
    temperature = steami_temperature.read()
    steami_screen.clear()
    steami_screen.title('Mini-maxi')
    if temperature > -100:
        if steami_buttons.was_pressed('A'):
            mini = temperature
            maxi = temperature
        if temperature < mini:
            mini = temperature
        if temperature > maxi:
            maxi = temperature
        print('Mini ' + str(round(mini, 1)) + ', maxi ' + str(round(maxi, 1)))
        steami_screen.value(round(temperature, 1), unit='C')
        steami_screen.subtitle(*str(str(round(mini, 1)) + ' / ' + str(round(maxi, 1))).split('\n'))
    else:
        steami_screen.text('Pas de mesure', at='CENTER')
    steami_screen.show()
    utime.sleep_ms(500)
