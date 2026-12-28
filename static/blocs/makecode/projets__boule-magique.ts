let position = 0
let reponse = ""
let reponses = ["Oui", "Non", "Bien sûr", "Peut-être", "Jamais", "Plus tard"]
let retournee = false
screen.clear()
screen.title("Une question ?")
screen.text("Retourne-moi", ScreenPlace.Center)
console.log("Poser la carte écran vers le bas, puis la retourner")
forever(function () {
    position = sensors.position()
    if (position == sensors.positionValue(BoardPosition.ScreenDown)) {
        retournee = true
    } else if (position == sensors.positionValue(BoardPosition.ScreenUp) && retournee) {
        retournee = false
        reponse = reponses._pickRandom()
        console.log("Réponse : " + reponse)
        screen.clear()
        screen.title("La boule dit")
        screen.text(reponse, ScreenPlace.Center)
    }
    pause(50)
})
