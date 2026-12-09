import utime
import bluetooth
from stm32_ble_uart import UART_BLE
from steami import Temperature

ble = bluetooth.BLE()
uart = UART_BLE(ble)
steami_temperature = Temperature()

while True:
    utime.sleep_ms(1000)
    uart.write(str(steami_temperature.read()) + '\n')
