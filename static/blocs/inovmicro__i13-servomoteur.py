from jacdac import Servo
import utime

jacdac_servo_1 = Servo(output=1)

try:
    while True:
        jacdac_servo_1.set_angle(0)
        print(str(0))
        utime.sleep_ms(1000)
        jacdac_servo_1.set_angle(180)
        print(str(180))
        utime.sleep_ms(1000)
finally:
    jacdac_servo_1.set_angle(90)
    print(str(90))
