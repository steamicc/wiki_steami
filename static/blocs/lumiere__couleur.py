from steami import Light
from steami import Color
import utime

steami_light = Light()
steami_color = Color()

while True:
    print(str(steami_light.read()))
    print(str(steami_color.red()))
    utime.sleep(1)
