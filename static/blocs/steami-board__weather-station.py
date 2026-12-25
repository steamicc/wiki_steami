from steami import Screen
from steami import Temperature
from steami import Humidity
from steami import Compass
from steami import Buttons
from steami import Pressure
import utime

steami_screen = Screen()
steami_screen.begin()
steami_temperature = Temperature()
steami_humidity = Humidity()
steami_compass = Compass()
steami_buttons = Buttons()
steami_pressure = Pressure()

def dessiner(page, courbe):
    steami_screen.clear()
    if page == 0:
        steami_screen.title('Température')
        steami_screen.value(round(steami_temperature.read(), 1), unit='C')
    elif page == 1:
        steami_screen.gauge(round(steami_humidity.read()), 0, 100)
        steami_screen.title('Humidité')
        steami_screen.value(round(steami_humidity.read(), 1), unit='%')
    elif page == 2:
        steami_screen.graph(courbe, 950, 1050)
        steami_screen.subtitle('Pression (hPa)')
    else:
        steami_screen.compass(steami_compass.heading())
    steami_screen.show()

page = 0
pressions = []

while True:
    if steami_buttons.was_pressed('A') or steami_buttons.was_pressed('RIGHT'):
        page = (page + 1) % 4
    if steami_buttons.was_pressed('B') or steami_buttons.was_pressed('LEFT'):
        page = (page + 3) % 4
    pressions.append(steami_pressure.read())
    if len(pressions) > 40:
        pressions.pop(0)
    dessiner(page, pressions)
    utime.sleep_ms(200)
