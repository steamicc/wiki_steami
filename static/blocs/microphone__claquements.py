from steami import Microphone
import utime

steami_microphone = Microphone()

steami_microphone.set_window(20)
claquements = 0
fort = False

while True:
    if steami_microphone.level_ready():
        maintenant = steami_microphone.is_loud()
        if maintenant and (not fort):
            claquements = claquements + 1
            print('Claquement ' + str(claquements))
        fort = maintenant
    utime.sleep_ms(5)
