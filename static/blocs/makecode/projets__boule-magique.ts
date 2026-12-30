let reponse = ""
let reponses = ["Oui", "Non", "Bien sûr", "Peut-être", "Jamais", "Plus tard"]
let retournee = false
screen.clear()
screen.title("Une question ?")
screen.text("Retourne-moi", ScreenPlace.Center)
sensors.onMove(BoardMove.ScreenDown, function () {
    retournee = true
})
sensors.onMove(BoardMove.ScreenUp, function () {
    if (retournee) {
        retournee = false
        reponse = reponses._pickRandom()
        console.log("Réponse : " + reponse)
        screen.clear()
        screen.title("La boule dit")
        screen.text(reponse, ScreenPlace.Center)
    }
})
