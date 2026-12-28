let niveau = 0
for (let count = 0; count < 3; count++) {
    for (let niveau = 0; niveau <= 15; niveau++) {
        edge.writeAnalog(EdgePwmPin.P10, Math.min(Math.max(niveau * 6.25, 0), 100) * 1023 / 100)
        pause(30)
    }
    niveau = 16
    while (niveau > 0) {
        edge.writeAnalog(EdgePwmPin.P10, Math.min(Math.max(niveau * 6.25, 0), 100) * 1023 / 100)
        pause(30)
        niveau -= 1
    }
}
edge.writeAnalog(EdgePwmPin.P10, 0)
