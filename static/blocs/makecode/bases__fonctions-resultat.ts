function en_fahrenheit(celsius: number) {
    return celsius * 1.8 + 32
}
let celsius = 0
let fahrenheit = 0
forever(function () {
    celsius = sensors.temperature()
    fahrenheit = en_fahrenheit(celsius)
    console.log(convertToText(Math.roundDecimals(celsius, 1)) + " " + "°C =" + " " + convertToText(Math.roundDecimals(fahrenheit, 1)) + " " + "°F")
    screen.clear()
    screen.title("Fahrenheit")
    screen.value(Math.roundDecimals(fahrenheit, 1), "F")
    screen.subtitle(Math.roundDecimals(celsius, 1) + " C")
    pause(1000)
})
