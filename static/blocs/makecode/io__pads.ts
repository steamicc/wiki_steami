pads.setMode(BoardPad.P24, PadMode.InputPullUp)
forever(function () {
    console.log(pads.read(BoardPad.P24))
    pause(1000)
})
