from steami import UsbFile
import utime
from steami import Humidity
from steami import Temperature

steami_usbfile = UsbFile()
steami_humidity = Humidity()
steami_temperature = Temperature()

pret = steami_usbfile.set_name('MESURES', 'CSV')
if pret and steami_usbfile.is_empty():
    steami_usbfile.write_line(str('secondes;humidite_pct;temperature_C'))
debut = utime.ticks_ms()
while pret:
    secondes = int(utime.ticks_diff(utime.ticks_ms(), debut) / 1000)
    ligne = str(secondes) + ';' + str(round(steami_humidity.read(), 1)) + ';' + str(round(steami_temperature.read(), 1))
    steami_usbfile.write_line(str(ligne))
    print(str(ligne))
    utime.sleep(5)
