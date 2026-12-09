from steami import Steami

def steami_board_name():
    config = Steami.config()
    if not config:
        return ''
    return config.board_name or ''

def steami_calibration_stored(sensor):
    config = Steami.config()
    if not config:
        return False
    if sensor == 'magnetometer':
        return bool(config.get_magnetometer_calibration())
    if sensor == 'accelerometer':
        return bool(config.get_accelerometer_calibration())
    if sensor == 'microphone':
        return bool(config.get_microphone_calibration())
    return bool(config.get_temperature_calibration(sensor))

print('Nom : ' + str(steami_board_name()))
print('Boussole : ' + str(steami_calibration_stored('magnetometer')))
print('Accéléromètre : ' + str(steami_calibration_stored('accelerometer')))
print('Micro : ' + str(steami_calibration_stored('microphone')))
