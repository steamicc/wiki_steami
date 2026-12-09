from steami import Radio
from steami import Screen
import math
from steami import Distance
from steami import Battery
import utime

steami_screen = Screen()
steami_screen.begin()
steami_radio = Radio()
steami_distance = Distance()
steami_battery = Battery()

def centrer_x(gabarit):
    return max([math.floor((steami_screen.width - len(gabarit) * 8) / 2), 0])

NOM_CARTE = 'STeaMi-S'
print('Nom de la carte : ' + str(NOM_CARTE))
steami_radio.set_interval(150)
y = steami_screen.u(50)
pas = steami_screen.text_height() + steami_screen.u(2)

while True:
    distance_locale = steami_distance.read()
    courant = steami_battery.current()
    steami_radio.advertise(NOM_CARTE, distance_locale)
    steami_screen.clear()
    steami_screen.text(str(NOM_CARTE), at=(centrer_x(NOM_CARTE), y))
    steami_screen.text('Moi : ' + str(distance_locale), at=(centrer_x('Moi : XXX'), y + pas))
    steami_screen.text('I: ' + str(round(courant, 1)) + ' mA', at=(centrer_x('I: XX.X mA'), y + 2 * pas))
    steami_screen.show()
    utime.sleep_ms(1000)
