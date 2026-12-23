from steami import UsbFile
import utime
from steami import Microphone

steami_usbfile = UsbFile()
steami_microphone = Microphone()

pret = steami_usbfile.set_name('SONS', 'CSV')
if pret and steami_usbfile.is_empty():
    steami_usbfile.write_line(str('secondes;moyenne_dB;maximum_dB'))
debut = utime.ticks_ms()
while pret:
    secondes = int(utime.ticks_diff(utime.ticks_ms(), debut) / 1000)
    somme = 0
    maximum = 0
    for count in range(100):
        niveau = steami_microphone.read()
        somme = somme + niveau
        maximum = max([maximum, niveau])
        utime.sleep_ms(100)
    ligne = str(secondes) + ';' + str(round(somme / 100, 1)) + ';' + str(round(maximum, 1))
    steami_usbfile.write_line(str(ligne))
    print(str(ligne))
