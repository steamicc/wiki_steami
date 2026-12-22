import machine
import pyb
import utime

pwm_p10 = machine.PWM(machine.Pin('P10'), freq=100, duty_u16=0)
p3 = pyb.ADC('P3')

pwm_p10.freq(int(1000))
pwm_p10.duty_u16(32768)
tour = 0
try:
    while True:
        valeur = p3.read()
        part = valeur / 4095
        pwm_p10.duty_u16(int(min(max(part * 100, 0), 100) * 65535 / 100))
        if tour % 10 == 0:
            print(str(int(part * 65535)))
        tour = tour + 1
        utime.sleep_ms(20)
finally:
    pwm_p10.duty_u16(0)
