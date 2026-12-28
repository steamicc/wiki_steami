screen.clear()
console.log(steami.release())
screen.title(steami.release())
if (steami.has(BoardFunction.Distance)) {
    screen.subtitle("distance : oui")
} else {
    screen.subtitle("distance : non")
}
