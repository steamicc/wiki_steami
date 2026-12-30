function dessiner(page: number, courbe: number[]) {
    screen.clear()
    if (page == 0) {
        screen.title("Température")
        screen.value(Math.roundDecimals(sensors.temperature(), 1), "C")
    } else if (page == 1) {
        screen.gauge(Math.round(sensors.humidity()), 0, 100)
        screen.title("Humidité")
        screen.value(Math.roundDecimals(sensors.humidity(), 1), "%")
    } else if (page == 2) {
        screen.graph(courbe, 950, 1050)
        screen.subtitle("Pression (hPa)")
    } else {
        screen.compass(sensors.heading())
    }
}
let page = 0
let pressions: number[] = []
pressions = []
buttons.onEvent(BoardButton.A, ButtonEvent.Pressed, function () {
    page = (page + 1) % 4
})
buttons.onEvent(BoardButton.Right, ButtonEvent.Pressed, function () {
    page = (page + 1) % 4
})
buttons.onEvent(BoardButton.B, ButtonEvent.Pressed, function () {
    page = (page + 3) % 4
})
buttons.onEvent(BoardButton.Left, ButtonEvent.Pressed, function () {
    page = (page + 3) % 4
})
forever(function () {
    pressions.push(sensors.pressure())
    if (pressions.length > 40) {
        pressions.shift()
    }
    dessiner(page, pressions)
    pause(200)
})
