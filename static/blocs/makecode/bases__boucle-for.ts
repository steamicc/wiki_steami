let nombre = 5
while (nombre > 0) {
    console.log(nombre)
    screen.clear()
    screen.title("Départ dans")
    screen.value(nombre)
    pause(1000)
    nombre -= 1
}
screen.clear()
screen.text("Partez !", ScreenPlace.Center)
console.log("Partez !")
music.playTone(880, 500)
