import machine
import utime

servo_p10 = machine.PWM(machine.Pin('P10'), freq=50, duty_u16=0)

for angle in range(-90, 91, 10):
    servo_p10.duty_u16(int((1550 + min(max(angle, -90), 90) * 950 / 90) * 65535 / 20000))
    print(str(angle))
    utime.sleep(0.3)
for angle in range(90, -91, -10):
    servo_p10.duty_u16(int((1550 + min(max(angle, -90), 90) * 950 / 90) * 65535 / 20000))
    print(str(angle))
    utime.sleep(0.3)
servo_p10.duty_u16(int((1550 + min(max(0, -90), 90) * 950 / 90) * 65535 / 20000))
