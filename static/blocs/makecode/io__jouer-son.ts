forever(function () {
    if (buttons.check(BoardButton.A, ButtonState.IsPressed)) {
        music.playTone(440, 100)
        pause(100)
    }
})
