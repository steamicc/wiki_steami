from steami import UsbFile
from steami import Buttons
import utime
from steami import Temperature
from steami import Pressure
from steami import Humidity
from steami import Screen

steami_screen = Screen()
steami_screen.begin()
steami_usbfile = UsbFile()
steami_buttons = Buttons()
steami_temperature = Temperature()
steami_pressure = Pressure()
steami_humidity = Humidity()

def afficher_message(texte, detail):
    steami_screen.clear()
    steami_screen.title('Mesures')
    steami_screen.value(texte, unit='')
    steami_screen.subtitle(*str(detail).split('\n'))
    steami_screen.show()

def afficher_mesure(titre, temperature, pression, humidite):
    steami_screen.clear()
    steami_screen.title(str(titre))
    steami_screen.value(temperature, unit='°C')
    steami_screen.subtitle(*str(str(pression) + ' hPa\n' + str(humidite) + ' %').split('\n'))
    steami_screen.show()

INTERVALLE_MS = 10000
disque_pret = steami_usbfile.set_name('MESURES', 'CSV')
if disque_pret:
    if steami_buttons.is_pressed('B'):
        afficher_message('...', 'Effacement')
        steami_usbfile.clear()
    if steami_usbfile.is_empty():
        steami_usbfile.write_line(str('temps_s;temperature_C;pression_hPa;humidite_pct'))
    print('Prêt. Appuyer sur A pour démarrer.')
    afficher_message('A', 'pour démarrer')
else:
    print('Disque USB indisponible.')
    afficher_message('--', 'Pas de disque')
enregistrement = False
mesure_immediate = False
numero = 0
debut = utime.ticks_ms()
derniere_mesure = debut
while disque_pret:
    if steami_buttons.was_pressed('A'):
        enregistrement = not enregistrement
        if enregistrement:
            mesure_immediate = True
            if numero == 0:
                debut = utime.ticks_ms()
        else:
            print('Pause.')
            afficher_message('A', 'pour reprendre')
    if enregistrement:
        if mesure_immediate or utime.ticks_diff(utime.ticks_ms(), derniere_mesure) >= INTERVALLE_MS:
            mesure_immediate = False
            derniere_mesure = utime.ticks_ms()
            numero = numero + 1
            temps_s = int(utime.ticks_diff(derniere_mesure, debut) / 1000)
            temperature = round(steami_temperature.read(), 1)
            pression = round(steami_pressure.read(), 1)
            humidite = round(steami_humidity.read(), 1)
            ligne = str(temps_s) + ';' + str(temperature) + ';' + str(pression) + ';' + str(humidite)
            steami_usbfile.write_line(str(ligne))
            print(str(ligne))
            afficher_mesure('Mesure ' + str(numero), temperature, pression, humidite)
    utime.sleep_ms(20)
