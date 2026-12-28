for (let _ = 0; _ < 10; _++) {
    edge.write(EdgePin.P0, 1)
    pause(250)
    edge.write(EdgePin.P0, 0)
    pause(250)
}
