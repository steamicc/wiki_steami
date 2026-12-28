function note_(frequence: number) {
    if (buttons.check(BoardButton.A, ButtonState.IsPressed)) {
        music.playTone(2 * frequence, 60)
    } else {
        music.playTone(frequence, 60)
    }
}
forever(function () {
    if (buttons.check(BoardButton.Up, ButtonState.IsPressed)) {
        note_(262)
    } else if (buttons.check(BoardButton.Right, ButtonState.IsPressed)) {
        note_(294)
    } else if (buttons.check(BoardButton.Down, ButtonState.IsPressed)) {
        note_(330)
    } else if (buttons.check(BoardButton.Left, ButtonState.IsPressed)) {
        note_(349)
    }
    pause(50)
})
