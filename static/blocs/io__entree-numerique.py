import utime
import machine

p1_pullup = machine.Pin('P1', machine.Pin.IN, machine.Pin.PULL_UP)

print('Relier P1 à GND, pendant 15 secondes')
dernier = None
debut = utime.ticks_ms()
while utime.ticks_diff(utime.ticks_ms(), debut) < 15000:
    niveau = p1_pullup.value()
    if niveau != dernier:
        if niveau == 0:
            print('P1 relié à GND')
        else:
            print("P1 en l'air")
        dernier = niveau
    utime.sleep_ms(20)
