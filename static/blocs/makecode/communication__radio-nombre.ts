let de = 0
radio.onReceivedNumber(function (numberData) {
    console.log(numberData)
    screen.rectangle(ScreenShape.Filled, 0, 13, 128, 115, 0x000000)
    screen.title("Dé radio")
    screen.value(numberData)
})
radio.setGroup(2)
screen.clear()
screen.title("Dé radio")
screen.subtitle(radio.name())
radio.showActivity(true)
forever(function () {
    if (buttons.check(BoardButton.A, ButtonState.WasPressed)) {
        de = randint(1, 6)
        console.log(de)
        radio.sendNumber(de)
    }
    pause(50)
})
