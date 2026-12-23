from steami import Temperature
from steami import Screen
import utime

steami_screen = Screen()
steami_screen.begin()
steami_temperature = Temperature()

def en_fahrenheit(celsius):
    return celsius * 1.8 + 32

while True:
    celsius = steami_temperature.read()
    fahrenheit = en_fahrenheit(celsius)
    print(str(round(celsius, 1)) + ' °C = ' + str(round(fahrenheit, 1)) + ' °F')
    steami_screen.clear()
    steami_screen.title('Fahrenheit')
    steami_screen.value(round(fahrenheit, 1), unit='F')
    steami_screen.subtitle(*str(str(round(celsius, 1)) + ' C').split('\n'))
    steami_screen.show()
    utime.sleep(1)
