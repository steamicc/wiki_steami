from steami import Battery
from steami import Led
import utime
from steami import tone

steami_battery = Battery()
steami_led = Led()

while True:
    charge = steami_battery.percent()
    print('Charge : ' + str(charge) + ' %')
    if charge <= 20:
        steami_led.on(Led.RED)
        utime.sleep_ms(500)
        steami_led.off(Led.RED)
    if charge <= 5:
        for count in range(2):
            tone(int(1500), int(200))
            utime.sleep_ms(300)
    utime.sleep(1)
