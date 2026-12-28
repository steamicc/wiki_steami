let de = 0
radio.onReceivedNumber(function (numberData) {
    console.log(numberData)
    screen.clear()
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
        radio.sendValue("", de)
    }
    pause(50)
})
