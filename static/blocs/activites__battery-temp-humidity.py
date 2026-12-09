from steami import Battery
from steami import Screen
import utime
from steami import Temperature
from steami import Humidity

steami_screen = Screen()
steami_screen.begin()
steami_battery = Battery()
steami_temperature = Temperature()
steami_humidity = Humidity()

def attendre(ms, lire_temp, lire_hum):
    global temp
    global hum
    debut = utime.ticks_ms()
    while utime.ticks_diff(utime.ticks_ms(), debut) < ms:
        if lire_temp:
            temp = steami_temperature.read()
        if lire_hum:
            hum = steami_humidity.read()

def mesurer_moyenne(lire_temp, lire_hum):
    if lire_temp or lire_hum:
        attendre(2000, lire_temp, lire_hum)
    somme = 0
    for count in range(5):
        somme = somme - steami_battery.current()
        attendre(500, lire_temp, lire_hum)
    return somme / 5

if not steami_battery.begin():
    print('Pas de jauge : ' + str(steami_battery.error()))
    steami_screen.clear()
    steami_screen.title('BATTERIE')
    steami_screen.subtitle(*str('Pas de jauge\n' + str(steami_battery.error())).split('\n'))
    steami_screen.show()
    while True:
        utime.sleep(1)
temp = float('nan')
hum = float('nan')

while True:
    print('================================')
    repos = mesurer_moyenne(False, False)
    print('Consommation capteur OFF: ' + str(round(repos, 2)) + ' mA')
    utime.sleep(1)
    conso_temp = mesurer_moyenne(True, False)
    print('Temp: ' + str(round(temp, 1)) + 'C, consommation TEMP: ' + str(round(conso_temp, 2)) + ' mA')
    utime.sleep(1)
    conso_hum = mesurer_moyenne(False, True)
    print('Hum: ' + str(round(hum, 1)) + '%, consommation HUM: ' + str(round(conso_hum, 2)) + ' mA')
    utime.sleep(1)
    conso_both = mesurer_moyenne(True, True)
    print('Temp: ' + str(round(temp, 1)) + 'C, Hum: ' + str(round(hum, 1)) + '%, consommation T+H : ' + str(round(conso_both, 2)) + ' mA')
    steami_screen.clear()
    steami_screen.subtitle(*str('Consommation\nOFF : ' + str(round(repos, 1)) + ' mA\nTEMP: ' + str(round(conso_temp, 1)) + ' mA\nHUM : ' + str(round(conso_hum, 1)) + ' mA\nT+H : ' + str(round(conso_both, 1)) + ' mA\nT:' + str(round(temp, 1)) + 'C\nH:' + str(round(hum, 1)) + '%').split('\n'))
    steami_screen.show()
    utime.sleep(5)
    steami_screen.clear()
    steami_screen.show()
    utime.sleep(1)
