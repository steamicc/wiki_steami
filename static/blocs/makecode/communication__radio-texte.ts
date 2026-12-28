radio.onReceivedText(function (stringData) {
    console.log(stringData)
    screen.scroll(stringData)
})
radio.setGroup(1)
screen.clear()
screen.title("Radio texte")
screen.subtitle(radio.name())
radio.showActivity(true)
forever(function () {
    if (buttons.check(BoardButton.A, ButtonState.WasPressed)) {
        radio.sendText("Bonjour !")
    }
    if (buttons.check(BoardButton.B, ButtonState.WasPressed)) {
        radio.sendText("Salut !")
    }
    pause(50)
})
