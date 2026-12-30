radio.onReceivedText(function (stringData) {
    console.log(stringData)
    screen.scroll(stringData)
})
radio.setGroup(1)
screen.clear()
screen.title("Radio texte")
screen.subtitle(radio.name())
radio.showActivity(true)
buttons.onEvent(BoardButton.A, ButtonEvent.Pressed, function () {
    radio.sendText("Bonjour !")
})
buttons.onEvent(BoardButton.B, ButtonEvent.Pressed, function () {
    radio.sendText("Salut !")
})
