from steami import Buttons
import utime

steami_buttons = Buttons()

a = steami_buttons.get_presses('A')
print('Taper plusieurs fois sur A ou sur UP, pendant 10 secondes')
for count in range(10):
    utime.sleep(1)
    a = steami_buttons.get_presses('A')
    haut = steami_buttons.get_presses('UP')
    print('A : ' + str(a) + ' appui(s), UP : ' + str(haut) + ' appui(s)')
