from steami import Screen
from steami import Buttons
import utime
from steami import Accelerometer
from steami import tone

steami_screen = Screen()
steami_screen.begin()
steami_buttons = Buttons()
steami_accelerometer = Accelerometer()

def dessiner(x, y, temps):
    steami_screen.clear()
    steami_screen.circle(steami_screen.u(64), steami_screen.u(64), steami_screen.u(54), color=(153, 153, 153))
    steami_screen.circle(steami_screen.u(64 + x), steami_screen.u(64 + y), steami_screen.u(8), fill=True)
    steami_screen.circle(steami_screen.u(64 + x), steami_screen.u(64 + y), steami_screen.u(4), color=(255, 255, 85), fill=True)
    steami_screen.subtitle(*str(str(temps) + ' s').split('\n'))
    steami_screen.show()

def accueil(record):
    steami_screen.clear()
    steami_screen.title('Oeuf')
    steami_screen.text('A : partir', at='CENTER')
    steami_screen.subtitle(*str('Record ' + str(record) + ' s').split('\n'))
    steami_screen.show()

record = 0

while True:
    accueil(record)
    while steami_buttons.wait_for_press() != 'A':
        pass
    x = 0
    y = 0
    vx = 0
    vy = 0
    temps = 0
    debut = utime.ticks_ms()
    while x * x + y * y < 54 * 54:
        vx = (vx + 2 * steami_accelerometer.y()) * 0.97
        vy = (vy - 2 * steami_accelerometer.x()) * 0.97
        x = x + vx
        y = y + vy
        temps = int(utime.ticks_diff(utime.ticks_ms(), debut) / 1000)
        dessiner(x, y, temps)
        utime.sleep_ms(20)
    record = max([record, temps])
    print('Tenu ' + str(temps) + ' s, record ' + str(record) + ' s')
    tone(int(150), int(400))
    steami_screen.clear()
    steami_screen.title('Splash !', color=(255, 85, 85))
    steami_screen.value(temps, unit='s')
    steami_screen.show()
    utime.sleep(2)
