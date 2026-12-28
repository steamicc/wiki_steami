let x = 0
let y = 0
let centre_x = 0
let centre_y = 0
let x_min = 1000
let x_max = -1000
let y_min = 1000
let y_max = -1000
forever(function () {
    if (buttons.check(BoardButton.A, ButtonState.WasPressed)) {
        x_min = 1000
        x_max = -1000
        y_min = 1000
        y_max = -1000
    }
    x = sensors.magneticField(BoardAxis.X)
    y = sensors.magneticField(BoardAxis.Y)
    if (x < x_min) {
        x_min = x
    }
    if (x > x_max) {
        x_max = x
    }
    if (y < y_min) {
        y_min = y
    }
    if (y > y_max) {
        y_max = y
    }
    centre_x = (x_min + x_max) / 2
    centre_y = (y_min + y_max) / 2
    screen.clear()
    screen.title("Centre x")
    screen.value(Math.round(centre_x), "uT")
    screen.subtitle("y : " + Math.round(centre_y) + " uT")
    pause(100)
})
