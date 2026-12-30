from jacdac import Servo
import utime

jacdac_servo_1 = Servo(output=1)

for angle in range(0, 181, 10):
    jacdac_servo_1.set_angle(angle)
    print(str(angle))
    utime.sleep(0.3)
for angle in range(180, -1, -10):
    jacdac_servo_1.set_angle(angle)
    print(str(angle))
    utime.sleep(0.3)
jacdac_servo_1.set_angle(90)
