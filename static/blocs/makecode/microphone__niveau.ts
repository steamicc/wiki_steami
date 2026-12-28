let niveau = 0
forever(function () {
    screen.clear()
    screen.title("Son")
    niveau = sensors.soundLevel()
    if (niveau > 0) {
        screen.value(Math.round(niveau), "dB")
    } else {
        screen.text("Pas de son", ScreenPlace.Center)
    }
    console.log(niveau)
    pause(500)
})
