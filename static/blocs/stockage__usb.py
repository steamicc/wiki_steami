from steami import UsbFile
from steami import Temperature
import utime

steami_usbfile = UsbFile()
steami_temperature = Temperature()

steami_usbfile.set_name('MESURES', 'CSV')
steami_usbfile.clear()

while True:
    steami_usbfile.write_line(str(steami_temperature.read()))
    print(str(steami_temperature.read()))
    utime.sleep(2)
