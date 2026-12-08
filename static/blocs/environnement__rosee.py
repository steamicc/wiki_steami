from steami import Humidity
import utime

steami_humidity = Humidity()

while True:
    print(str(steami_humidity.dew_point()))
    utime.sleep(2)
