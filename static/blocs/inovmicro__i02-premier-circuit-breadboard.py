import machine
import utime

p6 = machine.Pin('P6', machine.Pin.OUT)
p7 = machine.Pin('P7', machine.Pin.OUT)
p8 = machine.Pin('P8', machine.Pin.OUT)

try:
    while True:
        p6.on()
        utime.sleep_ms(1000)
        p6.off()
        p7.on()
        utime.sleep_ms(1000)
        p7.off()
        p8.on()
        utime.sleep_ms(1000)
        p8.off()
finally:
    p6.off()
    p7.off()
    p8.off()
