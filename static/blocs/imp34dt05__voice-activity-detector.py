import utime
from steami import Microphone
from steami import Led

steami_microphone = Microphone()
steami_led = Led()

print('Garder le silence...')
utime.sleep(1)
fond = steami_microphone.read()
serie = 0
parle = False
debut = 0
derniere = 0

while True:
    niveau = steami_microphone.read()
    maintenant = utime.ticks_ms()
    if niveau > fond + 10:
        serie = serie + 1
        fond = fond + 0.001 * (niveau - fond)
    else:
        serie = 0
        fond = fond + 0.05 * (niveau - fond)
    if serie >= 2:
        derniere = maintenant
        if not parle:
            parle = True
            debut = maintenant
            steami_led.on(Led.GREEN)
            print('Voix')
    if parle and utime.ticks_diff(maintenant, derniere) > 400:
        parle = False
        steami_led.off(Led.GREEN)
        print('Silence après ' + str(utime.ticks_diff(derniere, debut)) + ' ms')
    utime.sleep_ms(50)
