from steami import Radio

steami_radio = Radio()

steami_radio.scan(5000)
appareils = steami_radio.devices('')
for nom in appareils:
    print(str(steami_radio.rssi(nom)) + ' dBm ' + str(nom))
print(str(len(appareils)) + ' appareils trouvés')
