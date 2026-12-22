import machine
import utime

servo_p10 = machine.PWM(machine.Pin('P10'), freq=50, duty_u16=0)

try:
    while True:
        servo_p10.duty_u16(int((1550 + min(max(-90, -90), 90) * 950 / 90) * 65535 / 20000))
        print(str(-90))
        utime.sleep_ms(1000)
        servo_p10.duty_u16(int((1550 + min(max(90, -90), 90) * 950 / 90) * 65535 / 20000))
        print(str(90))
        utime.sleep_ms(1000)
finally:
    servo_p10.duty_u16(int((1550 + min(max(0, -90), 90) * 950 / 90) * 65535 / 20000))
    print(str(0))
    utime.sleep_ms(500)
