from steami import Accelerometer
from steami import tone

steami_accelerometer = Accelerometer()

while True:
    if steami_accelerometer.is_falling():
        tone(int(880), int(300))
