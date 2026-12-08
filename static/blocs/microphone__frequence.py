from steami import Microphone
import utime

steami_microphone = Microphone()

while True:
    print(str(steami_microphone.frequency()))
    utime.sleep(1)
