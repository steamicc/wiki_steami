from steami import UsbFile
import utime
from steami import Magnetometer

steami_usbfile = UsbFile()
steami_magnetometer = Magnetometer()

pret = steami_usbfile.set_name('CHAMP', 'CSV')
if pret and steami_usbfile.is_empty():
    steami_usbfile.write_line(str('secondes;x_uT;y_uT;z_uT;intensite_uT'))
debut = utime.ticks_ms()
while pret:
    secondes = int(utime.ticks_diff(utime.ticks_ms(), debut) / 1000)
    ligne = str(secondes) + ';' + str(round(steami_magnetometer.x(), 1)) + ';' + str(round(steami_magnetometer.y(), 1)) + ';' + str(round(steami_magnetometer.z(), 1)) + ';' + str(round(steami_magnetometer.strength(), 1))
    steami_usbfile.write_line(str(ligne))
    print(str(ligne))
    utime.sleep(1)
