from steami import Pad
from steami import PAD_P24
import utime

steami_pad_p24 = Pad(PAD_P24)

steami_pad_p24.set_input(True)

while True:
    print(str(steami_pad_p24.read()))
    utime.sleep(1)
