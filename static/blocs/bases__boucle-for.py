from steami import Screen
import utime
from steami import tone

steami_screen = Screen()
steami_screen.begin()

for nombre in range(5, 0, -1):
    print(str(nombre))
    steami_screen.clear()
    steami_screen.title('Départ dans')
    steami_screen.value(nombre, unit='')
    steami_screen.show()
    utime.sleep(1)
steami_screen.clear()
steami_screen.text('Partez !', at='CENTER')
steami_screen.show()
print('Partez !')
tone(int(880), int(500))
utime.sleep(1)
