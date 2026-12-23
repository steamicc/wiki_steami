import machine
import utime

p0 = machine.Pin('P0', machine.Pin.OUT)

try:
    for count in range(10):
        p0.on()
        utime.sleep_ms(250)
        p0.off()
        utime.sleep_ms(250)
finally:
    p0.off()
