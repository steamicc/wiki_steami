from steami import Temperature
import utime

steami_temperature = Temperature()

mesures = []
for count in range(10):
    mesures.append(round(steami_temperature.read(), 1))
    utime.sleep_ms(200)
print('Mesures : ' + str(mesures))
print('Minimum : ' + str(min(mesures)))
print('Maximum : ' + str(max(mesures)))
print('Moyenne : ' + str(round(sum(mesures) / len(mesures), 2)))
