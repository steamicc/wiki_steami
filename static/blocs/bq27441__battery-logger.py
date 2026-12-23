from steami import UsbFile
import utime
from steami import Battery

steami_usbfile = UsbFile()
steami_battery = Battery()

pret = steami_usbfile.set_name('BATTERIE', 'CSV')
if pret and steami_usbfile.is_empty():
    steami_usbfile.write_line(str('secondes;tension_V;charge_pct;courant_mA'))
debut = utime.ticks_ms()
while pret:
    secondes = int(utime.ticks_diff(utime.ticks_ms(), debut) / 1000)
    ligne = str(secondes) + ';' + str(steami_battery.voltage()) + ';' + str(steami_battery.percent()) + ';' + str(steami_battery.current())
    steami_usbfile.write_line(str(ligne))
    print(str(ligne))
    utime.sleep(60)
