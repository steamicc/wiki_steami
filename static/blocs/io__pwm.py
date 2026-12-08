import machine
import utime

pwm_p10 = machine.PWM(machine.Pin('P10'), freq=100, duty_u16=0)

for count in range(3):
    for niveau in range(0, 16, 1):
        pwm_p10.duty_u16(int(min(max(niveau * 6.25, 0), 100) * 65535 / 100))
        utime.sleep_ms(30)
    for niveau in range(16, 0, -1):
        pwm_p10.duty_u16(int(min(max(niveau * 6.25, 0), 100) * 65535 / 100))
        utime.sleep_ms(30)
pwm_p10.duty_u16(0)
